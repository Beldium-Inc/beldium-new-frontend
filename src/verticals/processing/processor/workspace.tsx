import { Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { PageHeader } from "@/shared/sectors/processing/bpc";
import {
  SAMPLE_ASSIGNMENTS,
  allMethods,
  applicableRequirements,
  statusFor,
} from "@/shared/sectors/processing/practice/data";
import { usePracticeOperator } from "@/verticals/processing/practice/operator";
import {
  DataTable,
  Loading,
  NamedRef,
  PracticeBanner,
  StatusPill,
} from "@/shared/sectors/processing/practice/ui";

// The processing company's registered plant: facilities, equipment, capacity
// and incoming assignments. Read from the practice operator application.

export function FacilitiesScreen() {
  const ctx = usePracticeOperator();
  if (!ctx) return <Loading />;
  const { app } = ctx;
  const perFacility = app
    ? applicableRequirements(allMethods(app)).filter((r) => r.perFacility)
    : [];
  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="Operator workspace"
        title="Processing facilities"
        description="Each plant carries its own compliance record. Organization verification does not verify every plant."
        actions={
          <Button asChild variant="outline" size="sm">
            <Link to="/processing/processor/registration">Edit in application</Link>
          </Button>
        }
      />
      <PracticeBanner />
      <DataTable
        empty="No facilities registered. Complete step 4 of the operator application."
        head={[
          "Facility",
          "Location",
          "Type / status",
          "Methods",
          "Outstanding requirements",
          "Compliance status",
        ]}
        rows={(app?.facilities ?? []).map((f) => {
          const missing = perFacility.filter((r) => {
            const e = app!.evidence[r.id];
            return (
              app!.compliance[r.id] !== "Not applicable" &&
              (!e?.complete || (e.facility && e.facility !== f.ref))
            );
          }).length;
          return [
            <NamedRef key="n" name={f.name} reference={f.ref} />,
            `${f.lga}, ${f.state}`,
            `${f.type} · ${f.status}`,
            f.methods.join(", "),
            String(missing),
            <StatusPill key="s" status={statusFor(app!, "Facility", f.ref)} />,
          ];
        })}
      />
    </div>
  );
}

export function EquipmentScreen() {
  const ctx = usePracticeOperator();
  if (!ctx) return <Loading />;
  const { app } = ctx;
  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="Operator workspace"
        title="Equipment register"
        description="Throughput figures are applicant declarations, not independently verified capacity."
      />
      <PracticeBanner />
      <DataTable
        empty="No equipment registered. Complete step 5 of the operator application."
        head={[
          "Equipment",
          "Facility",
          "Declared throughput",
          "Condition",
          "Maintenance",
          "Declarations",
          "Availability",
        ]}
        rows={(app?.equipment ?? []).map((q) => [
          <span key="n">
            <strong>{q.name}</strong>
            <br />
            <span className="text-[11px] text-muted-foreground">
              {q.category} · {q.manufacturer} {q.model}
            </span>
          </span>,
          app!.facilities.find((f) => f.ref === q.facility)?.name ?? q.facility,
          `${q.throughput} ${q.unit}`,
          q.condition || "—",
          q.maintenance || "—",
          `${q.inspected ? "Inspection ✓" : "No inspection"} · ${q.calibrated ? "Calibration ✓" : "No calibration"}`,
          <StatusPill
            key="a"
            status={q.available === "Available" ? "Active" : q.available || "—"}
          />,
        ])}
      />
    </div>
  );
}

export function CapacityScreen() {
  const ctx = usePracticeOperator();
  if (!ctx) return <Loading />;
  const { app } = ctx;
  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="Operator workspace"
        title="Processing capacity"
        description={`Organization-level declaration: ${app?.services.capacity || "—"}. Declared capacity is never treated as verified capacity.`}
      />
      <PracticeBanner />
      <DataTable
        head={[
          "Facility",
          "Declared capacity",
          "Operating hours",
          "Independently verified capacity",
          "Facility status",
        ]}
        rows={(app?.facilities ?? []).map((f) => {
          const decision = app!.decisions.find(
            (x) => x.final && x.scope === "Facility" && x.subject === f.ref,
          );
          return [
            f.name,
            `${f.capacity} ${f.unit}`,
            f.hours || "—",
            decision?.decision === "Verified"
              ? "Reviewed: see decision findings"
              : "Not independently verified",
            <StatusPill key="s" status={statusFor(app!, "Facility", f.ref)} />,
          ];
        })}
      />
    </div>
  );
}

export function AssignmentsScreen() {
  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="Operator workspace"
        title="Processing assignments"
        description="Assignments link a marketplace RFQ, mineral owner, origin, quality evidence and logistics movement to your facility."
      />
      <PracticeBanner>
        These assignments are sample records. Real assignments arrive once the marketplace and
        processing APIs are linked.
      </PracticeBanner>
      <DataTable
        head={[
          "Assignment",
          "RFQ",
          "Mineral owner",
          "Origin",
          "Mineral / quantity",
          "Quality evidence",
          "Logistics",
          "Status",
        ]}
        rows={SAMPLE_ASSIGNMENTS.map((a) => [
          <span key="i" className="font-mono text-xs">
            {a.id}
          </span>,
          a.rfq,
          a.owner,
          a.origin,
          `${a.mineral} · ${a.quantity}`,
          a.quality,
          a.logistics,
          <StatusPill key="s" status={a.status} />,
        ])}
      />
    </div>
  );
}
