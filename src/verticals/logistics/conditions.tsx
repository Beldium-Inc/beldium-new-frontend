import * as React from "react";
import {
  CheckCircle2,
  Download,
  FileUp,
  History,
  Link2,
  Loader2,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";
import { toast } from "sonner";

import { apiFetchBlob } from "@/lib/api/client";
import { ApiError } from "@/lib/api/errors";
import { logisticsDocumentCatalogue } from "@/lib/onboarding/logistics";
import { cn } from "@/lib/utils";
import { DocStatusBadge, Pill } from "@/verticals/logistics/bits";
import type {
  Company,
  CompanyCondition,
  ComplianceDocument,
  ConditionStatus,
} from "@/verticals/logistics/mock-data";
import { useApp } from "@/verticals/logistics/store";

/**
 * One approval condition with its own evidence and review area (LC-01).
 *
 * The applicant uploads against the condition; the officer accepts or
 * rejects that evidence and then resolves the condition as a separate,
 * explicit step. Evidence shown here is the same record as in the document
 * register, never a copy.
 */

const describeError = (err: unknown) =>
  err instanceof ApiError || err instanceof Error ? err.message : "Please try again.";

const STATUS: Record<ConditionStatus, [string, string]> = {
  open: ["warning", "Awaiting evidence"],
  under_review: ["info", "Evidence under review"],
  evidence_accepted: ["success", "Evidence accepted"],
  evidence_rejected: ["danger", "Resubmission requested"],
  resolved: ["success", "Resolved"],
};

export function documentTypeTitle(type: string | undefined): string {
  if (!type) return "";
  return logisticsDocumentCatalogue.find((d) => d.type === type)?.title ?? type;
}

export function ConditionStatusPill({ condition }: { condition: CompanyCondition }) {
  const [tone, label] = STATUS[condition.status ?? (condition.cleared ? "resolved" : "open")];
  return <Pill tone={tone}>{label}</Pill>;
}

async function openProtected(doc: ComplianceDocument) {
  if (!doc.downloadUrl) return;
  try {
    const blob = await apiFetchBlob(doc.downloadUrl);
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = doc.originalName || doc.name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 30_000);
  } catch (err) {
    toast.error("The file could not be downloaded", { description: describeError(err) });
  }
}

const field =
  "rounded-lg border border-input bg-white px-3 py-2 text-xs outline-none focus:border-[var(--link)] focus:ring-2 focus:ring-[var(--link)]/20";
const button =
  "inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold disabled:opacity-40";

function EvidenceRow({
  doc,
  resolvedVersion,
}: {
  doc: ComplianceDocument;
  resolvedVersion?: number | null | undefined;
}) {
  return (
    <li className="flex flex-wrap items-center gap-2 px-3 py-2 text-xs">
      <span className="font-medium text-[var(--brand)]">{doc.name}</span>
      <span className="text-muted-foreground">
        v{doc.version ?? 1} · {doc.uploadedAt}
      </span>
      <DocStatusBadge status={doc.status} />
      {doc.isCurrent === false ? <Pill tone="neutral">Superseded</Pill> : null}
      {resolvedVersion && resolvedVersion === doc.version ? (
        <Pill tone="success">Resolved on this version</Pill>
      ) : null}
      {doc.downloadUrl ? (
        <button
          type="button"
          onClick={() => void openProtected(doc)}
          className="ml-auto inline-flex items-center gap-1 text-[var(--link)] hover:underline"
        >
          <Download className="h-3.5 w-3.5" /> Download
        </button>
      ) : null}
      {doc.reviewNotes ? (
        <p className="w-full text-muted-foreground">Review note: {doc.reviewNotes}</p>
      ) : null}
    </li>
  );
}

/** Officer: accept or reject the current evidence, link stray evidence, resolve. */
function ReviewerActions({
  company,
  condition,
}: {
  company: Company;
  condition: CompanyCondition;
}) {
  const { reviewDocument, resolveCondition, linkConditionEvidence, canReview } = useApp();
  const [notes, setNotes] = React.useState("");
  const [linkId, setLinkId] = React.useState("");
  const [busy, setBusy] = React.useState<string | null>(null);

  const evidence = condition.evidence ?? [];
  const current = evidence.filter((d) => d.isCurrent !== false);
  const pending = current.filter((d) => d.status === "pending");
  const status = condition.status ?? "open";
  // Current register documents that could answer this condition: not already
  // evidence for it, and not evidence for another open condition.
  const openIds = new Set((company.conditions ?? []).filter((c) => !c.cleared).map((c) => c.id));
  const linkable = company.documents.filter(
    (d) =>
      d.isCurrent !== false &&
      d.conditionId !== condition.id &&
      !(d.conditionId && openIds.has(d.conditionId)),
  );
  const preferred = linkable.filter(
    (d) => condition.requestedType && d.documentType === condition.requestedType,
  );

  const run = async (key: string, action: () => Promise<void>, done: string) => {
    if (!notes.trim() && key !== "link") {
      toast.error("Add a review note first.");
      return;
    }
    setBusy(key);
    try {
      await action();
      toast.success(done);
      setNotes("");
      setLinkId("");
    } catch (err) {
      toast.error("That was not recorded", { description: describeError(err) });
    } finally {
      setBusy(null);
    }
  };

  if (!canReview) return null;

  return (
    <div className="mt-3 space-y-3 border-t border-border pt-3">
      {current.length === 0 ? (
        <div className="flex flex-wrap items-center gap-2">
          <select
            value={linkId}
            onChange={(e) => setLinkId(e.target.value)}
            aria-label="Document already in the register"
            className={cn(field, "min-w-0 flex-1")}
          >
            <option value="">Link a document already in the register…</option>
            {[...preferred, ...linkable.filter((d) => !preferred.includes(d))].map((d) => (
              <option key={d.id} value={d.id}>
                {d.name} · v{d.version ?? 1} · {d.uploadedAt}
              </option>
            ))}
          </select>
          <button
            type="button"
            disabled={!linkId || busy !== null}
            onClick={() =>
              void run(
                "link",
                () => linkConditionEvidence(condition.id, linkId),
                "Document linked to the condition",
              )
            }
            className={cn(button, "border border-border text-[var(--brand)]")}
          >
            {busy === "link" ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Link2 className="h-3.5 w-3.5" />
            )}
            Link as evidence
          </button>
        </div>
      ) : null}

      {status !== "open" ? (
        <>
          <textarea
            rows={2}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder={
              status === "evidence_accepted"
                ? "Resolution note (required): why this condition is now satisfied"
                : "Review note (required)"
            }
            className={cn(field, "w-full")}
          />
          <div className="flex flex-wrap gap-2">
            {pending.length > 0 ? (
              <>
                <button
                  type="button"
                  disabled={busy !== null}
                  onClick={() =>
                    void run(
                      "accept",
                      async () => {
                        for (const doc of pending)
                          await reviewDocument(doc.id, "verified", notes.trim());
                      },
                      "Evidence accepted. Resolve the condition when you are satisfied.",
                    )
                  }
                  className={cn(button, "bg-[var(--success)] text-[var(--success-foreground)]")}
                >
                  <CheckCircle2 className="h-3.5 w-3.5" /> Accept evidence
                </button>
                <button
                  type="button"
                  disabled={busy !== null}
                  onClick={() =>
                    void run(
                      "reject",
                      async () => {
                        for (const doc of pending)
                          await reviewDocument(doc.id, "rejected", notes.trim());
                      },
                      "Resubmission requested",
                    )
                  }
                  className={cn(button, "bg-[var(--danger)] text-white")}
                >
                  <RotateCcw className="h-3.5 w-3.5" /> Request resubmission
                </button>
              </>
            ) : null}
            <button
              type="button"
              disabled={status !== "evidence_accepted" || busy !== null}
              title={
                status === "evidence_accepted"
                  ? undefined
                  : "Accept the evidence for this condition first"
              }
              onClick={() =>
                void run(
                  "resolve",
                  () => resolveCondition(condition.id, notes.trim()),
                  `${condition.title}: resolved`,
                )
              }
              className={cn(button, "bg-[var(--brand)] text-white")}
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              {busy === "resolve" ? "Resolving…" : "Mark as resolved"}
            </button>
          </div>
        </>
      ) : null}
    </div>
  );
}

/** Applicant: upload the replacement evidence against this condition. */
function ApplicantUpload({ condition }: { condition: CompanyCondition }) {
  const { submitConditionEvidence } = useApp();
  const requested = documentTypeTitle(condition.requestedType);
  const [title, setTitle] = React.useState(
    requested || condition.evidence?.find((d) => d.isCurrent !== false)?.name || "",
  );
  const [file, setFile] = React.useState<File | null>(null);
  const [busy, setBusy] = React.useState(false);
  const inputRef = React.useRef<HTMLInputElement>(null);

  // Older conditions do not name a document type, so the applicant says what
  // the file is. A checklist type replaces that register entry (keeping one
  // record); "Other" gets a type of its own so it never overwrites anything.
  // A resubmission keeps the type already submitted, so it becomes the next
  // version of that evidence instead of a parallel document.
  const [chosenType, setChosenType] = React.useState(
    condition.evidence?.find((d) => d.isCurrent !== false)?.documentType ?? "",
  );
  const otherType = `condition_evidence:${condition.id}`;
  const documentType = condition.requestedType || chosenType;
  const domain = condition.requestedType
    ? undefined
    : (logisticsDocumentCatalogue.find((d) => d.type === chosenType)?.domain ?? "operational");

  const submit = async () => {
    if (!file) {
      toast.error("Choose the file to upload.");
      return;
    }
    if (!documentType) {
      toast.error("Say which document you are uploading.");
      return;
    }
    if (!title.trim()) {
      toast.error("Give the document a title.");
      return;
    }
    setBusy(true);
    try {
      await submitConditionEvidence(condition.id, {
        title: title.trim(),
        file,
        documentType,
        ...(domain ? { domain } : {}),
      });
      toast.success("Evidence submitted. A compliance officer will review it.");
      setFile(null);
      if (inputRef.current) inputRef.current.value = "";
    } catch (err) {
      toast.error("The evidence was not uploaded", { description: describeError(err) });
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="mt-3 grid gap-2 border-t border-border pt-3 sm:grid-cols-[1fr_1fr_auto]">
      {condition.requestedType ? null : (
        <select
          value={chosenType}
          onChange={(e) => {
            setChosenType(e.target.value);
            const known = logisticsDocumentCatalogue.find((d) => d.type === e.target.value);
            if (known && !title.trim()) setTitle(known.title);
          }}
          aria-label="Which document this is"
          className={cn(field, "sm:col-span-3")}
        >
          <option value="">Which document are you uploading?</option>
          {logisticsDocumentCatalogue.map((d) => (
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
        className={cn(field, "py-1.5")}
      />
      <button
        type="button"
        disabled={busy}
        onClick={() => void submit()}
        className={cn(button, "justify-center bg-[var(--brand)] text-white")}
      >
        {busy ? (
          <Loader2 className="h-3.5 w-3.5 animate-spin" />
        ) : (
          <FileUp className="h-3.5 w-3.5" />
        )}
        Submit evidence
      </button>
    </div>
  );
}

export function ConditionCard({
  company,
  condition,
  mode,
}: {
  company: Company;
  condition: CompanyCondition;
  mode: "reviewer" | "applicant";
}) {
  const [showHistory, setShowHistory] = React.useState(false);
  const evidence = condition.evidence ?? [];
  const current = evidence.filter((d) => d.isCurrent !== false);
  const status = condition.status ?? "open";
  const canUpload = mode === "applicant" && status !== "resolved" && status !== "evidence_accepted";

  return (
    <article className="rounded-lg border border-border bg-card p-4">
      <div className="flex flex-wrap items-start gap-2">
        <div className="min-w-0 flex-1">
          <p className="font-display text-sm font-semibold text-[var(--brand)]">
            {condition.title}
          </p>
          <p className="mt-0.5 text-xs text-muted-foreground">{condition.description}</p>
        </div>
        <ConditionStatusPill condition={condition} />
      </div>
      <dl className="mt-2 grid gap-x-4 gap-y-1 text-xs sm:grid-cols-2">
        {condition.requestedType ? (
          <div>
            <dt className="inline text-muted-foreground">Requested document: </dt>
            <dd className="inline text-[var(--brand)]">
              {documentTypeTitle(condition.requestedType)}
            </dd>
          </div>
        ) : null}
        {condition.section ? (
          <div>
            <dt className="inline text-muted-foreground">Compliance section: </dt>
            <dd className="inline text-[var(--brand)]">{condition.section}</dd>
          </div>
        ) : null}
        <div>
          <dt className="inline text-muted-foreground">Due: </dt>
          <dd
            className={cn(
              "inline",
              condition.overdue ? "text-[var(--danger)]" : "text-[var(--brand)]",
            )}
          >
            {condition.due}
            {condition.overdue ? " (overdue)" : ""}
          </dd>
        </div>
        {condition.scope ? (
          <div>
            <dt className="inline text-muted-foreground">Service restricted: </dt>
            <dd className="inline text-[var(--brand)]">{condition.scope}</dd>
          </div>
        ) : null}
      </dl>
      {condition.instructions ? (
        <p className="mt-2 rounded-md bg-[var(--brand-soft)] px-3 py-2 text-xs text-[var(--brand)]">
          {condition.instructions}
        </p>
      ) : null}

      <div className="mt-3">
        <p className="mb-1 text-xs font-medium text-[var(--brand)]">Evidence</p>
        {current.length === 0 ? (
          <p className="text-xs text-muted-foreground">
            {mode === "applicant"
              ? "Nothing submitted against this condition yet."
              : "No evidence linked yet. The applicant uploads it here, or link a document that is already in the register."}
          </p>
        ) : (
          <ul className="divide-y divide-border rounded-md border border-border">
            {current.map((doc) => (
              <EvidenceRow key={doc.id} doc={doc} resolvedVersion={condition.resolvedVersion} />
            ))}
          </ul>
        )}
      </div>

      {status === "resolved" ? (
        <p className="mt-3 rounded-md bg-[var(--success)]/10 px-3 py-2 text-xs text-[var(--brand)]">
          Resolved {condition.resolvedAt}
          {condition.resolvedBy ? ` by ${condition.resolvedBy}` : ""}
          {condition.resolvedVersion ? ` on evidence v${condition.resolvedVersion}` : ""}
          {condition.resolutionNotes ? `: ${condition.resolutionNotes}` : ""}
        </p>
      ) : null}

      {mode === "reviewer" && status !== "resolved" ? (
        <ReviewerActions company={company} condition={condition} />
      ) : null}
      {canUpload ? <ApplicantUpload condition={condition} /> : null}
      {mode === "applicant" && status === "evidence_accepted" ? (
        <p className="mt-3 text-xs text-muted-foreground">
          Your evidence was accepted. The compliance officer will now resolve this condition.
        </p>
      ) : null}

      <button
        type="button"
        onClick={() => setShowHistory((v) => !v)}
        className="mt-3 inline-flex items-center gap-1 text-xs text-[var(--link)] hover:underline"
      >
        <History className="h-3.5 w-3.5" /> {showHistory ? "Hide history" : "History"}
      </button>
      {showHistory ? (
        <ol className="mt-2 space-y-1 border-l border-border pl-3 text-xs text-muted-foreground">
          <li>
            Condition set{condition.createdAt ? ` ${condition.createdAt}` : ""}, due {condition.due}
          </li>
          {[...evidence].reverse().map((doc) => (
            <li key={doc.id}>
              v{doc.version ?? 1} submitted {doc.uploadedAt}: {doc.name}
              {doc.reviewedAt
                ? ` · ${doc.status === "verified" ? "accepted" : doc.status} ${doc.reviewedAt}`
                : " · awaiting review"}
              {doc.reviewNotes ? ` (${doc.reviewNotes})` : ""}
            </li>
          ))}
          {condition.resolvedAt ? (
            <li>
              Resolved {condition.resolvedAt}
              {condition.resolvedBy ? ` by ${condition.resolvedBy}` : ""}
              {condition.resolutionNotes ? `: ${condition.resolutionNotes}` : ""}
            </li>
          ) : null}
        </ol>
      ) : null}
    </article>
  );
}

export function ConditionList({
  company,
  mode,
  emptyText,
}: {
  company: Company;
  mode: "reviewer" | "applicant";
  emptyText?: string;
}) {
  const conditions = company.conditions ?? [];
  if (conditions.length === 0) {
    return emptyText ? <p className="text-xs text-muted-foreground">{emptyText}</p> : null;
  }
  const ordered = [...conditions].sort((a, b) => Number(a.cleared) - Number(b.cleared));
  return (
    <div className="space-y-3">
      {ordered.map((c) => (
        <ConditionCard key={c.id} company={company} condition={c} mode={mode} />
      ))}
    </div>
  );
}
