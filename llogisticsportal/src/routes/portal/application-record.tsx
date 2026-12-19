import { createFileRoute, Link } from "@tanstack/react-router";

import { ReviewTimeline } from "@/components/beldium/application-status";
import { PageHeader } from "@/components/beldium/shell";
import { StatusBadge } from "@/components/beldium/status-badge";
import { Button } from "@/components/ui/button";
import { useLogisticsApplication, useLogisticsDashboard } from "@/lib/api/logistics-queries";
import { DOMAIN_TITLES, sectionFields, type RecordField } from "@/lib/record-format";
import { useWorkspace } from "@/lib/workspace";

const title = "Submitted application - Beldium Logistics Hub";

export const Route = createFileRoute("/portal/application-record")({
  head: () => ({
    meta: [
      { title },
      {
        name: "description",
        content: "Read-only copy of your submitted logistics operator application.",
      },
    ],
  }),
  component: ApplicationRecordPage,
});

type Section = { key: string; title: string; fields: RecordField[] };

function useApiSections(): Section[] {
  const dashboard = useLogisticsDashboard();
  const application = useLogisticsApplication(dashboard.data?.companies[0]?.application_id ?? null);
  return (application.data?.sections ?? [])
    .filter((section) => section.applicable)
    .map((section) => ({
      key: section.key,
      title: DOMAIN_TITLES[section.key] ?? section.key,
      fields: sectionFields(section.data),
    }));
}

const useSubmittedSections = useApiSections;

function ApplicationRecordPage() {
  const { record } = useWorkspace();
  const sections = useSubmittedSections();

  if (!record || record.stage === "draft" || record.stage === "none") {
    return (
      <PageHeader
        title="No submitted application"
        description="Complete and submit your application to see it here."
        actions={
          <Button asChild>
            <Link to="/application">Go to application</Link>
          </Button>
        }
      />
    );
  }

  return (
    <>
      <PageHeader
        title="Submitted application"
        description={`${record.reference} · ${record.organisationName} · submitted ${record.submittedAt}`}
        actions={<StatusBadge value={record.statusLabel} />}
      />
      <div className="grid gap-4 lg:grid-cols-[3fr_2fr]">
        <div className="space-y-4">
          {sections.map((section) => (
            <div key={section.key} className="rounded-md border border-border bg-card p-5">
              <h2 className="text-sm font-semibold text-card-foreground">{section.title}</h2>
              {section.fields.length ? (
                <dl className="mt-3 divide-y divide-border text-sm">
                  {section.fields.map((field, i) =>
                    field.kind === "value" ? (
                      <div
                        key={`${field.label}-${i}`}
                        className="grid gap-1 py-2 sm:grid-cols-[200px_1fr]"
                      >
                        <dt className="text-muted-foreground">{field.label}</dt>
                        <dd className="text-foreground">{field.value}</dd>
                      </div>
                    ) : (
                      <div key={`${field.label}-${i}`} className="py-2">
                        <dt className="text-muted-foreground">{field.label}</dt>
                        <dd className="mt-2 overflow-x-auto">
                          <table className="w-full text-left text-sm">
                            <thead>
                              <tr className="border-b border-border">
                                {field.table.columns.map((column) => (
                                  <th
                                    key={column}
                                    scope="col"
                                    className="py-1.5 pr-4 font-medium text-muted-foreground"
                                  >
                                    {column}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody>
                              {field.table.rows.map((row, r) => (
                                <tr key={r} className="border-b border-border last:border-0">
                                  {row.map((cell, c) => (
                                    <td
                                      key={field.table.keys[c]}
                                      className="py-1.5 pr-4 text-foreground"
                                    >
                                      {cell}
                                    </td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </dd>
                      </div>
                    ),
                  )}
                </dl>
              ) : (
                <p className="mt-3 text-sm text-muted-foreground">Nothing submitted.</p>
              )}
            </div>
          ))}
        </div>
        <ReviewTimeline record={record} />
      </div>
    </>
  );
}
