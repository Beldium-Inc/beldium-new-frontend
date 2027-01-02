import * as React from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, Check } from "lucide-react";
import { toast } from "sonner";

import { ApiError } from "@/lib/api/errors";
import {
  openBatchEvidence,
  type Batch,
  type BatchHold,
  type EvidenceEntry,
} from "@/lib/api/quality-batches";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  BATCH_STAGES,
  deadlineText,
  holdState,
  hoursBetween,
  limitText,
  ruleText,
  signOffSealReadings,
} from "./batch-rules";
import { BatchSteps, EvidenceReviewForm, EvidenceUploadForm, ReleaseHoldForm } from "./batch-steps";
import { FailDisputePanel } from "./fail-dispute";
import { HoldStatePill } from "./open-holds";
import { PendingApprovalNote, usePendingApprovals } from "./pending-approval";
import { SealTable } from "./seal-table";
import { isSimulation } from "./simulation";
import { SimulationBanner, SimulationPill } from "./simulation-mark";
import { EmptyState, Field, PageHeader, Pill, SectionTitle, Surface } from "./ui";

const OUTCOME_TONE = { PASS: "success", BORDERLINE: "warning", FAIL: "danger" } as const;

function when(iso: string | null | undefined): string {
  return iso
    ? new Date(iso).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" })
    : "Not recorded";
}

/** One batch from declaration to certificate, with the steps this person can take. */
export function BatchRecord({ batch }: { batch: Batch }) {
  const simulation = isSimulation(batch);
  return (
    <>
      <Link
        to="/quality/batches"
        className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-link hover:underline"
      >
        <ArrowLeft className="size-4" /> Back to batches
      </Link>
      {simulation ? (
        <SimulationBanner>
          This batch is made up, and so is every record on it. Nothing here counts as a real
          decision or certificate.
        </SimulationBanner>
      ) : null}
      <PageHeader
        eyebrow={batch.mineral_code}
        title={batch.reference}
        description={batch.stage_label}
        actions={
          <div className="flex flex-wrap items-center gap-2">
            {simulation ? <SimulationPill /> : null}
            {batch.on_hold ? <Pill tone="danger">On HOLD</Pill> : null}
          </div>
        }
      />
      <StageTrack batch={batch} />
      <div className="mt-6">
        <BatchSteps batch={batch} />
      </div>
      <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_360px]">
        <div className="space-y-6">
          <Holds batch={batch} />
          <FailDisputePanel batch={batch} />
          <Decisions batch={batch} />
          <Certificate batch={batch} />
          <Evidence batch={batch} />
          <Assay batch={batch} />
          <Custody batch={batch} />
          <Sampling batch={batch} />
          <Declaration batch={batch} />
        </div>
        <History batch={batch} />
      </div>
    </>
  );
}

function StageTrack({ batch }: { batch: Batch }) {
  if (batch.stage === "FAILED") {
    return (
      <Surface className="border-destructive/40 bg-danger-soft px-6 py-4">
        <p className="text-sm font-semibold text-destructive">This batch failed.</p>
      </Surface>
    );
  }
  const at = BATCH_STAGES.findIndex((stage) => stage.code === batch.stage);
  return (
    <ol className="grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
      {BATCH_STAGES.map((stage, index) => (
        <li
          key={stage.code}
          aria-current={index === at ? "step" : undefined}
          className={cn(
            "flex items-center gap-2 rounded-lg border px-3 py-2 text-xs",
            index < at && "border-border bg-card text-muted-foreground",
            index === at && "border-navy bg-navy font-semibold text-navy-foreground",
            index > at && "border-dashed border-border text-muted-foreground",
          )}
        >
          {index < at ? <Check className="size-3.5 shrink-0" /> : <span>{index + 1}</span>}
          {stage.label}
        </li>
      ))}
    </ol>
  );
}

function Holds({ batch }: { batch: Batch }) {
  const [releasing, setReleasing] = React.useState<BatchHold | null>(null);
  const pendingOn = usePendingApprovals();
  if (batch.holds.length === 0) return null;
  const canRelease = batch.my_actions.includes("release_hold");
  const now = new Date();
  return (
    <Surface>
      <SectionTitle title="HOLDs" hint="The batch stops until every HOLD is released" />
      <div className="divide-y divide-border">
        {batch.holds.map((hold) => (
          <div key={hold.id} className="flex flex-wrap items-start justify-between gap-3 px-6 py-4">
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-navy">{hold.reason_label}</p>
              <p className="mt-0.5 text-sm text-muted-foreground">{hold.detail}</p>
              <p className="mt-1 text-xs text-muted-foreground">
                Raised {when(hold.raised_at)} by {hold.raised_by} · {deadlineText(hold.deadline)}
              </p>
              {hold.released ? (
                <p className="mt-1 text-xs text-muted-foreground">
                  Released by {hold.released_by}: {hold.release_reason}
                </p>
              ) : (
                <div className="mt-2">
                  <PendingApprovalNote request={pendingOn("hold_release_escalated", hold.id)} />
                </div>
              )}
            </div>
            <div className="flex items-center gap-2">
              <HoldStatePill state={holdState(hold, now)} />
              {canRelease && !hold.released && !pendingOn("hold_release_escalated", hold.id) ? (
                <Button size="sm" variant="outline" onClick={() => setReleasing(hold)}>
                  Release
                </Button>
              ) : null}
            </div>
          </div>
        ))}
      </div>
      {releasing ? (
        <ReleaseHoldForm batch={batch} hold={releasing} onClose={() => setReleasing(null)} />
      ) : null}
    </Surface>
  );
}

function Decisions({ batch }: { batch: Batch }) {
  if (!batch.decisions?.length) return null;
  const simulation = isSimulation(batch);
  return (
    <Surface>
      <SectionTitle
        title="Quality decision"
        hint="A decision is never edited. A new one replaces it on the record."
        action={simulation ? <SimulationPill /> : undefined}
      />
      <div className="divide-y divide-border">
        {[...batch.decisions].reverse().map((decision) => (
          <div key={decision.id} className={cn("px-6 py-5", decision.superseded && "opacity-60")}>
            <div className="flex flex-wrap items-center gap-2">
              <Pill tone={OUTCOME_TONE[decision.outcome]}>{decision.outcome}</Pill>
              {decision.superseded ? <Pill>Replaced</Pill> : null}
              <span className="text-xs text-muted-foreground">
                {decision.decided_by} · {when(decision.decided_at)} · rule version{" "}
                {decision.rule_version}
              </span>
            </div>
            <ul className="mt-3 space-y-2 text-sm">
              {decision.parameters.map((row) => (
                <li key={row.analyte} className="rounded-lg border border-border px-4 py-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-medium text-navy">{row.analyte}</span>
                    <Pill tone={OUTCOME_TONE[row.outcome]}>{row.outcome}</Pill>
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {row.value} ± {row.uncertainty} {row.unit} ·{" "}
                    {limitText({ ...row.limit, unit: row.unit })}
                  </p>
                  {ruleText(row.borderline_rule) ? (
                    <p className="mt-1 text-xs text-muted-foreground">
                      Rule used: {ruleText(row.borderline_rule)}
                    </p>
                  ) : null}
                </li>
              ))}
            </ul>
            {decision.note ? (
              <p className="mt-3 text-sm text-muted-foreground">{decision.note}</p>
            ) : null}
          </div>
        ))}
      </div>
    </Surface>
  );
}

function Certificate({ batch }: { batch: Batch }) {
  const certificate = batch.certificate;
  if (!certificate) return null;
  const simulation = isSimulation(batch);
  return (
    <Surface className={simulation ? "border-2 border-dashed border-destructive/60" : undefined}>
      <SectionTitle
        title={simulation ? "Simulation certificate" : "Certificate"}
        action={simulation ? <SimulationPill /> : undefined}
      />
      <div className="px-6 py-5">
        {simulation ? (
          <p className="mb-4 text-sm font-semibold text-destructive">Not a valid certificate.</p>
        ) : null}
        <dl className="grid gap-5 sm:grid-cols-2">
          <Field label="Number" value={certificate.reference} />
          <Field label="Seal" value={certificate.seal_number} />
          <Field
            label="Valid until"
            value={simulation ? "Never valid" : when(certificate.valid_until)}
          />
          <Field label="Rule version" value={certificate.rule_version} />
        </dl>
        <Link
          to="/quality/certificates/$id"
          params={{ id: certificate.id }}
          className="mt-4 inline-block text-sm font-medium text-link hover:underline"
        >
          Open the certificate
        </Link>
      </div>
    </Surface>
  );
}

function Evidence({ batch }: { batch: Batch }) {
  const [uploading, setUploading] = React.useState<EvidenceEntry | null>(null);
  const [reviewing, setReviewing] = React.useState<EvidenceEntry | null>(null);
  const evidence = batch.evidence;
  const at = BATCH_STAGES.findIndex((stage) => stage.code === batch.stage);
  // The package is put together after a PASS, so it isn't shown before one.
  if (!evidence || at < 7) return null;
  const canUpload = batch.my_actions.includes("upload_evidence");
  const canReview = batch.my_actions.includes("review_evidence");
  const open = async (itemId: string) => {
    try {
      await openBatchEvidence(batch.id, itemId);
    } catch (error) {
      toast.error(error instanceof ApiError ? error.message : "The file could not be opened.");
    }
  };
  return (
    <Surface>
      <SectionTitle
        title="Evidence package"
        hint={
          evidence.signed_off
            ? "Signed off"
            : `${evidence.items.filter((item) => item.ready).length} of ${evidence.items.length} ready`
        }
        action={isSimulation(batch) ? <SimulationPill /> : undefined}
      />
      {evidence.checklist_set ? (
        <div className="divide-y divide-border">
          {evidence.items.map((item) => (
            <div
              key={item.item_key}
              className="flex flex-wrap items-center justify-between gap-3 px-6 py-4"
            >
              <div className="min-w-0">
                <p className="text-sm font-medium text-navy">{item.item_key}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {item.ready ? "Verified by Q&C." : item.why}
                  {item.on_behalf_of ? ` Entered on behalf of ${item.on_behalf_of}.` : ""}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Pill tone={item.ready ? "success" : "warning"}>
                  {item.ready ? "Ready" : "Not ready"}
                </Pill>
                {item.evidence_item_id ? (
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => void open(item.evidence_item_id!)}
                  >
                    Open file
                  </Button>
                ) : null}
                {canReview && item.evidence_item_id && !evidence.signed_off ? (
                  <Button size="sm" variant="outline" onClick={() => setReviewing(item)}>
                    Check
                  </Button>
                ) : null}
                {canUpload && !evidence.signed_off ? (
                  <Button size="sm" variant="outline" onClick={() => setUploading(item)}>
                    {item.evidence_item_id ? "Replace" : "Upload"}
                  </Button>
                ) : null}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <EmptyState
          title="The evidence list isn't set yet"
          hint="Q&C enters the 12 items under Rule settings. Until then, no package can be signed off."
        />
      )}
      {uploading ? (
        <EvidenceUploadForm batch={batch} item={uploading} onClose={() => setUploading(null)} />
      ) : null}
      {reviewing ? (
        <EvidenceReviewForm batch={batch} item={reviewing} onClose={() => setReviewing(null)} />
      ) : null}
    </Surface>
  );
}

function Assay({ batch }: { batch: Batch }) {
  const request = batch.test_request;
  const reports = batch.assay_reports ?? [];
  if (!request && reports.length === 0) return null;
  return (
    <Surface>
      <SectionTitle
        title="Laboratory"
        hint={request ? `Test request ${request.reference}` : undefined}
        action={isSimulation(batch) ? <SimulationPill /> : undefined}
      />
      {request ? (
        <dl className="grid gap-5 px-6 py-5 sm:grid-cols-2">
          <Field label="Laboratory" value={request.laboratory} />
          <Field label="Requested" value={when(request.requested_at)} />
          <Field
            label="Limits"
            value={
              <ul className="space-y-0.5 font-normal">
                {request.limits.map((limit) => (
                  <li key={limit.analyte}>
                    {limit.analyte}: {limitText(limit)}
                  </li>
                ))}
              </ul>
            }
          />
          <Field label="Methods" value={request.methods.join(", ") || "Not stated"} />
        </dl>
      ) : null}
      {[...reports].reverse().map((report) => (
        <div
          key={report.id}
          className={cn("border-t border-border px-6 py-5", report.superseded && "opacity-60")}
        >
          <p className="flex flex-wrap items-center gap-2 text-sm font-semibold text-navy">
            Assay report {report.superseded ? <Pill>Replaced</Pill> : null}
          </p>
          <p className="mt-0.5 text-xs text-muted-foreground">
            {report.submitted_by} · {when(report.submitted_at)} · seal {report.seal_number}
          </p>
          <ul className="mt-3 space-y-1 text-sm">
            {report.results.map((row) => (
              <li key={row.analyte} className="flex justify-between gap-3">
                <span className="text-muted-foreground">
                  {row.analyte}
                  {row.method ? ` (${row.method})` : ""}
                </span>
                <span className="font-medium text-navy">
                  {row.value} ± {row.uncertainty} {row.unit}
                </span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </Surface>
  );
}

function Custody({ batch }: { batch: Batch }) {
  const custody = batch.custody;
  if (!custody?.seal_number) return null;
  const sealed = batch.sampling_record?.server_time;
  const hours = hoursBetween(sealed, custody.lab_receipt?.received_at);
  return (
    <Surface>
      <SectionTitle
        title="Chain of custody"
        hint={custody.holder ? `Held by ${custody.holder}` : undefined}
        action={isSimulation(batch) ? <SimulationPill /> : undefined}
      />
      <ol className="space-y-5 px-6 py-5">
        {custody.transfers.map((transfer) => (
          <li key={transfer.id} className="border-l-2 border-pale pl-5">
            <p className="text-sm font-semibold text-navy">
              Handover {transfer.sequence}: {transfer.from} to {transfer.to}
            </p>
            <p className="mt-0.5 text-xs text-muted-foreground">
              Given by {transfer.given_by}
              {transfer.server_time ? `, ${when(transfer.server_time)}` : ""}.{" "}
              {transfer.confirmed
                ? `Received by ${transfer.received_by}.`
                : "Waiting for the receiver to confirm."}
            </p>
            {!transfer.seal_intact || transfer.received_seal_intact === false ? (
              <Pill tone="danger" className="mt-2">
                Seal not intact
              </Pill>
            ) : null}
          </li>
        ))}
        <li className="border-l-2 border-pale pl-5">
          <p className="text-sm font-semibold text-navy">Laboratory receipt</p>
          <p className="mt-0.5 text-xs text-muted-foreground">
            {custody.lab_receipt
              ? `${custody.lab_receipt.received_by}, ${when(custody.lab_receipt.received_at)}. ${custody.lab_receipt.condition_note}`
              : "Not received yet."}
          </p>
          {hours !== null ? (
            <p className="mt-0.5 text-xs text-muted-foreground">
              {hours} hours from sealing to receipt.
            </p>
          ) : null}
        </li>
      </ol>
      <div className="px-6 pb-5">
        <p className="mb-2 text-xs font-medium tracking-wide text-muted-foreground uppercase">
          Seal readings
        </p>
        <SealTable
          readings={signOffSealReadings(batch).filter(
            (reading) => reading.seal || reading.where !== "Laboratory receipt",
          )}
        />
      </div>
    </Surface>
  );
}

function Sampling({ batch }: { batch: Batch }) {
  const record = batch.sampling_record;
  const inspections = batch.site_inspections ?? [];
  if (!record && inspections.length === 0 && batch.assignments.length === 0) return null;
  return (
    <Surface>
      <SectionTitle
        title="Field work"
        action={isSimulation(batch) ? <SimulationPill /> : undefined}
      />
      <div className="divide-y divide-border">
        {batch.assignments.map((row) => (
          <p key={row.id} className="px-6 py-3 text-sm text-muted-foreground">
            {row.kind === "sampling" ? "Field Sampler" : "Third-Party Inspector"}:{" "}
            <span className="font-medium text-navy">{row.organisation}</span>, {row.reference}
          </p>
        ))}
        {inspections.map((row) => (
          <div key={row.id} className="px-6 py-5">
            <p className="text-sm font-semibold text-navy">Site inspection</p>
            <p className="mt-0.5 text-xs text-muted-foreground">
              {row.inspector}, {when(row.server_time)}, {row.distance_from_site_m} m from the
              registered site
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              {row.site_matches_declaration
                ? "The site matches the declaration."
                : "The site does not match the declaration."}{" "}
              {row.findings}
            </p>
          </div>
        ))}
        {record ? (
          <dl className="grid gap-5 px-6 py-5 sm:grid-cols-2 lg:grid-cols-3">
            <Field label="Sample" value={record.sample_reference} />
            <Field label="Seal" value={record.seal_number} />
            <Field label="Weight" value={`${record.sample_mass_kg} kg`} />
            {record.sampler !== undefined ? <Field label="Sampler" value={record.sampler} /> : null}
            {record.server_time ? <Field label="Sealed" value={when(record.server_time)} /> : null}
            {record.distance_from_site_m !== undefined ? (
              <Field label="Distance from site" value={`${record.distance_from_site_m} m`} />
            ) : null}
          </dl>
        ) : null}
      </div>
    </Surface>
  );
}

function Declaration({ batch }: { batch: Batch }) {
  const row = batch.declaration;
  if (!row) return null;
  return (
    <Surface>
      <SectionTitle
        title="Declaration"
        hint={
          row.on_behalf
            ? row.declaration_approved
              ? "Entered by Beldium on behalf of the supplier, and approved"
              : "Entered by Beldium on behalf of the supplier. It waits for the second approver."
            : undefined
        }
        action={isSimulation(batch) ? <SimulationPill /> : undefined}
      />
      <dl className="grid gap-5 px-6 py-5 sm:grid-cols-2 lg:grid-cols-3">
        <Field label="Supplier/Miner" value={row.supplier_name} />
        <Field label="Mine site" value={row.mine_site} />
        {/* Left out by the server for roles that may not see the buyer. */}
        {row.buyer_name ? <Field label="Buyer" value={row.buyer_name} /> : null}
        <Field label="Quantity" value={`${row.declared_quantity_kg} kg`} />
        <Field label="Declared grade" value={row.declared_grade || "Not stated"} />
        <Field label="Declared" value={`${when(row.declared_at)} by ${row.declared_by}`} />
      </dl>
    </Surface>
  );
}

function History({ batch }: { batch: Batch }) {
  const labels = new Map<string, string>(BATCH_STAGES.map((row) => [row.code, row.label]));
  return (
    <Surface className="self-start">
      <SectionTitle title="Stage history" />
      <ol className="space-y-4 px-6 py-5">
        {[...batch.stage_history].reverse().map((row, index) => (
          <li key={`${row.to}-${row.at}-${index}`} className="border-l-2 border-pale pl-4">
            <p className="text-sm font-medium text-navy">{labels.get(row.to) ?? "Failed"}</p>
            <p className="text-xs text-muted-foreground">
              {row.by}, {when(row.at)}
            </p>
            <p className="text-xs text-muted-foreground">{row.reason}</p>
          </li>
        ))}
      </ol>
    </Surface>
  );
}
