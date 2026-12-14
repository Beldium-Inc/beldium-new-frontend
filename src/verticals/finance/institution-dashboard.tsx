import { useState } from "react";
import { CheckCircle2, FileText, Landmark, Lock, ShieldAlert } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useBeldium } from "@/verticals/finance/store";
import { useWorkspace } from "@/verticals/finance/workspace";
import { FINANCE_WORKSPACES } from "@/verticals/finance/dashboard-fields";
import { ApplicationTracking, RecordWorkspace } from "@/verticals/finance/record-workspace";
import { ConditionEvidence } from "@/verticals/finance/condition-evidence";
import { FieldEditor } from "@/verticals/finance/field-editor";

const DATA_ROOM_CATEGORIES = [
  { name: "Mining Evidence", status: "Verified", ref: "Mining Lease ML-2026-09 & Reserve Audit" },
  { name: "Quality & Control", status: "Verified", ref: "SGS Assay Cert #QA-88412 (99.99% Cu)" },
  {
    name: "Logistics Evidence",
    status: "Verified",
    ref: "Cross-Border Consignment & GPS Manifest",
  },
  {
    name: "Warehousing Evidence",
    status: "Verified",
    ref: "Bonded Warehouse Receipt WHR-ZMB-9041",
  },
  { name: "Processing Evidence", status: "Verified", ref: "Smelter Refining & Recovery Report" },
  { name: "Export Evidence", status: "Verified", ref: "ZRA Export Permit & Customs Clearance" },
  {
    name: "Commercial Evidence",
    status: "Verified",
    ref: "Executed Offtake Agreement (24 Months)",
  },
  {
    name: "Financial Evidence",
    status: "Under Review",
    ref: "Audited 2025 Financials & Cash Flow Model",
  },
];

/**
 * The financing institution workspace, ported from the Finance Hub prototype.
 * Every record here is practice data held in this tab (see store.tsx) until
 * the finance API exists; see finance-backend-needs.md for what it needs.
 */
export function InstitutionDashboard() {
  const {
    activeInstitutionId,
    setActiveInstitutionId,
    financiers,
    opportunities,
    collateral,
    conditions,
    offers,
    resubmitConditionDoc,
    allocateCollateral,
    createOffer,
    approveOfferCommittee,
  } = useBeldium();

  const [sectorFilter, setSectorFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [tab, setTab] = useState("opportunities");
  const [filters, setFilters] = useState<Record<string, string>>({});
  const { records } = useWorkspace();
  const scope = `finance/${activeInstitutionId}`;
  const institutionOffers = offers.filter((offer) => offer.institutionId === activeInstitutionId);
  const applications = records[`${scope}/applications`] ?? [];
  const facilities = records[`${scope}/facilities`] ?? [];
  const repayments = records[`${scope}/repayments`] ?? [];

  const activeInst = financiers.find((f) => f.id === activeInstitutionId) ?? financiers[0];
  const instConditions = conditions.filter((c) => c.institutionId === activeInst?.id);

  const filteredOpps = opportunities.filter((o) => {
    const matchSector = sectorFilter === "All" || o.sector === sectorFilter;
    const matchSearch =
      !search.trim() ||
      o.title.toLowerCase().includes(search.toLowerCase()) ||
      o.mineral.toLowerCase().includes(search.toLowerCase()) ||
      o.country.toLowerCase().includes(search.toLowerCase());
    const categorical: Record<string, string> = {
      Mineral: o.mineral,
      Country: o.country,
      Currency: "USD",
      "Financing product": o.product,
      "Transaction stage": o.stage,
      "Collateral availability": o.collateralVerified ? "Verified" : "Not verified",
      "Offtake status": o.offtakeStatus,
      "Buyer verification": "Not recorded",
      "Risk indicators": "Not assessed",
      "Environmental and social requirements": o.esgTier,
    };
    return (
      matchSector &&
      matchSearch &&
      Object.entries(categorical).every(
        ([key, value]) => !filters[key] || filters[key] === value,
      ) &&
      (!filters["Minimum amount"] || o.amountUsd >= Number(filters["Minimum amount"])) &&
      (!filters["Maximum amount"] || o.amountUsd <= Number(filters["Maximum amount"])) &&
      (!filters["Financing readiness"] ||
        o.readinessScore >= Number(filters["Financing readiness"]))
    );
  });

  const handleDraftOffer = (oppId: string, amountUsd: number) => {
    if (!activeInst) return;
    const res = createOffer({
      opportunityId: oppId,
      institutionId: activeInst.id,
      amountUsd,
      tenorMonths: 12,
      pricing: "SOFR + 3.50% p.a.",
    });
    if (!res.ok) {
      toast.error(res.error ?? "Unable to issue offer.");
    } else {
      toast.success("Financing offer drafted and routed to Credit Committee.");
    }
  };

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border bg-card p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Landmark className="h-5 w-5" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-base font-semibold text-foreground">{activeInst?.legalName}</h2>
              <Badge
                variant={activeInst?.status === "Verified" ? "secondary" : "outline"}
                className={
                  activeInst?.status === "Verified"
                    ? "bg-success text-success-foreground"
                    : "bg-warning/30 text-warning-foreground"
                }
              >
                {activeInst?.status}
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground">
              {activeInst?.classification} · Licence {activeInst?.licenceNumber} ·{" "}
              {activeInst?.jurisdiction}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground">Practice institution</span>
          <select
            aria-label="Practice institution"
            value={activeInstitutionId}
            onChange={(e) => setActiveInstitutionId(e.target.value)}
            className="rounded-md border border-input bg-background px-2.5 py-1.5 text-xs"
          >
            {financiers.map((f) => (
              <option key={f.id} value={f.id}>
                {f.legalName} ({f.status})
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            label: "Committed Capital",
            value: `$${((activeInst?.committedCapitalUsd ?? 0) / 1e6).toFixed(1)}M`,
          },
          {
            label: "Capital Deployed",
            value: `$${((activeInst?.deployedCapitalUsd ?? 0) / 1e6).toFixed(1)}M`,
          },
          {
            label: "Collateral Coverage",
            value:
              records[`${scope}/portfolio`]?.[0]?.values["Collateral coverage"] || "Not assessed",
          },
          { label: "Expiring Documents", value: `${activeInst?.expiringDocs ?? 0} Alert(s)` },
          { label: "Available Opportunities", value: String(opportunities.length) },
          { label: "Applications Received", value: String(applications.length) },
          {
            label: "Applications Under Assessment",
            value: String(
              applications.filter((item) => item.values["Status"] === "Under Review").length,
            ),
          },
          {
            label: "Offers Issued",
            value: String(institutionOffers.filter((item) => item.status === "Issued").length),
          },
          {
            label: "Approved Facilities",
            value: String(facilities.filter((item) => item.values["Status"] === "Approved").length),
          },
          {
            label: "Outstanding Exposure",
            value: facilities.length
              ? String(
                  facilities.reduce(
                    (total, item) => total + (Number(item.values["Outstanding obligations"]) || 0),
                    0,
                  ),
                )
              : "No records",
          },
          {
            label: "Repayments Due",
            value: String(repayments.filter((item) => item.values["Status"] !== "Closed").length),
          },
          {
            label: "Overdue Facilities",
            value: String(
              repayments.filter((item) => Number(item.values["Overdue obligations"]) > 0).length,
            ),
          },
          { label: "Regulatory Compliance Status", value: activeInst?.status ?? "Not recorded" },
          {
            label: "Portfolio Risk Alerts",
            value: String(
              (records[`${scope}/portfolio`] ?? []).filter((item) =>
                ["High", "Critical"].includes(item.values["Risk classification"] ?? ""),
              ).length,
            ),
          },
        ].map((kpi) => (
          <div key={kpi.label} className="rounded-xl border border-border bg-card p-4">
            <div className="text-xs text-muted-foreground">{kpi.label}</div>
            <div className="mt-1 text-2xl font-semibold text-foreground">{kpi.value}</div>
          </div>
        ))}
      </div>

      <Tabs value={tab} onValueChange={setTab} className="space-y-4">
        <label className="block text-sm md:hidden">
          Workspace
          <select
            aria-label="Finance workspace"
            value={tab}
            onChange={(e) => setTab(e.target.value)}
            className="mt-2 block h-10 w-full rounded-md border border-input bg-background px-3"
          >
            <option value="opportunities">Financing Opportunities</option>
            <option value="dataroom">Due Diligence Data Room</option>
            <option value="offers">Offers & Credit Committee</option>
            <option value="collateral">Collateral Management</option>
            <option value="escrow">Disbursements & Escrow</option>
            <option value="compliance">Compliance Centre</option>
            {FINANCE_WORKSPACES.map((item) => (
              <option key={item.id} value={item.id}>
                {item.title}
              </option>
            ))}
          </select>
        </label>
        <TabsList className="hidden h-auto flex-wrap justify-start gap-1 bg-muted p-1 md:flex">
          <TabsTrigger value="opportunities">Financing Opportunities</TabsTrigger>
          <TabsTrigger value="dataroom">Due Diligence Data Room</TabsTrigger>
          <TabsTrigger value="offers">Offers & Credit Committee</TabsTrigger>
          <TabsTrigger value="collateral">Collateral Management</TabsTrigger>
          <TabsTrigger value="escrow">Disbursements & Escrow</TabsTrigger>
          <TabsTrigger value="compliance">
            Compliance Centre ({instConditions.filter((c) => c.status !== "Resolved").length})
          </TabsTrigger>
          {FINANCE_WORKSPACES.map((item) => (
            <TabsTrigger key={item.id} value={item.id}>
              {item.title}
            </TabsTrigger>
          ))}
        </TabsList>
        {FINANCE_WORKSPACES.map((item) => (
          <TabsContent key={item.id} value={item.id}>
            {["profile", "applications"].includes(item.id) && (
              <ApplicationTracking platform="finance" />
            )}
            <RecordWorkspace key={`${scope}/${item.id}`} scope={scope} section={item} />
          </TabsContent>
        ))}

        <TabsContent value="opportunities" className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <Input
              placeholder="Filter by mineral, country, or title..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="max-w-xs"
            />
            {["All", "Mining", "Processing", "Warehousing", "Export"].map((sec) => (
              <Button
                key={sec}
                size="sm"
                variant={sectorFilter === sec ? "default" : "outline"}
                onClick={() => setSectorFilter(sec)}
              >
                {sec}
              </Button>
            ))}
          </div>

          <details className="border-y border-border py-4">
            <summary className="cursor-pointer text-sm font-medium">
              Advanced Opportunity Filters
            </summary>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[
                ["Mineral", [...new Set(opportunities.map((item) => item.mineral))]],
                ["Country", [...new Set(opportunities.map((item) => item.country))]],
                ["Currency", ["USD"]],
                ["Financing product", [...new Set(opportunities.map((item) => item.product))]],
                ["Transaction stage", [...new Set(opportunities.map((item) => item.stage))]],
                ["Collateral availability", ["Verified", "Not verified"]],
                ["Offtake status", [...new Set(opportunities.map((item) => item.offtakeStatus))]],
                ["Buyer verification", ["Not recorded"]],
                ["Risk indicators", ["Not assessed"]],
                [
                  "Environmental and social requirements",
                  [...new Set(opportunities.map((item) => item.esgTier))],
                ],
              ].map(([label, choices]) =>
                typeof label === "string" && Array.isArray(choices) ? (
                  <FieldEditor
                    key={label}
                    label={label}
                    choices={choices}
                    value={filters[label] ?? ""}
                    onChange={(value) =>
                      setFilters((previous) => ({ ...previous, [label]: value }))
                    }
                  />
                ) : null,
              )}
              {["Minimum amount", "Maximum amount", "Financing readiness"].map((label) => (
                <FieldEditor
                  key={label}
                  label={label}
                  value={filters[label] ?? ""}
                  onChange={(value) => setFilters((previous) => ({ ...previous, [label]: value }))}
                />
              ))}
            </div>
            <Button
              variant="ghost"
              className="mt-4"
              onClick={() => {
                setFilters({});
                setSearch("");
                setSectorFilter("All");
              }}
            >
              Clear Filters
            </Button>
          </details>
          {filteredOpps.length === 0 && (
            <p className="py-8 text-sm text-muted-foreground">
              No opportunities match these filters.
            </p>
          )}

          <div className="grid gap-4 md:grid-cols-2">
            {filteredOpps.map((opp) => (
              <div key={opp.id} className="rounded-xl border border-border bg-card p-5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <Badge variant="secondary">
                      {opp.sector} · {opp.country}
                    </Badge>
                    <h3 className="mt-2 font-semibold text-foreground">{opp.title}</h3>
                    <p className="text-xs text-muted-foreground">
                      {opp.mineral} · {opp.product}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-semibold text-primary">
                      ${(opp.amountUsd / 1e6).toFixed(1)}M
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Readiness {opp.readinessScore}/100
                    </div>
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap gap-2 text-xs">
                  <Badge variant="outline">Collateral: {opp.collateralRef}</Badge>
                  <Badge variant="outline">{opp.offtakeStatus}</Badge>
                  <Badge variant="outline">{opp.esgTier}</Badge>
                </div>
                <div className="mt-4 flex justify-end">
                  <Button size="sm" onClick={() => handleDraftOffer(opp.id, opp.amountUsd)}>
                    Draft Financing Offer
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="dataroom">
          <div className="rounded-xl border border-border bg-card p-5">
            <h2 className="text-base font-semibold text-foreground">
              8-Category Mineral Transaction Financing Data Room (OPP-2026-041)
            </h2>
            <p className="mt-1 text-xs text-muted-foreground">
              Every transaction record retains its originating Beldium sector and independent
              verification status.
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {DATA_ROOM_CATEGORIES.map((doc) => (
                <div key={doc.name} className="rounded-lg border border-border bg-background p-3.5">
                  <div className="flex items-center justify-between">
                    <FileText className="h-4 w-4 text-link" />
                    <Badge variant={doc.status === "Verified" ? "secondary" : "outline"}>
                      {doc.status}
                    </Badge>
                  </div>
                  <div className="mt-2 text-sm font-medium text-foreground">{doc.name}</div>
                  <div className="mt-0.5 text-xs text-muted-foreground">{doc.ref}</div>
                </div>
              ))}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="offers" className="space-y-3">
          {institutionOffers.map((offer) => (
            <div
              key={offer.id}
              className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border bg-card p-4"
            >
              <div>
                <div className="font-semibold text-foreground">
                  {offer.id} · Opportunity {offer.opportunityId}
                </div>
                <div className="text-xs text-muted-foreground">
                  USD {offer.amountUsd.toLocaleString()} · {offer.tenorMonths} months ·{" "}
                  {offer.pricing}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="secondary">{offer.status}</Badge>
                {offer.status !== "Issued" && (
                  <Button
                    size="sm"
                    onClick={() => {
                      approveOfferCommittee(offer.id);
                      toast.success("Credit Committee decision recorded.");
                    }}
                  >
                    Record Committee Approval
                  </Button>
                )}
              </div>
            </div>
          ))}
        </TabsContent>

        <TabsContent value="collateral" className="space-y-3">
          {collateral.map((item) => (
            <div
              key={item.id}
              className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border bg-card p-4"
            >
              <div>
                <div className="flex items-center gap-2 font-semibold text-foreground">
                  <span>{item.warehouseReceipt}</span>
                  <Badge variant="outline">{item.mineral}</Badge>
                  {item.releaseRestricted && (
                    <Badge variant="secondary" className="gap-1">
                      <Lock className="h-3 w-3" /> Release Restricted
                    </Badge>
                  )}
                </div>
                <div className="mt-1 text-xs text-muted-foreground">
                  {item.tonnage.toLocaleString()} MT · {item.location} · Valuation USD{" "}
                  {item.valuationUsd.toLocaleString()}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  size="sm"
                  variant={item.allocatedFacilityId ? "outline" : "default"}
                  onClick={() => {
                    const res = allocateCollateral(item.id, "FAC-2026-205");
                    if (!res.ok) toast.error(res.error);
                    else toast.success(`Allocated ${item.warehouseReceipt} to FAC-2026-205.`);
                  }}
                >
                  {item.allocatedFacilityId
                    ? `Pledged (${item.allocatedFacilityId}) — Test Duplicate Block`
                    : "Allocate to Facility"}
                </Button>
              </div>
            </div>
          ))}
        </TabsContent>

        <TabsContent value="escrow">
          <p className="mb-5 text-xs text-muted-foreground">
            Beldium does not hold customer funds. Settlement references are practice records, not
            payment instructions.
          </p>
          {FINANCE_WORKSPACES.filter((item) =>
            ["disbursements", "escrow-records", "insurance"].includes(item.id),
          ).map((item) => (
            <RecordWorkspace key={`${scope}/${item.id}`} scope={scope} section={item} />
          ))}
        </TabsContent>

        <TabsContent value="compliance" className="space-y-3">
          {instConditions.length === 0 ? (
            <div className="rounded-xl border border-border bg-card p-6 text-sm text-muted-foreground">
              No open conditional approval requirements for this institution.
            </div>
          ) : (
            instConditions.map((cond) => (
              <div
                key={cond.id}
                className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border bg-card p-4"
              >
                <div>
                  <div className="flex items-center gap-2 font-semibold text-foreground">
                    {cond.status === "Resolved" ? (
                      <CheckCircle2 className="h-4 w-4 text-success-foreground" />
                    ) : (
                      <ShieldAlert className="h-4 w-4 text-warning-foreground" />
                    )}
                    <span>{cond.title}</span>
                    <Badge variant="outline">{cond.status}</Badge>
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">{cond.requirement}</p>
                  {cond.resubmittedDoc && (
                    <p className="mt-1 text-xs text-link">Submitted: {cond.resubmittedDoc}</p>
                  )}
                </div>
                <ConditionEvidence condition={cond} />
              </div>
            ))
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
