import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { O as Search } from "../_libs/lucide-react.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { c as useDemo, i as fmtDate, s as fmtUsd } from "./store-YsM4WZo5.mjs";
import { i as SectionCard, r as Metric, t as AppShell } from "./AppShell-DV89S7qu.mjs";
import { t as StatusBadge } from "./StatusBadge-D5eSpUIF.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/marketplace.compliance.index-crf8rZaD.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var STATUSES = [
	"all",
	"pending",
	"under_review",
	"info_requested",
	"flagged",
	"escalated",
	"verified",
	"restricted",
	"rejected"
];
function ComplianceQueue() {
	const { state } = useDemo();
	const isOperator = state.role === "operator";
	const [q, setQ] = (0, import_react.useState)("");
	const [status, setStatus] = (0, import_react.useState)("all");
	const [type, setType] = (0, import_react.useState)("all");
	const own = [
		"APP-2041",
		"APP-2026",
		"APP-2029"
	];
	const scoped = isOperator ? state.applications : state.applications.filter((a) => state.role === "offtaker" ? a.id === "APP-2041" : state.role === "buyer" ? a.id === "APP-2026" : a.id === "APP-2029");
	const rows = (0, import_react.useMemo)(() => scoped.filter((a) => {
		return (!q || [
			a.entityName,
			a.id,
			a.country,
			a.type
		].join(" ").toLowerCase().includes(q.toLowerCase())) && (status === "all" || a.status === status) && (type === "all" || a.type === type);
	}), [
		scoped,
		q,
		status,
		type
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		title: isOperator ? "Compliance: partner application queue" : "My compliance standing",
		subtitle: isOperator ? "Search, filter and triage onboarding applications" : "Verification status, open items and approved trading limits",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-6",
			children: [isOperator && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 sm:grid-cols-2 xl:grid-cols-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
						label: "In queue",
						value: String(state.applications.length),
						hint: "All applicant types"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
						label: "Median risk score",
						value: String([...state.applications].sort((a, b) => a.riskScore - b.riskScore)[Math.floor(state.applications.length / 2)]?.riskScore ?? 0),
						hint: "Weighted model v3.2"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
						label: "High risk band",
						value: String(state.applications.filter((a) => a.riskBand === "High").length),
						tone: "danger",
						hint: "Enhanced due diligence"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
						label: "Approved monthly limits",
						value: fmtUsd(state.applications.reduce((s, a) => s + a.limits.approvedMonthlyUsd, 0)),
						tone: "success",
						hint: "Across verified partners"
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionCard, {
				title: isOperator ? "Applications" : "My applications",
				description: `${rows.length} record${rows.length === 1 ? "" : "s"}`,
				children: [
					isOperator && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-4 space-y-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative max-w-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									value: q,
									onChange: (e) => setQ(e.target.value),
									placeholder: "Search entity, ID or country",
									className: "pl-9"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-wrap gap-1.5",
								children: STATUSES.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
									active: status === s,
									onClick: () => setStatus(s),
									children: s === "all" ? "All statuses" : s.replace(/_/g, " ")
								}, s))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-wrap gap-1.5",
								children: [
									"all",
									"Buyer",
									"Offtaker",
									"OEM"
								].map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
									active: type === t,
									onClick: () => setType(t),
									children: t === "all" ? "All types" : t
								}, t))
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "-mx-5 overflow-x-auto px-5",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
							className: "w-full min-w-[820px] text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "border-b border-border text-left text-xs tracking-wide text-muted-foreground uppercase",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2 pr-4 font-medium",
										children: "Entity"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2 pr-4 font-medium",
										children: "Type"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2 pr-4 font-medium",
										children: "Jurisdiction"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2 pr-4 font-medium",
										children: "Submitted"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2 pr-4 font-medium",
										children: "Risk"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2 pr-4 font-medium",
										children: "Open NCs"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2 pr-4 font-medium",
										children: "Status"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { className: "py-2 font-medium" })
								]
							}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", { children: [rows.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "border-b border-border/70 last:border-0",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
										className: "py-3 pr-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-medium",
											children: a.entityName
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "block text-xs text-muted-foreground",
											children: a.id
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "py-3 pr-4",
										children: a.type
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "py-3 pr-4",
										children: a.jurisdiction
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "py-3 pr-4 whitespace-nowrap",
										children: fmtDate(a.submittedAt)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
										className: "py-3 pr-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-medium",
											children: a.riskScore
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-xs text-muted-foreground",
											children: [" / ", a.riskBand]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "py-3 pr-4",
										children: a.nonConformities.filter((n) => n.status !== "closed").length
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "py-3 pr-4",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: a.status })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "py-3 text-right",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
											to: "/marketplace/compliance/$id",
											params: { id: a.id },
											className: "text-sm font-medium text-primary hover:underline",
											children: isOperator ? "Review" : "View"
										})
									})
								]
							}, a.id)), rows.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								colSpan: 8,
								className: "py-8 text-center text-sm text-muted-foreground",
								children: "No applications match the current filters."
							}) })] })]
						})
					}),
					!isOperator && own.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-xs text-muted-foreground",
						children: "Partners only see their own onboarding record. The compliance desk sees the full queue."
					})
				]
			})]
		})
	});
}
function Chip({ active, onClick, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		onClick,
		className: cn("rounded-full border px-3 py-1 text-xs font-medium capitalize transition", active ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-muted-foreground hover:border-primary/40"),
		children
	});
}
//#endregion
export { ComplianceQueue as component };
