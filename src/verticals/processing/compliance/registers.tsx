import { SITES } from "@/lib/deployment/map";
import { Link } from "@tanstack/react-router";

import { PageHeader } from "@/shared/sectors/processing/bpc";
import {
  allMethods,
  applicableRequirements,
  evidenceReadiness,
  fmt,
  statusFor,
  type OperatorApplication,
  type PracticeDb,
} from "@/shared/sectors/processing/practice/data";
import { usePracticeDb } from "@/shared/sectors/processing/practice/store";
import {
  DataTable,
  Loading,
  NamedRef,
  PracticeBanner,
  StatusPill,
} from "@/shared/sectors/processing/practice/ui";

// Read-only registers over the practice operator applications, for the
// compliance desk and regulators: operators, facilities, documents and
// information requests. The prototype listed these screens without content;
// they read the same records the verification engine writes.

const PRACTICE_NOTE = `Operator applications here are held in this browser. Applications made on ${SITES.processing.host} appear once the processing API stores them.`;

function submitted(db: PracticeDb): [string, OperatorApplication][] {
  return Object.entries(db.applications).filter(([, a]) => a.status !== "Draft");
}

function VerifyLink({ account }: { account: string }) {
  return (
    <Link to="/processing/verification" search={{ account }} className="font-semibold text-primary">
      Verify
    </Link>
  );
}

export function OperatorsRegister() {
  const db = usePracticeDb();
  if (!db) return <Loading />;
  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="Processing compliance"
        title="Operators"
        description="Processing organizations that submitted an operator application, with their organization-level status."
      />
      <PracticeBanner>{PRACTICE_NOTE}</PracticeBanner>
      <DataTable
        empty="No submitted operator applications."
        head={[
          "Organization",
          "Application",
          "Facilities",
          "Evidence readiness",
          "Organization status",
          "Lifecycle",
          "",
        ]}
        rows={submitted(db).map(([id, a]) => {
          const ready = evidenceReadiness(a);
          return [
            <NamedRef key="o" name={a.organization["company"] ?? ""} reference={a.orgRef} />,
            <span key="r" className="font-mono text-xs">
              {a.reference}
            </span>,
            String(a.facilities.length),
            `${ready.pct}% (${ready.done}/${ready.total}, applicant)`,
            <StatusPill key="s" status={statusFor(a, "Organization", a.orgRef)} />,
            <StatusPill key="l" status={a.status} />,
            <VerifyLink key="v" account={id} />,
          ];
        })}
      />
    </div>
  );
}

export function FacilitiesRegister() {
  const db = usePracticeDb();
  if (!db) return <Loading />;
  const rows = submitted(db).flatMap(([id, a]) =>
    a.facilities.map((f) => [
      <NamedRef key="f" name={f.name} reference={f.ref} />,
      a.organization["company"] ?? "",
      `${f.lga}, ${f.state}`,
      f.methods.join(", "),
      `${f.capacity} ${f.unit} (declared)`,
      <StatusPill key="s" status={statusFor(a, "Facility", f.ref)} />,
      <VerifyLink key="v" account={id} />,
    ]),
  );
  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="Processing compliance"
        title="Facilities"
        description="Every processing plant carries its own decision. Organization verification does not verify every plant."
      />
      <PracticeBanner>{PRACTICE_NOTE}</PracticeBanner>
      <DataTable
        empty="No facilities on submitted applications."
        head={[
          "Facility",
          "Organization",
          "Location",
          "Methods",
          "Capacity",
          "Facility status",
          "",
        ]}
        rows={rows}
      />
    </div>
  );
}

export function DocumentsRegister() {
  const db = usePracticeDb();
  if (!db) return <Loading />;
  const rows = submitted(db).flatMap(([id, a]) =>
    applicableRequirements(allMethods(a))
      .filter((r) => a.compliance[r.id] !== "Not applicable")
      .map((r) => {
        const ev = a.evidence[r.id];
        const last = db.verifications.find((v) => v.accountId === id && v.requirementId === r.id);
        return [
          <span key="r">
            <strong>{r.label}</strong>
            <br />
            <span className="text-[11px] text-muted-foreground">{r.group}</span>
          </span>,
          a.organization["company"] ?? "",
          a.facilities.find((f) => f.ref === ev?.facility)?.name ?? "Organization-wide",
          ev?.reference || "—",
          ev?.filename ? `${ev.filename} · v${ev.version}` : "—",
          ev?.expiry || "None declared",
          <StatusPill
            key="s"
            status={last?.outcome ?? (ev?.complete ? "Submitted, not verified" : "Missing")}
          />,
          <VerifyLink key="v" account={id} />,
        ];
      }),
  );
  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="Processing compliance"
        title="Documents"
        description="Applicant evidence by requirement, with its version and latest verification outcome. A submitted document is not a verified document."
      />
      <PracticeBanner>
        {PRACTICE_NOTE} File names only: no file is uploaded until the API takes uploads.
      </PracticeBanner>
      <DataTable
        empty="No evidence on submitted applications."
        head={[
          "Requirement",
          "Organization",
          "Facility",
          "Reference",
          "File (name only)",
          "Expiry",
          "Verification",
          "",
        ]}
        rows={rows}
      />
    </div>
  );
}

export function InformationRequestsRegister() {
  const db = usePracticeDb();
  if (!db) return <Loading />;
  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="Processing compliance"
        title="Information requests"
        description="Clarification and replacement-evidence requests sent from the verification engine, and the operator's responses."
      />
      <PracticeBanner>{PRACTICE_NOTE}</PracticeBanner>
      <DataTable
        empty="No information requests yet. Request clarification or replacement evidence from the verification engine."
        head={["Request", "Application", "Requirement", "Message", "Response", "Status", ""]}
        rows={db.requests.map((r) => [
          <span key="i">
            <span className="font-mono text-xs">{r.id}</span>
            <br />
            <span className="text-[11px] text-muted-foreground">
              {fmt(r.at)} · {r.officer}
            </span>
          </span>,
          r.appRef,
          r.requirement,
          r.message,
          r.response
            ? `${r.response} (evidence v${r.newVersion ?? "—"}, ${fmt(r.respondedAt ?? "")})`
            : "—",
          <StatusPill key="s" status={r.status} />,
          <VerifyLink key="v" account={r.accountId} />,
        ])}
      />
    </div>
  );
}
