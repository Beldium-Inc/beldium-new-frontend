import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { u as useStore } from "./store-uSGHYJwz.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { Jt as Clock, St as Funnel, d as TriangleAlert, x as Ship } from "../_libs/lucide-react.mjs";
import { t as AppShell } from "./AppShell-CRLYGzcs.mjs";
import { a as Panel, c as Stat, n as DisclaimerNote, o as Pill, t as ApplicationStatusPill } from "./ui-kit-CtS9WLHF.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/export.queue-BSZCTqtM.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var FILTERS = [
	{
		id: "all",
		label: "All open"
	},
	{
		id: "submitted",
		label: "Submitted"
	},
	{
		id: "under_review",
		label: "Under review"
	},
	{
		id: "awaiting_information",
		label: "Awaiting information"
	},
	{
		id: "decided",
		label: "Decided"
	}
];
var DECIDED = /* @__PURE__ */ new Set([
	"approved",
	"conditionally_approved",
	"rejected"
]);
function ExporterRow({ id, exporters }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: exporters.find((e) => e.id === id)?.name ?? "-" });
}
function QueuePage() {
	const { state } = useStore();
	const [filter, setFilter] = import_react.useState("all");
	const open = state.applications.filter((a) => !DECIDED.has(a.status));
	const highRisk = state.applications.filter((a) => a.risk.risk_band === "high");
	const pendingDocs = state.documents.filter((d) => d.status === "pending");
	const rows = state.applications.filter((a) => {
		if (filter === "decided") return DECIDED.has(a.status);
		if (DECIDED.has(a.status)) return false;
		if (filter === "all") return true;
		return a.status === filter;
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, {
		title: "Review queue",
		subtitle: "Exporter admission applications awaiting compliance verification",
		actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Pill, {
			tone: "info",
			children: [open.length, " open"]
		}),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 sm:grid-cols-2 xl:grid-cols-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						label: "Open reviews",
						value: open.length,
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ship, { className: "size-4" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						label: "High risk",
						value: highRisk.length,
						tone: "danger",
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "size-4" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						label: "Documents pending",
						value: pendingDocs.length,
						hint: "Awaiting operator action",
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "size-4" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						label: "Exporters",
						value: state.exporters.length
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				title: "Work queue",
				description: "Every exporter admission application.",
				actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Funnel, { className: "size-3.5 text-muted-foreground" }), FILTERS.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => setFilter(f.id),
						className: cn("rounded-full border px-3 py-1 text-xs font-medium transition-colors", filter === f.id ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-muted-foreground hover:border-primary/40"),
						children: f.label
					}, f.id))]
				}),
				bodyClassName: "p-0",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "divide-y divide-border",
					children: [rows.map((a) => {
						const verified = state.documents.filter((d) => d.application === a.id && d.status === "verified").length;
						const total = state.documents.filter((d) => d.application === a.id).length;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/export/exporters/$id",
							params: { id: a.exporter },
							className: "flex flex-col gap-3 px-5 py-4 transition-colors hover:bg-secondary/60 lg:flex-row lg:items-center lg:justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-display text-sm font-semibold",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExporterRow, {
												id: a.exporter,
												exporters: state.exporters
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ApplicationStatusPill, { status: a.status }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Pill, {
											tone: a.risk.risk_band === "high" ? "danger" : a.risk.risk_band === "medium" ? "warning" : "success",
											children: [
												"Risk ",
												a.risk.compliance_score,
												" · ",
												a.risk.risk_band
											]
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-0.5 text-xs text-muted-foreground",
									children: [
										a.progress.complete,
										"/",
										a.progress.total,
										" domains complete · submitted",
										" ",
										a.submitted_at ?? "-"
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex shrink-0 items-center gap-6",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-right",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted-foreground",
										children: "Documents"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-sm font-semibold",
										children: [
											verified,
											"/",
											total,
											" verified"
										]
									})]
								})
							})]
						}, a.id);
					}), rows.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "px-5 py-10 text-center text-sm text-muted-foreground",
						children: "No applications match this filter."
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DisclaimerNote, {})
		]
	});
}
//#endregion
export { QueuePage as component };
