import { SITES } from "@/lib/deployment/map";
import * as React from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Building2, ClipboardList, Warehouse } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Panel, StatCard, StatusPill } from "@/shared/sectors/warehousing/compliance-ui";
import {
  DECISIONS,
  VERIFICATION_METHODS,
  VERIFICATION_RESULTS,
  canReview,
  currentEvidence,
  decisionFor,
  facilityName,
  formatTime,
  labelFor,
  latestVerification,
  type Decision,
  type PracticeDb,
} from "@/shared/sectors/warehousing/practice/data";
import {
  raiseRequest,
  recordDecision,
  recordVerification,
  resetPractice,
} from "@/shared/sectors/warehousing/practice/store";
import { NeedsOnboarding, ReviewerBar } from "./reviewer";
import { useReviewer } from "./use-reviewer";
import { attempt } from "@/shared/sectors/warehousing/practice/attempt";
import {
  DecisionHistory,
  Detail,
  PracticeBanner,
  RequestList,
} from "@/shared/sectors/warehousing/practice/ui";

export type QueueSurface = "applications" | "operators" | "facilities" | "requests";

const SURFACE_NOTES: Record<QueueSurface, string> = {
  applications:
    "Applications submitted by warehouse operators. Open one to examine its evidence, record the verification basis, request information and record scoped decisions.",
  operators:
    "Organization verification: the corporate registration, operating authorizations, insurance and custody evidence of each operator.",
  facilities:
    "Facility verification: each facility is decided on its own, so one decision never changes another.",
  requests: "Information requests raised by reviewers and the operators' responses.",
};

const PRACTICE_NOTE = `These records are held in this browser on the compliance site until the warehousing API stores them. Operators register on ${SITES.warehouse.host}, so their practice applications do not reach this queue yet; the sample operator, Sahel Minerals Storage Ltd, is here to review.`;

/** The review queue, seen through one surface of the verification engine. */
export function VerificationQueue({ surface }: { surface: QueueSurface }) {
  const ctx = useReviewer();
  if (!ctx) return <p className="text-sm text-muted-foreground">Loading…</p>;
  const { db } = ctx;
  const submitted = db.applications.filter((a) => a.status !== "Draft");

  return (
    <div className="space-y-6">
      <PracticeBanner>{PRACTICE_NOTE}</PracticeBanner>
      <ReviewerBar {...ctx} />
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard
          label="Submitted organizations"
          value={submitted.length}
          icon={<Building2 className="size-5" />}
        />
        <StatCard
          label="Facilities for review"
          value={submitted.reduce((n, a) => n + a.facilities.length, 0)}
          icon={<Warehouse className="size-5" />}
        />
        <StatCard
          label="Outstanding requests"
          value={db.requests.filter((r) => !r.response).length}
          icon={<ClipboardList className="size-5" />}
          tone={db.requests.some((r) => !r.response) ? "warning" : "default"}
        />
      </div>
      <p className="text-sm text-muted-foreground">{SURFACE_NOTES[surface]}</p>

      {submitted.map((app) => {
        const org = decisionFor(db.decisions, app.id, "");
        return (
          <Panel
            key={app.id}
            title={app.values["company"] ?? app.id}
            description={`${app.id} · ${app.facilities.length} facilities · submitted ${formatTime(app.submittedAt)}`}
            actions={
              <div className="flex items-center gap-2">
                <StatusPill tone="info">{app.status}</StatusPill>
                <Button asChild size="sm">
                  <Link to="/warehousing/partner/verification/$id" params={{ id: app.id }}>
                    Review application
                    <ArrowRight />
                  </Link>
                </Button>
              </div>
            }
          >
            <div className="space-y-3 text-sm">
              <p>
                Organization: <span className="font-medium">{org?.decision ?? "Not verified"}</span>
                {surface === "operators" ? (
                  <span className="text-muted-foreground">
                    {" "}
                    · {app.values["organizationType"]} · CAC {app.values["cac"]} ·{" "}
                    {app.values["state"]}
                  </span>
                ) : null}
              </p>
              {surface === "facilities"
                ? app.facilities.map((f) => (
                    <p key={f.id}>
                      {f.values["name"]} · {f.id} · {f.values["type"]} ·{" "}
                      <span className="font-medium">
                        {decisionFor(db.decisions, app.id, f.id)?.decision ??
                          "Not independently verified"}
                      </span>
                    </p>
                  ))
                : null}
              {surface === "requests" ? <RequestList db={db} app={app} reviewer /> : null}
            </div>
          </Panel>
        );
      })}
      {!submitted.length ? (
        <p className="py-6 text-sm text-muted-foreground">No operator submissions yet.</p>
      ) : null}

      <div className="flex flex-wrap gap-2">
        <Button asChild variant="outline">
          <Link to="/warehousing/partner/applications">Accreditation applications on the API</Link>
        </Button>
        <Button
          variant="ghost"
          onClick={() => attempt(resetPractice, "Practice records reset to the sample set")}
        >
          Reset practice records
        </Button>
      </div>
    </div>
  );
}

/**
 * One application in the verification engine: the applicant's submission,
 * scope (organization or one facility), evidence examination with source,
 * method and findings, information requests, and the scoped decision.
 */
export function ReviewWorkspace({ id }: { id: string }) {
  const ctx = useReviewer();
  const [facilityId, setFacilityId] = React.useState("");
  const [evidenceId, setEvidenceId] = React.useState("");
  const [source, setSource] = React.useState("");
  const [method, setMethod] = React.useState(VERIFICATION_METHODS[0] ?? "");
  const [findings, setFindings] = React.useState("");
  const [result, setResult] = React.useState(VERIFICATION_RESULTS[0] ?? "");
  const [nextReview, setNextReview] = React.useState("");
  const [question, setQuestion] = React.useState("");
  const [decision, setDecision] = React.useState<Decision>("Verified");
  const [decisionFindings, setDecisionFindings] = React.useState("");
  const [conditions, setConditions] = React.useState("");
  const [restriction, setRestriction] = React.useState("");

  if (!ctx) return <p className="text-sm text-muted-foreground">Loading…</p>;
  const { db, reviewer } = ctx;
  const app = db.applications.find((a) => a.id === id && a.status !== "Draft");
  if (!app) {
    return (
      <Panel title="Application unavailable">
        <p className="text-sm text-muted-foreground">
          Application not found in this browser's practice records.
        </p>
      </Panel>
    );
  }

  const evidence = currentEvidence(app).filter((e) => e.facilityId === facilityId);
  const selected = evidence.find((e) => e.id === evidenceId);
  const scope = facilityId ? `Facility ${facilityId}` : "Organization only";
  const locked = !reviewer?.onboarded;

  return (
    <div className="space-y-6">
      <PracticeBanner>{PRACTICE_NOTE}</PracticeBanner>
      <ReviewerBar {...ctx} />
      <p className="rounded-xl bg-brand-soft/60 p-4 text-sm text-brand">
        Independent verification · Manual source checks only. Applicant declarations are not
        verification.
      </p>

      <Panel title="Applicant submission" description={`${app.id} · ${app.status}`}>
        <dl className="grid gap-4 sm:grid-cols-3">
          {Object.entries(app.values)
            .filter(([k]) => !["accuracy", "authority", "notApproval", "authorization"].includes(k))
            .map(([k, v]) => (
              <Detail key={k} label={labelFor(k)} value={v} />
            ))}
        </dl>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {app.facilities.map((f) => (
            <article key={f.id} className="rounded-xl border border-border p-4">
              <h3 className="font-semibold text-primary">{f.values["name"]}</h3>
              <p className="mt-1 text-xs text-muted-foreground">{f.id}</p>
              <dl className="mt-3 grid gap-2 sm:grid-cols-2">
                {Object.entries(f.values)
                  .filter(([k]) => k !== "name")
                  .map(([k, v]) => (
                    <Detail key={k} label={labelFor(k)} value={v} />
                  ))}
              </dl>
            </article>
          ))}
        </div>
      </Panel>

      {locked ? (
        <NeedsOnboarding reviewer={reviewer} />
      ) : (
        <>
          <Panel
            title="Independent review scope"
            description="Other facilities and the organization are not changed by this scope."
          >
            <Label htmlFor="review-scope">Organization or facility</Label>
            <Select
              value={facilityId || "organization"}
              onValueChange={(v) => {
                setFacilityId(v === "organization" ? "" : v);
                setEvidenceId("");
              }}
            >
              <SelectTrigger id="review-scope" className="mt-2 max-w-md">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="organization">Organization only</SelectItem>
                {app.facilities.map((f) => (
                  <SelectItem key={f.id} value={f.id}>
                    {f.values["name"]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <p className="mt-3 text-sm text-muted-foreground">
              Current decision:{" "}
              {decisionFor(db.decisions, app.id, facilityId)?.decision ??
                "Pending independent verification"}
            </p>
          </Panel>

          <Panel
            title="Evidence examination and source verification"
            description="Record the source, method and findings for every current requirement before deciding."
          >
            <div className="space-y-3">
              {evidence.map((e) => {
                const record = latestVerification(db.verifications, app.id, e.id);
                const inScope = canReview(reviewer, e.category);
                return (
                  <article key={e.id} className="rounded-xl border border-border p-4">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <p className="font-medium text-primary">{e.category}</p>
                      <StatusPill tone={record?.result === "Verified" ? "success" : "warning"}>
                        {record?.result ?? "Applicant declaration — unverified"}
                      </StatusPill>
                    </div>
                    <p className="mt-2 text-sm">
                      {e.type} · {e.reference || "No reference"} · Version {e.version}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Authority: {e.authority || "Not declared"} · Issued:{" "}
                      {e.issued || "Not declared"} · Expires: {e.expires || "Not applicable"}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Applicability: {e.applicability} · Readiness: {e.completion} · File:{" "}
                      {e.filename || "None"}
                    </p>
                    <Button
                      variant={evidenceId === e.id ? "secondary" : "outline"}
                      size="sm"
                      className="mt-3"
                      disabled={!inScope}
                      onClick={() => setEvidenceId(e.id)}
                    >
                      {inScope
                        ? evidenceId === e.id
                          ? "Selected for review"
                          : "Mark for review"
                        : "Outside your scope"}
                    </Button>
                  </article>
                );
              })}
            </div>

            <form
              className="mt-6 space-y-4 border-t border-border pt-5"
              onSubmit={(e) => {
                e.preventDefault();
                if (!selected) {
                  toast.error("Select current evidence first");
                  return;
                }
                const ok = attempt(
                  () =>
                    recordVerification({
                      applicationId: app.id,
                      facilityId,
                      evidenceId: selected.id,
                      source,
                      method,
                      findings,
                      result,
                      nextReview,
                    }),
                  "Verification basis recorded with source, method, officer and findings",
                );
                if (ok) {
                  setSource("");
                  setFindings("");
                }
              }}
            >
              <div className="space-y-2">
                <Label htmlFor="evidence-selection">Evidence requirement</Label>
                <Select value={evidenceId} onValueChange={setEvidenceId}>
                  <SelectTrigger id="evidence-selection">
                    <SelectValue placeholder="Select evidence" />
                  </SelectTrigger>
                  <SelectContent>
                    {evidence
                      .filter((e) => canReview(reviewer, e.category))
                      .map((e) => (
                        <SelectItem key={e.id} value={e.id}>
                          {e.category} · {e.reference || "No reference"}
                        </SelectItem>
                      ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="source">Verification source</Label>
                  <Input
                    id="source"
                    required
                    value={source}
                    onChange={(e) => setSource(e.target.value)}
                    placeholder="Registry, issuing authority or site record checked"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="method">Verification method</Label>
                  <Select value={method} onValueChange={setMethod}>
                    <SelectTrigger id="method">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {VERIFICATION_METHODS.map((m) => (
                        <SelectItem key={m} value={m}>
                          {m}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="verification-findings">Verification findings and basis</Label>
                <Textarea
                  id="verification-findings"
                  required
                  minLength={12}
                  value={findings}
                  onChange={(e) => setFindings(e.target.value)}
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="verification-result">Examination result</Label>
                  <Select value={result} onValueChange={setResult}>
                    <SelectTrigger id="verification-result">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {VERIFICATION_RESULTS.map((r) => (
                        <SelectItem key={r} value={r}>
                          {r}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="next-review">Next review date (optional)</Label>
                  <Input
                    id="next-review"
                    type="date"
                    value={nextReview}
                    onChange={(e) => setNextReview(e.target.value)}
                  />
                </div>
              </div>
              <Button type="submit">Record verification basis</Button>
            </form>
          </Panel>

          <Panel
            title="Request additional evidence"
            description="The request goes to the operator for the selected requirement; their response arrives as a new evidence version."
          >
            <Label htmlFor="information-question">
              Information request for selected requirement
            </Label>
            <Textarea
              id="information-question"
              className="mt-2"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
            />
            <Button
              className="mt-3"
              variant="outline"
              onClick={() => {
                const ok = attempt(() => {
                  if (!selected) throw new Error("Select an evidence requirement first");
                  raiseRequest(app.id, facilityId, selected.category, question);
                }, "Information request added to the operator workspace");
                if (ok) setQuestion("");
              }}
            >
              Request information
            </Button>
            <div className="mt-5">
              <RequestList db={db} app={app} reviewer />
            </div>
          </Panel>

          <Panel title={`Record authorized decision · ${scope}`}>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="decision">Decision</Label>
                <Select value={decision} onValueChange={(v) => setDecision(v as Decision)}>
                  <SelectTrigger id="decision" className="max-w-md">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {DECISIONS.map((d) => (
                      <SelectItem key={d} value={d}>
                        {d}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="decision-findings">Supporting findings</Label>
                <Textarea
                  id="decision-findings"
                  value={decisionFindings}
                  onChange={(e) => setDecisionFindings(e.target.value)}
                />
              </div>
              {decision === "Conditionally Eligible" ? (
                <div className="space-y-2">
                  <Label htmlFor="conditions">Applicable conditions / corrective actions</Label>
                  <Textarea
                    id="conditions"
                    value={conditions}
                    onChange={(e) => setConditions(e.target.value)}
                  />
                </div>
              ) : null}
              {decision === "Restricted" ? (
                <div className="space-y-2">
                  <Label htmlFor="restriction">Restriction scope and reason</Label>
                  <Textarea
                    id="restriction"
                    value={restriction}
                    onChange={(e) => setRestriction(e.target.value)}
                  />
                </div>
              ) : null}
              <Button
                onClick={() => {
                  let recommendation = false;
                  const ok = attempt(
                    () => {
                      recommendation = recordDecision({
                        applicationId: app.id,
                        facilityId,
                        decision,
                        findings: decisionFindings,
                        conditions: decision === "Conditionally Eligible" ? conditions : "",
                        restriction: decision === "Restricted" ? restriction : "",
                        nextReview,
                      });
                    },
                    reviewer?.seniorRequired
                      ? "Recommendation recorded for senior review"
                      : "Independent decision recorded",
                  );
                  if (ok && !recommendation) setDecisionFindings("");
                }}
              >
                {reviewer?.seniorRequired ? "Submit senior recommendation" : "Record decision"}
              </Button>
            </div>
          </Panel>
        </>
      )}

      <Panel title="Decision and correction history">
        <DecisionHistory db={db} app={app} />
        <h3 className="mb-2 mt-6 font-semibold text-primary">All evidence versions</h3>
        <div className="divide-y divide-border">
          {app.evidence.map((e) => (
            <p key={e.id} className="py-2 text-sm">
              {e.category} · {facilityName(app, e.facilityId)} · {e.reference || "No reference"} ·
              Version {e.version} · {formatTime(e.timestamp)}
            </p>
          ))}
        </div>
        <h3 className="mb-2 mt-6 font-semibold text-primary">Verification records</h3>
        <div className="divide-y divide-border">
          {db.verifications
            .filter((v) => v.applicationId === app.id)
            .map((v) => (
              <article key={v.id} className="py-3 text-sm">
                <p className="font-medium">
                  {v.id} · {v.requirement} · {v.result}
                </p>
                <p>{v.findings}</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Source: {v.source} · Method: {v.method} · {v.officer} · {formatTime(v.timestamp)}{" "}
                  · {v.scope}
                </p>
              </article>
            ))}
        </div>
      </Panel>
    </div>
  );
}

/** The practice verification audit trail, newest first. */
export function PracticeAuditPanel() {
  const ctx = useReviewer();
  if (!ctx) return null;
  const events = ctx.db.audit.slice().reverse();
  return (
    <Panel
      title="Verification engine audit (practice)"
      description="Applications, reviews, information requests and decisions recorded in this browser."
    >
      <div className="space-y-4">
        <PracticeBanner />
        {events.map((e) => (
          <article key={e.id} className="border-l-2 border-brand/40 pl-4">
            <p className="font-medium text-primary">{e.action}</p>
            <p className="mt-1 text-xs text-muted-foreground">
              {e.actor} · {formatTime(e.timestamp)} · {e.entity} · {e.id}
            </p>
          </article>
        ))}
      </div>
    </Panel>
  );
}

/** Read-only summary of organization and facility verification for oversight. */
export function OversightSummary({ db }: { db: PracticeDb }) {
  const submitted = db.applications.filter((a) => a.status !== "Draft");
  return (
    <Panel
      title="New organization and facility verification (practice)"
      description="Read-only. Verification is not a government licence, approval or certification."
    >
      <div className="space-y-4">
        <PracticeBanner />
        {submitted.map((app) => (
          <article key={app.id} className="border-b border-border pb-4 last:border-0">
            <p className="font-semibold text-primary">
              {app.values["company"]} · {app.id}
            </p>
            <p className="mt-2 text-sm">
              Organization:{" "}
              {decisionFor(db.decisions, app.id, "")?.decision ?? "Pending verification"}
            </p>
            {app.facilities.map((f) => (
              <p key={f.id} className="mt-1 text-sm">
                {f.values["name"]}:{" "}
                {decisionFor(db.decisions, app.id, f.id)?.decision ?? "Pending independent review"}
              </p>
            ))}
            <p className="mt-2 text-xs text-muted-foreground">
              {db.verifications.filter((v) => v.applicationId === app.id).length} source review
              records ·{" "}
              {db.requests.filter((r) => r.applicationId === app.id && !r.response).length}{" "}
              outstanding requests
            </p>
          </article>
        ))}
        {!submitted.length ? (
          <p className="text-sm text-muted-foreground">No submissions in the practice records.</p>
        ) : null}
      </div>
    </Panel>
  );
}
