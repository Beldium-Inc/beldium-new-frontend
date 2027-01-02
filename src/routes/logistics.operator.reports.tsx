import { createFileRoute } from "@tanstack/react-router";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { AppShell } from "@/verticals/logistics/AppShell";
import { PageHeader, Panel } from "@/verticals/logistics/bits";
import { useApp } from "@/verticals/logistics/store";
import {
  GeneratedReportsPanel,
  GenerateRegisterExportButton,
} from "@/verticals/logistics/register-reports";

export const Route = createFileRoute("/logistics/operator/reports")({
  head: () => ({
    meta: [
      { title: "Reports | Beldium Compliance Operations" },
      {
        name: "description",
        content: "Compliance throughput, decision mix and risk reporting for logistics operators.",
      },
    ],
  }),
  component: ReportsPage,
});

function ReportsPage() {
  const { companies } = useApp();

  const snapshot = [
    {
      label: "Approved",
      value: companies.filter(
        (c) => c.status === "Approved" || c.status === "Conditionally Approved",
      ).length,
      color: "var(--brand)",
    },
    {
      label: "Pending",
      value: companies.filter((c) => c.status === "Pending Review" || c.status === "Under Review")
        .length,
      color: "var(--warning)",
    },
    {
      label: "Rejected",
      value: companies.filter((c) => c.status === "Rejected").length,
      color: "var(--destructive)",
    },
  ];
  const riskBands = [
    {
      label: "Low",
      value: companies.filter((c) => c.risk === "Low").length,
      color: "var(--success)",
    },
    {
      label: "Medium",
      value: companies.filter((c) => c.risk === "Medium").length,
      color: "var(--warning)",
    },
    {
      label: "High",
      value: companies.filter((c) => c.risk === "High").length,
      color: "var(--destructive)",
    },
  ];

  return (
    <AppShell
      role="operator"
      breadcrumbs={[
        { label: "Compliance Operations", to: "/logistics/operator" },
        { label: "Reports" },
      ]}
    >
      <PageHeader
        title="Reports"
        description="Generated from the live compliance register."
        actions={<GenerateRegisterExportButton />}
      />

      <div className="grid gap-4 lg:grid-cols-2">
        <Panel title="Decision mix" bodyClassName="p-4">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={snapshot} margin={{ left: -20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="label" tick={{ fontSize: 11, fill: "var(--muted-foreground)" }} />
                <YAxis tick={{ fontSize: 11, fill: "var(--muted-foreground)" }} />
                <Tooltip
                  contentStyle={{
                    borderRadius: 12,
                    border: "1px solid var(--border)",
                    fontSize: 12,
                  }}
                />
                <Bar dataKey="value" name="Companies" radius={[6, 6, 0, 0]} barSize={28}>
                  {snapshot.map((s) => (
                    <Cell key={s.label} fill={s.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Panel>
        <Panel title="Risk distribution" bodyClassName="p-4">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={riskBands} margin={{ left: -20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="label" tick={{ fontSize: 11, fill: "var(--muted-foreground)" }} />
                <YAxis tick={{ fontSize: 11, fill: "var(--muted-foreground)" }} />
                <Tooltip
                  contentStyle={{
                    borderRadius: 12,
                    border: "1px solid var(--border)",
                    fontSize: 12,
                  }}
                />
                <Bar dataKey="value" name="Companies" radius={[6, 6, 0, 0]} barSize={28}>
                  {riskBands.map((s) => (
                    <Cell key={s.label} fill={s.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Panel>
      </div>

      <GeneratedReportsPanel />
    </AppShell>
  );
}
