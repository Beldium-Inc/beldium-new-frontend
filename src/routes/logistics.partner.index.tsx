import { createFileRoute, Link } from "@tanstack/react-router";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  FileText,
  MessageSquareWarning,
  ShieldCheck,
  Truck,
  Users,
} from "lucide-react";
import { AppShell, ComplianceBanner } from "@/verticals/logistics/AppShell";
import {
  KeyValue,
  PageHeader,
  Panel,
  Pill,
  ScoreBar,
  StatCard,
  StatusBadge,
} from "@/verticals/logistics/bits";
import { MineralScore } from "@/verticals/logistics/mineral";
import { useApp } from "@/verticals/logistics/store";

export const Route = createFileRoute("/logistics/partner/")({
  head: () => ({
    meta: [
      { title: "Partner dashboard | Beldium Logistics Partner Portal" },
      {
        name: "description",
        content:
          "Verification status, outstanding information requests and compliance health for your logistics company.",
      },
      { property: "og:title", content: "Partner dashboard | Beldium Logistics Partner Portal" },
      {
        property: "og:description",
        content: "Track your Beldium verification and respond to compliance requests.",
      },
    ],
  }),
  component: PartnerDashboard,
});

function PartnerDashboard() {
  const { myCompany, requests, notifications } = useApp();
  const company = myCompany!;
  const open = requests.filter((r) => r.companyId === company.id && r.status === "Open");
  const openConditions = (company.conditions ?? []).filter(
    (c) => !c.cleared && c.status !== "evidence_accepted" && c.status !== "under_review",
  );

  return (
    <AppShell role="partner" breadcrumbs={[{ label: company.name }, { label: "Dashboard" }]}>
      <PageHeader
        title="Compliance overview"
        description={`Beldium ID ${company.id} · application submitted ${company.submitted} · reviewer ${company.reviewer}`}
        actions={<StatusBadge status={company.status} />}
      />

      {openConditions.length > 0 ? (
        <div className="mb-4 flex flex-wrap items-center gap-3 rounded-xl border border-[var(--warning)]/40 bg-[var(--warning)]/10 px-4 py-3">
          <AlertTriangle className="h-4 w-4 text-[var(--warning)]" />
          <p className="min-w-0 flex-1 text-sm text-[var(--brand)]">
            {openConditions.length === 1
              ? `1 approval condition needs your evidence: ${openConditions[0]!.title}.`
              : `${openConditions.length} approval conditions need your evidence.`}
          </p>
          <Link
            to="/logistics/partner/application"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--link)] hover:underline"
          >
            Open conditions <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      ) : null}

      {(company.restrictions ?? []).map((r) => (
        <ComplianceBanner
          key={r.id}
          tone="warning"
          title={`${r.scope} restricted`}
          body={r.reason}
        />
      ))}

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Verification status"
          value={company.status}
          icon={ShieldCheck}
          tone="info"
        />
        <StatCard
          label="Compliance score"
          value={`${company.riskScore}/100`}
          hint={`${company.risk} risk`}
          icon={CheckCircle2}
          tone="warning"
        />
        <StatCard
          label="Open information requests"
          value={open.length}
          hint="Action required"
          icon={MessageSquareWarning}
          tone="danger"
        />
        <StatCard
          label="Unread notices"
          value={notifications.filter((n) => n.audience.includes("partner") && !n.read).length}
          icon={AlertTriangle}
          tone="warning"
        />
      </div>

      <div className="mt-6 grid gap-4 xl:grid-cols-3">
        <Panel
          className="xl:col-span-2"
          title="Outstanding information requests"
          description="Exactly what Beldium compliance still needs from you"
          bodyClassName="p-0"
          actions={
            <Link
              to="/logistics/partner/requests"
              className="text-xs font-medium text-[var(--link)] hover:underline"
            >
              Open request centre
            </Link>
          }
        >
          <ul className="divide-y divide-border">
            {open.map((r) => (
              <li key={r.id} className="px-5 py-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-display text-sm font-semibold text-[var(--brand)]">
                    {r.reason}
                  </span>
                  <Pill tone="warning">Due {r.due}</Pill>
                  <span className="ml-auto text-xs text-muted-foreground">{r.id}</span>
                </div>
                <p className="mt-1.5 text-sm text-muted-foreground">{r.message}</p>
                <ul className="mt-2 space-y-1">
                  {r.items.map((i) => (
                    <li key={i} className="flex items-center gap-2 text-xs text-[var(--brand)]">
                      <FileText className="h-3.5 w-3.5 text-[var(--warning)]" /> {i}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/logistics/partner/requests"
                  className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-[var(--brand)] px-3 py-2 text-xs font-medium text-white hover:bg-[var(--brand)]/90"
                >
                  Upload & reply <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </li>
            ))}
            {open.length === 0 ? (
              <li className="px-5 py-10 text-center text-sm text-muted-foreground">
                Nothing outstanding: you're all caught up.
              </li>
            ) : null}
          </ul>
        </Panel>

        <div className="space-y-4">
          <Panel title="Compliance health">
            <div className="space-y-3">
              <ScoreBar label="Fleet" value={company.scores.fleet} />
              <ScoreBar label="Drivers" value={company.scores.drivers} />
              <ScoreBar label="Insurance" value={company.scores.insurance} />
              <ScoreBar label="Health & safety" value={company.scores.safety} />
              <MineralScore company={company} />
            </div>
          </Panel>
          <Panel title="Company at a glance">
            <KeyValue
              items={[
                { label: "RC number", value: company.rcNumber },
                { label: "Head office", value: company.location },
                { label: "Fleet", value: `${company.fleetSize} vehicles` },
                { label: "Drivers", value: `${company.driverCount}` },
              ]}
            />
            <div className="mt-4 flex gap-2">
              <Link
                to="/logistics/partner/fleet"
                className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-2 text-xs font-medium text-[var(--brand)] hover:border-[var(--link)]/50"
              >
                <Truck className="h-3.5 w-3.5" /> Fleet
              </Link>
              <Link
                to="/logistics/partner/drivers"
                className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-2 text-xs font-medium text-[var(--brand)] hover:border-[var(--link)]/50"
              >
                <Users className="h-3.5 w-3.5" /> Drivers
              </Link>
            </div>
          </Panel>
        </div>
      </div>
    </AppShell>
  );
}
