import { Link } from "@tanstack/react-router";
import { AlertTriangle, CalendarClock, ClipboardCheck, Gauge, ShieldAlert } from "lucide-react";
import {
  Panel,
  PanelHeader,
  PageHeader,
  Pill,
  RegisterState,
  StatCard,
  statusTone,
} from "@/shared/sectors/processing/bpc";
import { useAppState } from "@/shared/sectors/processing/store";

/**
 * The applicant's own position: how far their submission has got, what is
 * still outstanding, and what the desk has asked of them.
 */
export function ApplicantDashboard() {
  const { myApplication, nonConformities, inspections, isLoading, error } = useAppState();
  const openFindings = nonConformities.filter((n) => n.status !== "Closed");
  const upcoming = inspections.filter((i) => i.status !== "Completed");

  if (!myApplication) {
    return (
      <>
        <PageHeader
          eyebrow="Applicant"
          title="Your processing compliance application"
          description="Register your facility with the Beldium compliance desk: ten evidence sections, reviewed one at a time."
        />
        <Panel>
          <RegisterState
            isLoading={isLoading}
            error={error}
            empty={{
              title: "You have not started an application",
              body: "Starting one lays down the ten evidence sections and shows exactly what to supply.",
            }}
          />
          <div className="border-t border-border px-5 py-4 text-center">
            <Link
              to="/processing/processor/onboarding"
              className="rounded-xl bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
            >
              Start an application
            </Link>
          </div>
        </Panel>
      </>
    );
  }

  const submittable = myApplication.completeness === 100;

  return (
    <>
      <PageHeader
        eyebrow="Applicant"
        title={myApplication.company}
        description={`${myApplication.id} · ${myApplication.facility || "Facility not named"}`}
        actions={
          <Link
            to="/processing/processor/application"
            className="rounded-xl bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
          >
            Open my application
          </Link>
        }
      />

      <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        <StatCard
          label="Completeness"
          value={`${myApplication.completeness}%`}
          hint={submittable ? "Ready to submit" : "Evidence still outstanding"}
          tone={submittable ? "success" : "warning"}
          icon={<Gauge className="size-4" />}
        />
        <StatCard
          label="Stage"
          value={myApplication.stage}
          hint={myApplication.decision ?? "No decision yet"}
          icon={<ClipboardCheck className="size-4" />}
        />
        <StatCard
          label="Open findings"
          value={openFindings.length}
          hint="Awaiting corrective action"
          tone={openFindings.length ? "danger" : "success"}
          icon={<ShieldAlert className="size-4" />}
        />
        <StatCard
          label="Inspections"
          value={upcoming.length}
          hint="Requested or scheduled"
          icon={<CalendarClock className="size-4" />}
        />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Panel>
          <PanelHeader
            title="What the desk is waiting for"
            subtitle="Findings raised against your application"
            icon={<AlertTriangle className="size-4" />}
          />
          {openFindings.length === 0 ? (
            <p className="px-5 py-6 text-center text-xs text-muted-foreground">
              Nothing outstanding. Any finding raised during review will appear here.
            </p>
          ) : (
            <div className="divide-y divide-border">
              {openFindings.map((finding) => (
                <Link
                  key={finding.id}
                  to="/processing/processor/findings"
                  className="block px-5 py-3 hover:bg-accent/60"
                >
                  <div className="flex items-center gap-2">
                    <Pill tone={statusTone(finding.severity)}>{finding.severity}</Pill>
                    <span className="text-[11px] text-muted-foreground">due {finding.due}</span>
                  </div>
                  <p className="mt-1 text-xs font-medium">{finding.title}</p>
                </Link>
              ))}
            </div>
          )}
        </Panel>

        <Panel>
          <PanelHeader
            title="Inspection record"
            subtitle="Site visits linked to your facility"
            icon={<ClipboardCheck className="size-4" />}
          />
          {upcoming.length === 0 ? (
            <p className="px-5 py-6 text-center text-xs text-muted-foreground">
              No inspection is currently scheduled.
            </p>
          ) : (
            <div className="divide-y divide-border">
              {upcoming.map((inspection) => (
                <div key={inspection.id} className="px-5 py-3">
                  <p className="text-xs font-medium">{inspection.facility}</p>
                  <p className="mt-0.5 text-[11px] text-muted-foreground">
                    {inspection.type} · {inspection.scheduled} · {inspection.inspector}
                  </p>
                </div>
              ))}
            </div>
          )}
        </Panel>
      </div>
    </>
  );
}
