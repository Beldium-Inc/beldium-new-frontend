import { useState } from "react";
import { useAuth } from "@/lib/auth";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useBeldium } from "@/verticals/finance/store";
import { useWorkspace } from "@/verticals/finance/workspace";
import { COMPLIANCE_WORKSPACES } from "@/verticals/finance/dashboard-fields";
import { REVIEW_SECTIONS } from "@/verticals/finance/fields";
import {
  ApplicationTracking,
  RecordWorkspace,
  ReviewCase,
} from "@/verticals/finance/record-workspace";
import { ConditionEvidence } from "@/verticals/finance/condition-evidence";

/**
 * The finance compliance oversight dashboard, ported from the Finance
 * Compliance Hub prototype. Partners work it; regulators see it read-only.
 * Records are practice data held in this tab until the finance API exists.
 */
export function ComplianceDashboard({ readOnly }: { readOnly: boolean }) {
  const { financiers, conditions, auditLog, grantFullVerification } = useBeldium();
  const { user } = useAuth();
  const name =
    [user?.first_name, user?.last_name].filter(Boolean).join(" ") || user?.email || "Reviewer";
  const actor = `${name} (${readOnly ? "Regulatory oversight" : "Finance compliance partner"})`;
  const [tab, setTab] = useState("register");
  const { records, applications, history } = useWorkspace();
  const entries = (section: string) => records[`compliance/${section}`] ?? [];

  const kpis = [
    {
      label: "Under review",
      value: financiers.filter((f) => f.status === "Pending Review").length,
    },
    {
      label: "Conditionally approved",
      value: financiers.filter((f) => f.status === "Conditionally Approved").length,
    },
    {
      label: "Verified institutions",
      value: financiers.filter((f) => f.status === "Verified").length,
    },
    { label: "Open conditions", value: conditions.filter((c) => c.status !== "Resolved").length },
    {
      label: "Applications received",
      value:
        entries("applications").length +
        Object.values(applications).filter((item) => item.status === "Submitted").length,
    },
    {
      label: "Awaiting assignment",
      value: entries("applications").filter((item) => !item.values["Assigned reviewer"]).length,
    },
    {
      label: "Restricted institutions",
      value: financiers.filter((item) => item.status === "Restricted").length,
    },
    { label: "Expiring licences", value: entries("expiry").length },
    {
      label: "Financial crime alerts",
      value: entries("crime").filter((item) => item.values["Risk findings"]).length,
    },
    {
      label: "Outstanding information requests",
      value: entries("information").filter((item) => item.values["Status"] !== "Closed").length,
    },
    {
      label: "High risk cases",
      value: entries("risk").filter((item) =>
        ["High", "Critical"].includes(item.values["Risk classification"] ?? ""),
      ).length,
    },
    { label: "Review turnaround time", value: "No completed review timings" },
  ];

  return (
    <div>
      {readOnly && (
        <p className="mb-6 text-sm text-muted-foreground">
          Read-only oversight. Decisions are recorded by the finance compliance partners.
        </p>
      )}
      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((k) => (
          <div key={k.label} className="rounded-xl border border-border bg-card p-4">
            <div className="text-xs text-muted-foreground">{k.label}</div>
            <div className="mt-1 text-2xl font-semibold">{k.value}</div>
          </div>
        ))}
      </div>

      <Tabs value={tab} onValueChange={setTab}>
        <label className="block text-sm md:hidden">
          Workspace
          <select
            aria-label="Compliance workspace"
            value={tab}
            onChange={(e) => setTab(e.target.value)}
            className="mt-2 block h-10 w-full rounded-md border border-input bg-background px-3"
          >
            <option value="register">Institution Register</option>
            <option value="conditions">Conditional Approvals</option>
            <option value="audit">Reports and Audit History</option>
            <option value="reviews">Financier Review Sections</option>
            {COMPLIANCE_WORKSPACES.map((item) => (
              <option key={item.id} value={item.id}>
                {item.title}
              </option>
            ))}
          </select>
        </label>
        <TabsList className="hidden h-auto flex-wrap justify-start gap-1 bg-muted p-1 md:flex">
          <TabsTrigger value="register">Institution Register</TabsTrigger>
          <TabsTrigger value="conditions">Conditional Approvals</TabsTrigger>
          <TabsTrigger value="audit">Reports and Audit History</TabsTrigger>
          <TabsTrigger value="reviews">Financier Review Sections</TabsTrigger>
          {COMPLIANCE_WORKSPACES.map((item) => (
            <TabsTrigger key={item.id} value={item.id}>
              {item.title}
            </TabsTrigger>
          ))}
        </TabsList>
        {COMPLIANCE_WORKSPACES.map((item) => (
          <TabsContent key={item.id} value={item.id}>
            {["applications", "profile"].includes(item.id) && (
              <ApplicationTracking platform="compliance" />
            )}
            <RecordWorkspace scope="compliance" section={item} readOnly={readOnly} />
          </TabsContent>
        ))}
        <TabsContent value="reviews">
          <ApplicationTracking platform="compliance" />
          <ReviewCase readOnly={readOnly} />
        </TabsContent>

        <TabsContent value="register" className="mt-4 space-y-3">
          {financiers.map((f) => (
            <div
              key={f.id}
              className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border bg-card p-4"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2 font-semibold">
                  {f.legalName}
                  <Badge variant="outline">{f.status}</Badge>
                </div>
                <div className="text-xs text-muted-foreground">
                  {f.classification} · {f.jurisdiction} · Licence {f.licenceNumber}
                </div>
                <div className="text-xs text-muted-foreground">
                  Permitted: {f.permittedProducts.join(", ")}
                </div>
              </div>
              {f.status !== "Verified" && (
                <Button
                  size="sm"
                  disabled={readOnly}
                  onClick={() => {
                    const complete = REVIEW_SECTIONS.every((section) =>
                      (records[`review/${f.id}/${section}`] ?? []).some((item) =>
                        ["Passed", "Not Applicable"].includes(item.values["Review status"] ?? ""),
                      ),
                    );
                    if (!complete) {
                      toast.error(
                        "Complete all twelve required review sections before granting full verification.",
                      );
                      return;
                    }
                    const res = grantFullVerification(f.id, actor);
                    if (res.ok) toast.success(`${f.legalName} fully verified.`);
                    else toast.error(res.error);
                  }}
                >
                  Grant Full Verification
                </Button>
              )}
            </div>
          ))}
        </TabsContent>

        <TabsContent value="conditions" className="mt-4 space-y-3">
          {conditions.map((c) => (
            <div
              key={c.id}
              className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border bg-card p-4"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2 font-semibold">
                  {c.title}
                  <Badge variant="outline">{c.status}</Badge>
                </div>
                <div className="text-xs text-muted-foreground">
                  {c.institutionId} · {c.requirement}
                </div>
                {c.resubmittedDoc && (
                  <div className="mt-1 text-xs text-link">Evidence: {c.resubmittedDoc}</div>
                )}
              </div>
              <ConditionEvidence condition={c} reviewer readOnly={readOnly} actor={actor} />
              {c.status === "Open" && (
                <span className="text-xs text-muted-foreground">
                  Awaiting financier resubmission
                </span>
              )}
            </div>
          ))}
        </TabsContent>

        <TabsContent value="audit" className="mt-4 space-y-2">
          <RecordWorkspace
            scope="compliance"
            section={
              COMPLIANCE_WORKSPACES.find((item) => item.id === "reports") ?? {
                id: "reports",
                title: "Reports",
                fields: ["Report name"],
              }
            }
            readOnly={readOnly}
          />
          {history.map((entry, index) => (
            <p key={`${index}-${entry}`} className="border-b border-border py-3 text-xs">
              {entry}
            </p>
          ))}
          {auditLog.map((a) => (
            <div key={a.id} className="rounded-lg border border-border bg-card p-3 text-sm">
              <div className="flex flex-wrap justify-between gap-2">
                <strong>{a.action}</strong>
                <span className="text-xs text-muted-foreground">
                  {a.timestamp} · {a.platform}
                </span>
              </div>
              <div className="text-xs text-muted-foreground">
                {a.actor} — {a.detail}
              </div>
            </div>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
}
