import { useMutation, useQueryClient } from "@tanstack/react-query";
import { FileUp, Loader2 } from "lucide-react";
import * as React from "react";
import { toast } from "sonner";

import { Panel } from "@/components/beldium/stat-card";
import { StatusBadge } from "@/components/beldium/status-badge";
import { Button } from "@/components/ui/button";
import { ApiError } from "@/lib/api/errors";
import {
  submitConditionEvidence,
  type ApprovalCondition,
  type ConditionStatus,
  type LogisticsDomainKey,
} from "@/lib/api/logistics";
import { logisticsKeys, useLogisticsApplication } from "@/lib/api/logistics-queries";
import type { UUID } from "@/lib/api/types";
import { documentChecklist } from "@/lib/onboarding-store";

/**
 * Approval conditions on the operator's real (backend) application, each with
 * its own evidence upload (LC-01). Uploading never resolves a condition: a
 * compliance officer accepts the evidence and resolves it.
 */

const STATUS: Record<ConditionStatus, [string, "warning" | "info" | "success" | "danger"]> = {
  open: ["Awaiting your evidence", "warning"],
  under_review: ["Evidence under review", "info"],
  evidence_accepted: ["Evidence accepted", "success"],
  evidence_rejected: ["Resubmission requested", "danger"],
  resolved: ["Resolved", "success"],
};

const describe = (err: unknown) =>
  err instanceof ApiError || err instanceof Error ? err.message : "Please try again.";

const titleFor = (type: string) => documentChecklist.find((d) => d.type === type)?.title ?? type;
const when = (iso: string | null | undefined) =>
  iso ? new Date(iso).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" }) : "";

const field =
  "h-9 rounded-md border border-input bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring";

function UploadForm({
  condition,
  applicationId,
}: {
  condition: ApprovalCondition;
  applicationId: UUID;
}) {
  const queryClient = useQueryClient();
  // A resubmission keeps the type already submitted, so it becomes the next
  // version of that evidence instead of a parallel document.
  const [chosen, setChosen] = React.useState(
    condition.evidence.find((d) => d.is_current)?.document_type ?? "",
  );
  const [title, setTitle] = React.useState(
    condition.requested_document_type
      ? titleFor(condition.requested_document_type)
      : (condition.evidence.find((d) => d.is_current)?.title ?? ""),
  );
  const [file, setFile] = React.useState<File | null>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);

  // Older conditions do not name a document; the operator says what the file
  // is. A checklist type replaces that document, so the register keeps one record.
  const otherType = `condition_evidence:${condition.id}`;
  const documentType = condition.requested_document_type || chosen;
  const domain: LogisticsDomainKey | undefined = condition.requested_document_type
    ? undefined
    : (documentChecklist.find((d) => d.type === chosen)?.domain ?? "operational");

  const upload = useMutation({
    mutationFn: () =>
      submitConditionEvidence(condition.id, {
        title: title.trim(),
        file: file as File,
        document_type: documentType,
        ...(domain ? { domain } : {}),
      }),
    onSuccess: () => {
      toast.success("Evidence submitted. A compliance officer will review it.");
      setFile(null);
      if (inputRef.current) inputRef.current.value = "";
      void queryClient.invalidateQueries({ queryKey: logisticsKeys.application(applicationId) });
    },
    onError: (err) => toast.error("The evidence was not uploaded", { description: describe(err) }),
  });

  return (
    <form
      className="mt-3 grid gap-2 border-t border-border pt-3 sm:grid-cols-[1fr_1fr_auto]"
      onSubmit={(e) => {
        e.preventDefault();
        if (!documentType) return void toast.error("Say which document you are uploading.");
        if (!title.trim()) return void toast.error("Give the document a title.");
        if (!file) return void toast.error("Choose the file to upload.");
        upload.mutate();
      }}
    >
      {condition.requested_document_type ? null : (
        <select
          value={chosen}
          onChange={(e) => {
            setChosen(e.target.value);
            const known = documentChecklist.find((d) => d.type === e.target.value);
            if (known && !title.trim()) setTitle(known.title);
          }}
          aria-label="Which document this is"
          className={`${field} sm:col-span-3`}
        >
          <option value="">Which document are you uploading?</option>
          {documentChecklist.map((d) => (
            <option key={d.type} value={d.type}>
              {d.title}
            </option>
          ))}
          <option value={otherType}>Another document</option>
        </select>
      )}
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Document title"
        aria-label="Document title"
        className={field}
      />
      <input
        ref={inputRef}
        type="file"
        accept=".pdf,.jpg,.jpeg,.png"
        aria-label="Evidence file"
        onChange={(e) => setFile(e.target.files?.[0] ?? null)}
        className={`${field} py-1.5 text-xs`}
      />
      <Button type="submit" size="sm" disabled={upload.isPending}>
        {upload.isPending ? (
          <Loader2 className="h-3.5 w-3.5 animate-spin" />
        ) : (
          <FileUp className="h-3.5 w-3.5" />
        )}
        Submit evidence
      </Button>
    </form>
  );
}

function ConditionItem({
  condition,
  applicationId,
}: {
  condition: ApprovalCondition;
  applicationId: UUID;
}) {
  const [label, tone] = STATUS[condition.status];
  const current = condition.evidence.filter((d) => d.is_current);
  const canUpload = condition.status !== "resolved" && condition.status !== "evidence_accepted";
  return (
    <li className="py-4 first:pt-0 last:pb-0">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="text-sm font-semibold">{condition.title}</p>
          <p className="text-xs text-muted-foreground">{condition.description}</p>
        </div>
        <StatusBadge value={label} tone={tone} />
      </div>
      <p className="mt-1 text-xs text-muted-foreground">
        {condition.requested_document_type
          ? `Requested: ${titleFor(condition.requested_document_type)} · `
          : ""}
        Due {condition.due_date}
        {condition.is_overdue ? " (overdue)" : ""}
      </p>
      {condition.instructions ? <p className="mt-2 text-sm">{condition.instructions}</p> : null}
      {current.length > 0 ? (
        <ul className="mt-2 space-y-1 text-xs">
          {current.map((d) => (
            <li key={d.id}>
              {d.title} · v{d.version} · {when(d.created_at)} ·{" "}
              {d.status === "verified"
                ? "accepted"
                : d.status === "rejected"
                  ? "rejected"
                  : "awaiting review"}
              {d.review_notes ? ` · ${d.review_notes}` : ""}
            </li>
          ))}
        </ul>
      ) : null}
      {condition.status === "resolved" ? (
        <p className="mt-2 text-xs text-muted-foreground">
          Resolved {when(condition.cleared_at)}
          {condition.resolution_notes ? `: ${condition.resolution_notes}` : ""}
        </p>
      ) : null}
      {condition.status === "evidence_accepted" ? (
        <p className="mt-2 text-xs text-muted-foreground">
          Your evidence was accepted. The compliance officer will now resolve this condition.
        </p>
      ) : null}
      {canUpload ? <UploadForm condition={condition} applicationId={applicationId} /> : null}
    </li>
  );
}

export function ApprovalConditions({ applicationId }: { applicationId: UUID | null }) {
  const application = useLogisticsApplication(applicationId);
  const conditions = application.data?.conditions ?? [];
  if (!applicationId || conditions.length === 0) return null;
  const ordered = [...conditions].sort(
    (a, b) => Number(a.status === "resolved") - Number(b.status === "resolved"),
  );
  return (
    <Panel
      title="Approval conditions"
      description="Upload the evidence each condition asks for. A compliance officer reviews it and resolves the condition."
    >
      <ul className="divide-y divide-border">
        {ordered.map((c) => (
          <ConditionItem key={c.id} condition={c} applicationId={applicationId} />
        ))}
      </ul>
    </Panel>
  );
}
