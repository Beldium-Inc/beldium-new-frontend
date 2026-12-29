import { SITES } from "@/lib/deployment/map";
import * as React from "react";
import { ClipboardCheck, FileText, ShieldCheck } from "lucide-react";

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
import { Panel, StatCard, StatusPill } from "@/shared/sectors/warehousing/compliance-ui";
import {
  PERSONNEL_ROLES,
  currentEvidence,
  decisionFor,
  facilityName,
  formatTime,
  type Application,
  type PracticeDb,
} from "@/shared/sectors/warehousing/practice/data";
import {
  addPersonnel,
  requestReassessment,
  SELF,
} from "@/shared/sectors/warehousing/practice/store";
import { attempt } from "@/shared/sectors/warehousing/practice/attempt";
import {
  DecisionHistory,
  PracticeBanner,
  RequestList,
} from "@/shared/sectors/warehousing/practice/ui";

/**
 * The operator's view of a submitted application: status, evidence readiness,
 * the organization and per-facility decisions, information requests to answer,
 * the findings reviewers chose to share, the decision history and the current
 * evidence references.
 */
export function OperatorApplicationStatus({
  db,
  app,
  actor,
}: {
  db: PracticeDb;
  app: Application;
  actor: string;
}) {
  const latest = currentEvidence(app);
  const readiness = latest.length
    ? Math.round((latest.filter((e) => e.completion !== "Pending").length / latest.length) * 100)
    : 0;
  const orgDecision = decisionFor(db.decisions, app.id, "");
  const findings = db.verifications.filter((v) => v.applicationId === app.id);

  return (
    <div className="space-y-6">
      <PracticeBanner>
        This application is held in this browser on {SITES.warehouse.host} until the warehousing API
        stores it. Compliance decisions remain independent; no government licence or approval is
        issued.
      </PracticeBanner>

      <div className="grid gap-4 md:grid-cols-3">
        <StatCard
          label="Application status"
          value={<span className="text-lg">{app.status}</span>}
          hint={`${app.id} · submitted ${formatTime(app.submittedAt)}`}
          icon={<FileText className="size-5" />}
        />
        <StatCard
          label="Applicant evidence readiness"
          value={`${readiness}%`}
          hint="Not verified compliance"
          icon={<ClipboardCheck className="size-5" />}
          tone="info"
        />
        <StatCard
          label="Organization verification"
          value={<span className="text-lg">{orgDecision?.decision ?? "Pending review"}</span>}
          hint={`Organization reference ${app.orgRef}`}
          icon={<ShieldCheck className="size-5" />}
          tone={orgDecision?.decision === "Verified" ? "success" : "default"}
        />
      </div>

      <Panel
        title="Facility review statuses"
        description="Each facility is verified on its own; one decision never changes another."
      >
        <div className="grid gap-4 md:grid-cols-2">
          {app.facilities.map((f) => {
            const d = decisionFor(db.decisions, app.id, f.id);
            const eligible = orgDecision?.decision === "Verified" && d?.decision === "Verified";
            return (
              <article key={f.id} className="rounded-xl border border-border p-4">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <h3 className="font-semibold text-primary">{f.values["name"]}</h3>
                  <StatusPill tone={d?.decision === "Verified" ? "success" : "warning"}>
                    {d?.decision ?? "Pending facility verification"}
                  </StatusPill>
                </div>
                <p className="mt-2 text-xs text-muted-foreground">
                  {f.id} · {f.values["capacity"]} {f.values["unit"]}
                </p>
                <p className="mt-2 text-xs text-muted-foreground">
                  Next review: {d?.nextReview || "Not scheduled"}
                </p>
                <p className="mt-2 text-xs text-muted-foreground">
                  Operations:{" "}
                  {eligible
                    ? "Eligible within verified scope"
                    : "Restricted pending applicable verification"}
                </p>
              </article>
            );
          })}
        </div>
      </Panel>

      <Panel
        title="Information requests and corrective actions"
        description="Answer each request with a response and a revised evidence reference. Earlier versions and findings are kept."
      >
        <RequestList db={db} app={app} actor={actor} />
      </Panel>

      <Panel title="Verification findings">
        {findings.length ? (
          <div className="divide-y divide-border">
            {findings.map((v) => (
              <div key={v.id} className="py-3">
                <p className="font-medium">
                  {v.requirement} · {v.result}
                </p>
                <p className="mt-1 text-sm">{v.findings}</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {v.officer} · {formatTime(v.timestamp)} · {facilityName(app, v.facilityId)} · Next
                  review {v.nextReview || "Not scheduled"}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">No findings recorded yet.</p>
        )}
      </Panel>

      <Panel title="Decision history">
        <DecisionHistory db={db} app={app} />
      </Panel>

      <Panel title="Current evidence references">
        <div className="divide-y divide-border">
          {latest.map((e) => (
            <div
              key={e.id}
              className="flex flex-wrap items-center justify-between gap-2 py-2.5 text-sm"
            >
              <p>
                {e.category} · {facilityName(app, e.facilityId)} · {e.reference || "No reference"} ·
                v{e.version}
              </p>
              <StatusPill tone={e.completion === "Pending" ? "danger" : "info"}>
                {e.completion === "Pending" ? "Missing requirement" : "Applicant declared ready"}
              </StatusPill>
            </div>
          ))}
        </div>
      </Panel>

      <Button
        variant="outline"
        onClick={() =>
          attempt(
            () => requestReassessment(app.id, actor),
            "Reassessment requested; earlier decisions retained",
          )
        }
      >
        Request reassessment
      </Button>
    </div>
  );
}

/**
 * Warehouse personnel: operational assignments to the operator's own
 * facilities. They grant no independent compliance authority.
 */
export function PersonnelWorkspace({
  db,
  app,
  actor,
}: {
  db: PracticeDb;
  app: Application | undefined;
  actor: string;
}) {
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [role, setRole] = React.useState(PERSONNEL_ROLES[1] ?? "");
  const [facilityId, setFacilityId] = React.useState("");
  const people = db.personnel.filter((p) => p.owner === SELF);
  const facilities = app?.facilities ?? [];

  return (
    <div className="space-y-6">
      <PracticeBanner>
        Personnel assignments are held in this browser until the warehousing API stores them. No
        invitation is sent. To give someone a Beldium sign in, use Team.
      </PracticeBanner>

      <Panel
        title="Assign warehouse personnel"
        description="Operational assignments do not grant independent compliance authority."
      >
        {facilities.length ? (
          <form
            className="grid max-w-2xl gap-4 sm:grid-cols-2"
            onSubmit={(e) => {
              e.preventDefault();
              const ok = attempt(
                () => addPersonnel({ name, email, role, facilityId }, actor),
                "Personnel assigned",
              );
              if (ok) {
                setName("");
                setEmail("");
              }
            }}
          >
            <div className="space-y-2">
              <Label htmlFor="person-name">Full name</Label>
              <Input
                id="person-name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="person-email">Work email</Label>
              <Input
                id="person-email"
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="person-role">Operational role</Label>
              <Select value={role} onValueChange={setRole}>
                <SelectTrigger id="person-role">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {PERSONNEL_ROLES.map((r) => (
                    <SelectItem key={r} value={r}>
                      {r}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="person-facility">Assigned facility</Label>
              <Select value={facilityId} onValueChange={setFacilityId}>
                <SelectTrigger id="person-facility">
                  <SelectValue placeholder="Choose your facility" />
                </SelectTrigger>
                <SelectContent>
                  {facilities.map((f) => (
                    <SelectItem key={f.id} value={f.id}>
                      {f.values["name"]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="sm:col-span-2">
              <Button type="submit">Assign personnel</Button>
            </div>
          </form>
        ) : (
          <p className="text-sm text-muted-foreground">
            Add your facilities in the compliance application first; personnel are assigned to a
            facility.
          </p>
        )}
      </Panel>

      <Panel title="Assigned personnel">
        {people.length ? (
          <div className="divide-y divide-border">
            {people.map((p) => (
              <p key={p.id} className="py-3 text-sm">
                <span className="font-medium text-primary">{p.name}</span> · {p.role} ·{" "}
                {app ? facilityName(app, p.facilityId) : p.facilityId} · {p.email}
              </p>
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">No personnel assigned yet.</p>
        )}
      </Panel>
    </div>
  );
}
