import { useCallback, useEffect, useRef, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { AlertCircle, Loader2, RotateCcw } from "lucide-react";
import { toast } from "sonner";
import {
  invalidateApplication,
  queryKeys,
  uploadDocument,
  uploadErrorMessage,
  type UploadPhase,
  type UUID,
} from "@/lib/api";

// Checklist uploads for the onboarding flows (QC-02 and the CTO's upload
// requirements): one file at a time, real progress, a plain reason when one
// fails, and a Retry that reuses the file already picked. A failure never
// touches the rest of the application, which is saved on the server.

export type DocumentUpload = {
  title: string;
  file: File;
  phase: UploadPhase | "queued" | "failed";
  /** 0 to 1 while sending. */
  progress: number;
  error?: string;
};

type Job = { documentType: string; title: string; file: File };

const MAX_DOCUMENT_BYTES = 10 * 1024 * 1024;
const ALLOWED_EXTENSIONS = new Set(["pdf", "doc", "docx", "jpg", "jpeg", "png"]);

export function useDocumentUploads(
  applicationId: UUID | null,
  options: { onUploaded?: (documentType: string) => void } = {},
) {
  const queryClient = useQueryClient();
  const [uploads, setUploads] = useState<Record<string, DocumentUpload>>({});
  const queue = useRef<Job[]>([]);
  const running = useRef(false);
  const mounted = useRef(true);
  const onUploaded = useRef(options.onUploaded);
  onUploaded.current = options.onUploaded;

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  const patch = useCallback((documentType: string, change: Partial<DocumentUpload>) => {
    if (!mounted.current) return;
    setUploads((current) => {
      const existing = current[documentType];
      return existing ? { ...current, [documentType]: { ...existing, ...change } } : current;
    });
  }, []);

  const runQueue = useCallback(async () => {
    if (running.current || !applicationId) return;
    running.current = true;
    try {
      let job: Job | undefined;
      while ((job = queue.current.shift())) {
        const { documentType, title, file } = job;
        try {
          await uploadDocument(
            applicationId,
            { document_type: documentType, file, title },
            {
              onProgress: (phase, fraction) => patch(documentType, { phase, progress: fraction }),
            },
          );
          invalidateApplication(queryClient, applicationId);
          await queryClient.invalidateQueries({
            queryKey: queryKeys.documentRequirements(applicationId),
          });
          if (mounted.current) {
            setUploads((current) => {
              const next = { ...current };
              delete next[documentType];
              return next;
            });
          }
          toast.success(`${title} uploaded.`);
          onUploaded.current?.(documentType);
        } catch (error) {
          patch(documentType, { phase: "failed", error: uploadErrorMessage(error) });
        }
      }
    } finally {
      running.current = false;
    }
  }, [applicationId, patch, queryClient]);

  const start = useCallback(
    (documentType: string, title: string, file: File) => {
      if (!applicationId) {
        toast.error("Save the organisation details first.");
        return;
      }
      // Refuse what the server would refuse, before anything is sent.
      const tooBig = file.size > MAX_DOCUMENT_BYTES;
      const extension = file.name.includes(".")
        ? (file.name.split(".").pop() ?? "").toLowerCase()
        : "";
      const wrongType = !ALLOWED_EXTENSIONS.has(extension);
      if (tooBig || wrongType || file.size === 0) {
        setUploads((current) => ({
          ...current,
          [documentType]: {
            title,
            file,
            phase: "failed",
            progress: 0,
            error: tooBig
              ? "It is larger than 10 MB. Compress it or choose a smaller file."
              : file.size === 0
                ? "The file is empty."
                : "Only PDF, Word, JPEG and PNG files are supported.",
          },
        }));
        return;
      }
      // A newer pick for the same document replaces one still waiting.
      queue.current = queue.current.filter((j) => j.documentType !== documentType);
      queue.current.push({ documentType, title, file });
      setUploads((current) => ({
        ...current,
        [documentType]: { title, file, phase: "queued", progress: 0 },
      }));
      void runQueue();
    },
    [applicationId, runQueue],
  );

  const retry = useCallback(
    (documentType: string) => {
      const failed = uploads[documentType];
      if (failed) start(documentType, failed.title, failed.file);
    },
    [start, uploads],
  );

  const dismiss = useCallback((documentType: string) => {
    setUploads((current) => {
      const next = { ...current };
      delete next[documentType];
      return next;
    });
  }, []);

  const isBusy = (documentType: string) => {
    const phase = uploads[documentType]?.phase;
    return phase !== undefined && phase !== "failed";
  };

  return { uploads, start, retry, dismiss, isBusy };
}

const PHASE_LABEL: Record<Exclude<DocumentUpload["phase"], "failed">, string> = {
  queued: "Waiting to upload",
  starting: "Preparing upload",
  sending: "Uploading",
  checking: "Checking the file",
};

/** The line under a checklist row while its file uploads, or after it failed. */
export function DocumentUploadStatus({
  upload,
  onRetry,
  onDismiss,
}: {
  upload: DocumentUpload | undefined;
  onRetry: () => void;
  onDismiss: () => void;
}) {
  if (!upload) return null;
  if (upload.phase === "failed") {
    return (
      <div className="mt-2 flex flex-wrap items-start gap-2 rounded-[10px] border border-destructive/40 bg-destructive/5 px-3 py-2 text-xs">
        <AlertCircle className="mt-0.5 size-3.5 shrink-0 text-destructive" />
        <p className="min-w-0 flex-1 text-destructive">
          <span className="font-medium">{upload.file.name} was not uploaded.</span> {upload.error}
        </p>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex items-center gap-1 rounded-md border border-border bg-background px-2 py-1 font-medium hover:bg-muted"
          >
            <RotateCcw className="size-3" /> Retry
          </button>
          <button
            type="button"
            onClick={onDismiss}
            className="rounded-md px-2 py-1 text-muted-foreground hover:bg-muted"
          >
            Dismiss
          </button>
        </div>
      </div>
    );
  }
  const percent = Math.round(upload.progress * 100);
  const sending = upload.phase === "sending";
  return (
    <div className="mt-2 space-y-1" role="status" aria-live="polite">
      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
        <Loader2 className="size-3 animate-spin" />
        <span className="truncate">
          {PHASE_LABEL[upload.phase]}
          {sending ? ` ${percent}%` : ""} · {upload.file.name}
        </span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-muted">
        <div
          className="h-full rounded-full bg-brand transition-[width] duration-300"
          style={{ width: `${upload.phase === "checking" ? 100 : sending ? percent : 4}%` }}
        />
      </div>
    </div>
  );
}
