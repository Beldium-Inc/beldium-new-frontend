import { apiFetch } from "./client";
import { ApiError } from "./errors";
import type { ComplianceDocument, UUID } from "./types";

// Application documents go from the browser straight to S3 (QC-02).
//
// Sending a file through the API kept a server worker busy for as long as the
// applicant's connection took; on a slow connection the worker was killed and
// the browser showed "Cannot reach the Beldium API". Now the API hands out a
// short-lived form locked to one file, the browser posts the file to storage
// with real progress, and the API checks the stored file before it becomes
// the application's document. Nothing on the application changes until then,
// so a failed upload loses nothing and can simply be retried.

export type UploadPhase = "starting" | "sending" | "checking";

export interface UploadCallbacks {
  /** `fraction` is 0 to 1 while sending; the other phases report 0 or 1. */
  onProgress?: (phase: UploadPhase, fraction: number) => void;
  signal?: AbortSignal;
}

type StartResponse =
  | { mode: "server" }
  | {
      mode: "direct";
      upload_id: UUID;
      url: string;
      fields: Record<string, string>;
      expires_at: string;
      max_size: number;
    };

/** No progress for this long and the upload is given up as stalled. */
const STALL_MS = 60_000;

const TYPES_BY_EXTENSION: Record<string, string> = {
  pdf: "application/pdf",
  doc: "application/msword",
  docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
};

const ACCEPTED_TYPES = new Set(Object.values(TYPES_BY_EXTENSION));

/**
 * The type to declare for a picked file. Some phones report no type, so the
 * extension comes first. A type outside the accepted list is never passed on,
 * even if the browser reported it: storage serves the file with the declared
 * type, and a declared text/html or image/svg+xml would make it a web page.
 * The API refuses application/octet-stream with a clear message.
 */
export function contentTypeOf(file: File): string {
  const extension = file.name.includes(".") ? (file.name.split(".").pop() ?? "").toLowerCase() : "";
  const byName = TYPES_BY_EXTENSION[extension];
  if (byName) return byName;
  return ACCEPTED_TYPES.has(file.type) ? file.type : "application/octet-stream";
}

function uploadFailure(message: string, code: string, status = 0): ApiError {
  return new ApiError(message, { code, status });
}

/** Post the file to storage with the presigned form, reporting progress. */
function sendToStorage(
  url: string,
  fields: Record<string, string>,
  file: File,
  { onProgress, signal }: UploadCallbacks,
): Promise<void> {
  return new Promise((resolve, reject) => {
    const form = new FormData();
    for (const [name, value] of Object.entries(fields)) form.append(name, value);
    // S3 requires the file to be the last field.
    form.append("file", file);

    const xhr = new XMLHttpRequest();
    let stallTimer: ReturnType<typeof setTimeout> | undefined;
    let stalled = false;
    const armStallTimer = () => {
      clearTimeout(stallTimer);
      stallTimer = setTimeout(() => {
        stalled = true;
        xhr.abort();
      }, STALL_MS);
    };
    const finish = (error?: ApiError) => {
      clearTimeout(stallTimer);
      signal?.removeEventListener("abort", onAbort);
      if (error) reject(error);
      else resolve();
    };
    const onAbort = () => xhr.abort();

    xhr.upload.onprogress = (event) => {
      armStallTimer();
      if (event.lengthComputable) onProgress?.("sending", event.loaded / event.total);
    };
    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        onProgress?.("sending", 1);
        finish();
        return;
      }
      // S3 answers in XML; its code says why, e.g. EntityTooLarge.
      const code = /<Code>([^<]+)<\/Code>/.exec(xhr.responseText ?? "")?.[1] ?? "";
      const message =
        code === "EntityTooLarge"
          ? "File too large; the maximum size is 10 MB."
          : code === "AccessDenied" && /expired/i.test(xhr.responseText ?? "")
            ? "The upload window closed before the file was sent. Retry to start again."
            : "Storage refused the file. Retry, and if it fails again choose a different file.";
      finish(uploadFailure(message, "upload_storage_refused", xhr.status));
    };
    xhr.onerror = () =>
      finish(
        uploadFailure(
          "The connection dropped while sending the file. Check your internet connection and retry.",
          "upload_connection_lost",
        ),
      );
    xhr.onabort = () => {
      if (stalled) {
        finish(
          uploadFailure(
            "The upload stopped making progress. Check your internet connection and retry.",
            "upload_stalled",
          ),
        );
      } else {
        finish(uploadFailure("Upload cancelled.", "upload_cancelled"));
      }
    };

    if (signal?.aborted) {
      reject(uploadFailure("Upload cancelled.", "upload_cancelled"));
      return;
    }
    signal?.addEventListener("abort", onAbort);
    xhr.open("POST", url);
    armStallTimer();
    xhr.send(form);
  });
}

/**
 * Upload one checklist document. Direct to storage when the API offers it,
 * through the API otherwise (local development keeps files on disk).
 */
export async function uploadComplianceDocumentDirect(
  applicationId: UUID,
  input: { document_type: string; file: File; title?: string },
  callbacks: UploadCallbacks = {},
): Promise<ComplianceDocument> {
  const { onProgress, signal } = callbacks;
  onProgress?.("starting", 0);
  const contentType = contentTypeOf(input.file);
  const started = await apiFetch<StartResponse>(
    `/compliance-applications/${applicationId}/documents/uploads/`,
    {
      method: "POST",
      body: {
        document_type: input.document_type,
        file_name: input.file.name,
        content_type: contentType,
        size: input.file.size,
      },
      ...(signal ? { signal } : {}),
    },
  );

  if (started.mode === "server") {
    const form = new FormData();
    form.append("document_type", input.document_type);
    form.append("title", input.title ?? input.document_type);
    form.append("file", input.file);
    onProgress?.("sending", 0);
    const document = await apiFetch<ComplianceDocument>(
      `/compliance-applications/${applicationId}/documents/`,
      { method: "POST", body: form, ...(signal ? { signal } : {}) },
    );
    onProgress?.("checking", 1);
    return document;
  }

  await sendToStorage(started.url, started.fields, input.file, callbacks);
  onProgress?.("checking", 0);
  const complete = () =>
    apiFetch<ComplianceDocument>(
      `/compliance-applications/${applicationId}/documents/uploads/${started.upload_id}/complete/`,
      { method: "POST", ...(signal ? { signal } : {}) },
    );
  try {
    return await complete();
  } catch (error) {
    // Storage can take a moment to show a just-written file. Finishing is
    // safe to repeat, so try once more before giving up.
    if (error instanceof ApiError && error.code === "upload_not_received") {
      await new Promise((r) => setTimeout(r, 1500));
      return complete();
    }
    throw error;
  }
}

/**
 * What to tell the applicant when an upload fails. Keeps a session that has
 * ended, a file that was refused, a connection that dropped and a fault on
 * our side apart, since each asks for something different.
 */
export function uploadErrorMessage(error: unknown): string {
  if (!(error instanceof ApiError)) return "The file could not be uploaded. Retry in a moment.";
  if (error.status === 401) {
    return "Your session has ended. Sign in again, then retry this file. Your saved answers are kept.";
  }
  if (error.code === "network_error") {
    return "Could not reach Beldium. Check your internet connection and retry.";
  }
  if (error.code.startsWith("upload_")) return error.message;
  if (error.status === 400 || error.status === 409 || error.status === 403) {
    const fields = Object.values(error.fieldErrors());
    return fields.length ? fields.join(" ") : error.message;
  }
  if (error.status >= 500) {
    return "Beldium could not save the file just now. Retry in a moment; nothing you entered was lost.";
  }
  return error.message || "The file could not be uploaded. Retry in a moment.";
}
