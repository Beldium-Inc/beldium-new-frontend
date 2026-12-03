import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { c as useDemo, s as fmtUsd } from "./store-YsM4WZo5.mjs";
import { i as SectionCard, n as DemoNote, r as Metric, t as AppShell } from "./AppShell-DV89S7qu.mjs";
import { t as StatusBadge } from "./StatusBadge-D5eSpUIF.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/marketplace.finance-EXig1eqb.js
var import_jsx_runtime = require_jsx_runtime();
var TOTAL = 6e8;
var BUYER = 1e8;
var REQUIRED = 5e8;
function Finance() {
	const { state, submitFinance } = useDemo();
	const rfq = state.rfqs.find((r) => r.status === "accepted") ?? state.rfqs[0];
	const existing = rfq.finance;
	const readiness = [
		{
			label: "Buyer/offtaker compliance verified",
			ok: true,
			note: "KYC pack accepted; limits approved."
		},
		{
			label: "Producers verified & aggregated",
			ok: rfq.allocations.length > 0,
			note: `${rfq.allocations.length} verified miners allocated.`
		},
		{
			label: "Transaction services confirmed",
			ok: Boolean(rfq.services?.confirmed),
			note: "Logistics, insurance, quality and finance stack locked."
		},
		{
			label: "Buyer contribution evidenced",
			ok: true,
			note: `${fmtUsd(BUYER)} cash confirmed by bank letter.`
		},
		{
			label: "Offtake contract executed",
			ok: rfq.status === "contracted",
			note: "Signed contract required before drawdown."
		},
		{
			label: "Insurance & security package",
			ok: Boolean(rfq.services?.insurance),
			note: "Marine cargo plus credit risk cover assigned to funder."
		}
	];
	const ready = readiness.filter((r) => r.ok).length;
	const pkg = {
		totalCommitmentUsd: TOTAL,
		buyerContributionUsd: BUYER,
		requiredUsd: REQUIRED,
		instrument: "Borrowing-base supply-chain facility with receivables assignment",
		tenorMonths: 18,
		status: existing?.status === "submitted" ? "in_review" : "submitted",
		readiness
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		title: "Finance",
		subtitle: `Programme funding for ${rfq.reference}`,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 sm:grid-cols-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
						label: "Total offtake commitment",
						value: fmtUsd(TOTAL),
						hint: "1,000,000 t at $600/t"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
						label: "Buyer contribution",
						value: fmtUsd(BUYER),
						hint: "Equity / cash margin",
						tone: "success"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
						label: "Financing required",
						value: fmtUsd(REQUIRED),
						hint: "Trade & supply-chain facility",
						tone: "warning"
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-6 xl:grid-cols-[1fr_380px]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
					title: "Financing readiness checks",
					description: `${ready} of ${readiness.length} conditions met`,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "space-y-3",
						children: readiness.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex items-start gap-3 rounded-md border border-border p-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `mt-1 size-2.5 shrink-0 rounded-full ${r.ok ? "bg-success" : "bg-warning"}` }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-medium",
									children: r.label
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted-foreground",
									children: r.note
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "ml-auto",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: r.ok ? "verified" : "pending" })
								})
							]
						}, r.label))
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionCard, {
					title: "Financing request",
					description: "Trade & supply-chain finance",
					actions: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: existing ? "under_review" : "pending" }),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
							className: "space-y-3 text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
									label: "Facility size",
									value: fmtUsd(REQUIRED)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
									label: "Structure",
									value: "Borrowing base + receivables assignment"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
									label: "Tenor",
									value: "18 months revolving"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
									label: "Security",
									value: "Cargo, insurance proceeds, offtake contract"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
									label: "Status",
									value: existing ? existing.status.replace(/_/g, " ") : "not started"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							className: "mt-4 w-full",
							onClick: () => {
								submitFinance(rfq.id, pkg);
								toast.success("Financing request submitted", { description: `${fmtUsd(REQUIRED)} routed to the Beldium funding panel for indicative terms.` });
							},
							children: existing ? "Resubmit to funding panel" : "Submit financing request"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DemoNote, { children: "Illustrative only: no lender is contacted and no funds move here." })
					]
				})]
			})]
		})
	});
}
function Row({ label, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center justify-between gap-3 border-b border-border pb-2 last:border-0",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
			className: "text-muted-foreground",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
			className: "text-right font-medium capitalize",
			children: value
		})]
	});
}
//#endregion
export { Finance as component };
