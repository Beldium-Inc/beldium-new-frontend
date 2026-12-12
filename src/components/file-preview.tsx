import { useEffect, useState, type ReactNode } from "react";
import { FileWarning, Loader2 } from "lucide-react";
import { apiFetchBlob } from "@/lib/api/client";
import { ApiError } from "@/lib/api/errors";

// Only these kinds are ever shown inside the app. HTML and SVG are left out on
// purpose: an uploaded HTML or SVG file shown from a blob URL runs with this
// site's origin, so a booby trapped "document" could act as the reviewer who
// opens it. Everything else is offered as a download only.
const PREVIEWABLE_TEXT_EXTENSIONS = new Set(["txt", "csv"]);

/** What the file's own first bytes say it is, never what the uploader claimed. */
function typeFromBytes(head: Uint8Array): string | null {
  const startsWith = (...bytes: number[]) => bytes.every((b, i) => head[i] === b);
  if (startsWith(0x25, 0x50, 0x44, 0x46, 0x2d)) return "application/pdf"; // %PDF-
  if (startsWith(0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a)) return "image/png";
  if (startsWith(0xff, 0xd8, 0xff)) return "image/jpeg";
  if (startsWith(0x47, 0x49, 0x46, 0x38)) return "image/gif"; // GIF8
  if (
    startsWith(0x52, 0x49, 0x46, 0x46) && // RIFF
    head[8] === 0x57 &&
    head[9] === 0x45 &&
    head[10] === 0x42 &&
    head[11] === 0x50 // WEBP
  ) {
    return "image/webp";
  }
  return null;
}

/**
 * The type to show the file as, or null when it must not be shown inline.
 *
 * Storage often answers with application/octet-stream, and the type it does
 * send comes from whatever the uploader claimed, so neither is trusted. A
 * plain text file is the one kind recognised by name, and it is only ever
 * shown in a sandboxed frame.
 */
async function previewType(blob: Blob, originalName: string): Promise<string | null> {
  const head = new Uint8Array(await blob.slice(0, 16).arrayBuffer());
  const sniffed = typeFromBytes(head);
  if (sniffed) return sniffed;
  const ext = originalName.split(".").pop()?.toLowerCase() ?? "";
  const declared = blob.type.split(";")[0]?.trim() ?? "";
  const plainOrUnknown =
    declared === "" || declared === "text/plain" || declared === "application/octet-stream";
  if (PREVIEWABLE_TEXT_EXTENSIONS.has(ext) && plainOrUnknown) return "text/plain";
  return null;
}

export function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

export const formatDate = (v: string | null) => (v ? new Date(v).toLocaleString() : "-");

/**
 * `type` is what the bytes were recognised as, or "" when the file can only be
 * downloaded. The object URL then carries application/octet-stream, so even
 * opening it in a new tab saves it rather than rendering it.
 */
export type LoadedFile = { url: string; type: string; size: number };

/** Fetch a protected file with the bearer token and expose it as an object URL. */
export function useProtectedFile(url: string | null, originalName: string) {
  const [file, setFile] = useState<LoadedFile | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setFile(null);
    setError(null);
    if (!url) return;
    const controller = new AbortController();
    let objectUrl: string | null = null;
    apiFetchBlob(url, controller.signal)
      .then(async (blob) => {
        const type = await previewType(blob, originalName);
        if (controller.signal.aborted) return;
        const typed = new Blob([blob], { type: type ?? "application/octet-stream" });
        objectUrl = URL.createObjectURL(typed);
        setFile({ url: objectUrl, type: type ?? "", size: blob.size });
      })
      .catch((err: unknown) => {
        if (controller.signal.aborted) return;
        // A network-level failure here is about the file download, not the
        // API as a whole, so don't reuse networkError's "cannot reach" text.
        setError(
          err instanceof ApiError && err.code !== "network_error"
            ? err.message
            : "The file could not be downloaded. Close and reopen it to try again.",
        );
      });
    return () => {
      controller.abort();
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [url, originalName]);

  return { file, error };
}

export function Preview({
  file,
  error,
  hasUrl,
  name,
}: {
  file: LoadedFile | null;
  error: string | null;
  hasUrl: boolean;
  name: string;
}) {
  if (!hasUrl) {
    return (
      <Placeholder icon={<FileWarning className="size-6" />}>
        No file was uploaded for this document.
      </Placeholder>
    );
  }
  if (error) {
    return <Placeholder icon={<FileWarning className="size-6" />}>{error}</Placeholder>;
  }
  if (!file) {
    return (
      <Placeholder icon={<Loader2 className="size-6 animate-spin" />}>
        Loading document…
      </Placeholder>
    );
  }
  if (file.type.startsWith("image/")) {
    return (
      <div className="flex h-full items-center justify-center overflow-auto bg-muted p-4">
        <img src={file.url} alt={name} className="max-h-full max-w-full object-contain" />
      </div>
    );
  }
  if (file.type === "application/pdf") {
    // The browser's PDF viewer refuses to run inside a sandboxed frame, and a
    // file whose bytes start with %PDF- is drawn by that viewer, never as a page.
    return <iframe src={file.url} title={name} className="h-full w-full bg-white" />;
  }
  if (file.type === "text/plain") {
    // An empty sandbox: no script, no forms, no same origin access.
    return <iframe src={file.url} title={name} sandbox="" className="h-full w-full bg-white" />;
  }
  return (
    <Placeholder icon={<FileWarning className="size-6" />}>
      This file can't be previewed here. Download it to read it.
    </Placeholder>
  );
}

export function Placeholder({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-2 bg-muted p-6 text-center text-sm text-muted-foreground">
      {icon}
      <p>{children}</p>
    </div>
  );
}
