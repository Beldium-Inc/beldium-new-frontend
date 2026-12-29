import * as React from "react";
import { Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { PageHeader, Panel, StatCard } from "@/shared/sectors/processing/bpc";
import {
  allMethods,
  evidenceReadiness,
  fmt,
  now,
  statusFor,
  type InformationRequest,
} from "@/shared/sectors/processing/practice/data";
import {
  usePracticeOperator,
  type PracticeOperator,
} from "@/verticals/processing/practice/operator";
import {
  audit,
  loadSampleIntoSelf,
  mutate,
  SELF_ID,
} from "@/shared/sectors/processing/practice/store";
import {
  DataTable,
  Loading,
  NamedRef,
  Notice,
  PracticeBanner,
  StatusPill,
} from "@/shared/sectors/processing/practice/ui";

/**
 * The processing operator workspace overview: organisation, facilities,
 * equipment, operations and compliance, from the practice operator
 * application. Sits under the live compliance application on the dashboard.
 */
export function PracticeOverview() {
  const ctx = usePracticeOperator();
  if (!ctx) return <Loading />;
  return (
    <section className="space-y-5">
      <PageHeader
        eyebrow="Processing operator workspace"
        title={ctx.app?.organization["company"] || ctx.account.company || "Your organisation"}
        description={
          ctx.app && ctx.app.status !== "Draft"
            ? `Operator application ${ctx.app.reference} · submitted ${fmt(ctx.app.submittedAt)}`
            : "Organisation, facilities, equipment, operations and compliance"
        }
        actions={ctx.app ? <StatusPill status={ctx.app.status} /> : null}
      />
      <PracticeBanner />
      {!ctx.app || ctx.app.status === "Draft" ? (
        <NotSubmitted ctx={ctx} />
      ) : (
        <Submitted ctx={ctx} />
      )}
    </section>
  );
}

function NotSubmitted({ ctx }: { ctx: PracticeOperator }) {
  return (
    <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
      <Panel className="p-5">
        <h2 className="font-display text-lg font-semibold">
          Complete your processing organization onboarding
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          You are signed in, but your organization has not been submitted for independent review.{" "}
          {ctx.app ? `You are on step ${ctx.app.step + 1} of 8.` : ""}
        </p>
        <Button asChild className="mt-5">
          <Link to="/processing/processor/registration">
            {ctx.app ? "Resume onboarding" : "Start onboarding"}
          </Link>
        </Button>
      </Panel>
      <Panel className="p-5">
        <h2 className="font-semibold">Try the workspace with sample records</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Load Ilesa Mineral Processing Ltd as your practice organisation. Plant A comes with a
          sample conditionally eligible decision, so intake, batches and dispatch can be tried. This
          replaces your practice draft in this browser.
        </p>
        <Button variant="outline" className="mt-5" onClick={() => loadSampleIntoSelf(ctx.actor)}>
          Load sample organisation
        </Button>
      </Panel>
    </div>
  );
}

function Submitted({ ctx }: { ctx: PracticeOperator }) {
  const { db, app } = ctx;
  if (!app) return null;
  const requests = db.requests.filter((r) => r.accountId === SELF_ID);
  const open = requests.filter((r) => r.status === "Open");
  const ready = evidenceReadiness(app);
  const findings = db.verifications.filter(
    (v) => v.accountId === SELF_ID && v.outcome !== "Consistent with source",
  );
  const intake = db.intake[SELF_ID] ?? [];
  const batches = db.batches[SELF_ID] ?? [];
  const outputs = db.outputs[SELF_ID] ?? [];
  const finalDecisions = app.decisions.filter((d) => d.final);

  return (
    <div className="space-y-6">
      {open.length ? (
        <Notice>
          You have {open.length} open information request{open.length > 1 ? "s" : ""} from the
          compliance reviewer. Respond below. Your response creates a new evidence version; reviewer
          findings cannot be edited.
        </Notice>
      ) : null}

      <div>
        <h3 className="mb-3 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
          Organization
        </h3>
        <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
          <StatCard
            label="Application reference"
            value={<span className="font-mono text-base">{app.reference}</span>}
          />
          <StatCard label="Onboarding" value="8 / 8" hint="Submitted" />
          <StatCard
            label="Organization verification"
            value={<StatusPill status={statusFor(app, "Organization", app.orgRef)} />}
            hint="Set only by Beldium reviewers"
          />
          <StatCard
            label="Evidence readiness (applicant)"
            value={`${ready.pct}%`}
            hint={`${ready.done} of ${ready.total} items`}
          />
        </div>
      </div>

      <div>
        <h3 className="mb-3 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
          Facilities
        </h3>
        <DataTable
          head={["Plant", "Methods", "Declared capacity", "Plant compliance status"]}
          rows={app.facilities.map((f) => [
            <NamedRef key="n" name={f.name} reference={f.ref} />,
            f.methods.join(", "),
            `${f.capacity} ${f.unit}`,
            <StatusPill key="s" status={statusFor(app, "Facility", f.ref)} />,
          ])}
        />
        <div className="mt-3 flex flex-wrap gap-2">
          {allMethods(app).map((m) => (
            <span key={m} className="rounded-full border border-border bg-card px-3 py-1 text-xs">
              {m}: <strong>{statusFor(app, "Activity", m)}</strong>
            </span>
          ))}
        </div>
        <p className="mt-2 text-[11px] text-muted-foreground">
          Organization, facility and activity statuses are independent. Eligibility for one process
          does not extend to others.
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Panel className="p-5">
          <h3 className="font-semibold">Equipment</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            {app.equipment.length} registered ·{" "}
            {app.equipment.filter((e) => e.available !== "Available").length} unavailable ·{" "}
            {app.equipment.filter((e) => !e.inspected).length} without inspection declaration
          </p>
          <Button asChild variant="link" className="mt-2 px-0">
            <Link to="/processing/processor/equipment">View equipment register</Link>
          </Button>
        </Panel>
        <Panel className="p-5">
          <h3 className="font-semibold">Operations</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            {intake.length} intake records · {batches.filter((b) => !b.end).length} active /{" "}
            {batches.filter((b) => b.end).length} completed batches · {outputs.length} output lots ·{" "}
            {
              batches.filter((b) => Math.abs(b.input - b.outputs - b.residues - b.losses) > 0.001)
                .length
            }{" "}
            reconciliation exceptions
          </p>
          <Button asChild variant="link" className="mt-2 px-0">
            <Link to="/processing/processor/production">Open production</Link>
          </Button>
        </Panel>
      </div>

      <div>
        <h3 className="mb-3 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
          Compliance
        </h3>
        <div className="space-y-3">
          {requests.length === 0 ? (
            <Panel className="p-5">
              <p className="text-sm text-muted-foreground">
                No information requests yet. Your application is in the independent review queue.
              </p>
            </Panel>
          ) : null}
          {requests.map((r) => (
            <RequestCard key={r.id} request={r} actor={ctx.actor} />
          ))}
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Panel className="p-5">
          <h3 className="font-semibold">Verification findings visible to you</h3>
          <ul className="mt-3 space-y-2 text-sm">
            {findings.length ? (
              findings.map((v) => (
                <li key={v.id} className="rounded-xl border border-border p-3">
                  <div className="flex justify-between gap-2">
                    <strong>{v.requirement}</strong>
                    <StatusPill status={v.outcome} />
                  </div>
                  <p className="mt-1 text-muted-foreground">{v.findings}</p>
                  <p className="mt-1 text-[11px] text-muted-foreground">
                    {v.officer} · {fmt(v.at)}
                  </p>
                </li>
              ))
            ) : (
              <li className="text-muted-foreground">No findings recorded.</li>
            )}
          </ul>
        </Panel>
        <Panel className="p-5">
          <h3 className="font-semibold">Decisions &amp; reverification</h3>
          <ul className="mt-3 space-y-2 text-sm">
            {finalDecisions.length ? (
              finalDecisions.map((d) => (
                <li key={d.id} className="rounded-xl border border-border p-3">
                  <div className="flex justify-between gap-2">
                    <span>
                      {d.scope}: <strong>{d.subject}</strong>
                    </span>
                    <StatusPill status={d.decision} />
                  </div>
                  {d.conditions ? (
                    <p className="mt-1 text-muted-foreground">
                      Conditions / corrective actions: {d.conditions}
                    </p>
                  ) : null}
                  <p className="mt-1 text-[11px] text-muted-foreground">
                    Next review: {d.nextReview || "—"} · {d.officer}
                  </p>
                </li>
              ))
            ) : (
              <li className="text-muted-foreground">No final decisions yet.</li>
            )}
          </ul>
          <p className="mt-3 text-[11px] text-muted-foreground">
            Beldium decisions are independent verification records, not government licensing.
          </p>
        </Panel>
      </div>
    </div>
  );
}

function RequestCard({ request: r, actor }: { request: InformationRequest; actor: string }) {
  const [text, setText] = React.useState("");
  const [file, setFile] = React.useState("");

  function respond(e: React.FormEvent) {
    e.preventDefault();
    if (!text.trim()) return;
    mutate((db) => {
      const app = db.applications[SELF_ID];
      if (!app) return;
      const ev = app.evidence[r.requirementId];
      let version = 1;
      if (ev) {
        ev.history.push({ version: ev.version, filename: ev.filename, at: now() });
        ev.version += 1;
        version = ev.version;
        if (file.trim()) ev.filename = file.trim();
        ev.complete = true;
      }
      const q = db.requests.find((x) => x.id === r.id);
      if (q) {
        q.status = "Responded";
        q.response = text.trim();
        q.respondedAt = now();
        q.newVersion = version;
      }
      if (!db.requests.some((x) => x.accountId === SELF_ID && x.status === "Open"))
        app.status = "Resubmitted";
      audit(
        db,
        actor,
        "Processing Operator",
        "Information request answered",
        r.id,
        `New evidence version v${version} for ${r.requirement}.`,
      );
    });
  }

  return (
    <Panel className="p-5">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <p className="text-xs text-muted-foreground">
            {r.id} · {fmt(r.at)} · {r.officer}
          </p>
          <h4 className="font-semibold">{r.requirement}</h4>
        </div>
        <StatusPill status={r.status} />
      </div>
      <p className="mt-2 rounded-xl bg-muted p-3 text-sm">{r.message}</p>
      {r.response ? (
        <p className="mt-2 text-sm">
          <strong>Your response:</strong> {r.response}{" "}
          <span className="text-[11px] text-muted-foreground">
            (evidence v{r.newVersion} · {fmt(r.respondedAt ?? "")})
          </span>
        </p>
      ) : null}
      {r.status === "Open" ? (
        <form className="mt-3 space-y-2" onSubmit={respond}>
          <Textarea
            rows={2}
            placeholder="Explain the correction or clarification"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <Input
            placeholder="Replacement file name (optional)"
            value={file}
            onChange={(e) => setFile(e.target.value)}
          />
          <Button type="submit" disabled={!text.trim()}>
            Submit response
          </Button>
        </form>
      ) : null}
    </Panel>
  );
}
