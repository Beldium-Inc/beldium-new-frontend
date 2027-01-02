import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/verticals/logistics/AppShell";
import { PageHeader, ReadOnlyNotice } from "@/verticals/logistics/bits";
import {
  GeneratedReportsPanel,
  GenerateRegisterExportButton,
} from "@/verticals/logistics/register-reports";

export const Route = createFileRoute("/logistics/regulator/reports")({
  head: () => ({
    meta: [
      { title: "Reports | Beldium Regulatory Portal" },
      {
        name: "description",
        content: "Downloadable register exports on operator compliance and risk.",
      },
      { property: "og:title", content: "Reports | Beldium Regulatory Portal" },
      { property: "og:description", content: "Oversight reports for regulatory review." },
    ],
  }),
  component: RegulatorReports,
});

function RegulatorReports() {
  return (
    <AppShell
      role="regulator"
      breadcrumbs={[
        { label: "Regulatory Oversight", to: "/logistics/regulator" },
        { label: "Reports" },
      ]}
    >
      <PageHeader
        title="Reports"
        description="Generated from the live compliance register."
        actions={<GenerateRegisterExportButton />}
      />
      <ReadOnlyNotice text="An export lists every operator you can see, with its application status, compliance score, risk band, and number of active vehicles and drivers." />
      <GeneratedReportsPanel />
    </AppShell>
  );
}
