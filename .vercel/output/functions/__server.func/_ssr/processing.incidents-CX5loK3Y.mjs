import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { b as Siren, t as X } from "../_libs/lucide-react.mjs";
import { _ as useAppState, a as Panel, c as RegisterState, f as StatCard, g as statusTone, i as PageHeader, s as Pill } from "./store-CaqYDyqU.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/processing.incidents-CX5loK3Y.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var FILTERS = [
	"All",
	"Reported",
	"Under Investigation",
	"Closed"
];
function IncidentsPage() {
	const { incidents, isLoading, error } = useAppState();
	const [filter, setFilter] = import_react.useState("All");
	const [open, setOpen] = import_react.useState(null);
	const rows = incidents.filter((i) => filter === "All" || i.status === filter);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			eyebrow: "Regulatory oversight",
			title: "Incident register",
			description: "Health, safety and environmental incidents self-reported by operators or raised by inspectors. Oversight reviews investigation quality; corrective actions are tracked as non-conformities."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					label: "Open investigations",
					value: incidents.filter((i) => i.status === "Under Investigation").length,
					tone: "warning",
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Siren, { className: "size-4" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					label: "Severe incidents (YTD)",
					value: incidents.filter((i) => i.severity === "Severe").length,
					tone: "danger"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					label: "Closed with actions",
					value: incidents.filter((i) => i.status === "Closed").length,
					tone: "success"
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex flex-wrap gap-1.5 border-b border-border px-5 py-4",
			children: FILTERS.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				onClick: () => setFilter(f),
				className: cn("rounded-full border px-3 py-1.5 text-xs font-medium", filter === f ? "border-primary bg-primary text-primary-foreground" : "border-border hover:bg-accent"),
				children: f
			}, f))
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "divide-y divide-border",
			children: rows.map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				onClick: () => setOpen(i),
				className: "block w-full px-5 py-4 text-left hover:bg-accent/60",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-medium",
								children: i.type
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
								tone: statusTone(i.severity),
								children: i.severity
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
								tone: statusTone(i.status),
								children: i.status
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "ml-auto text-[11px] text-muted-foreground",
								children: i.reported
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-xs text-muted-foreground",
						children: i.summary
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-0.5 text-[11px] text-muted-foreground",
						children: [
							i.id,
							" · ",
							i.facility,
							" · ",
							i.state,
							" State"
						]
					})
				]
			}, i.id))
		})] }),
		open ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "fixed inset-0 z-50 flex items-center justify-center p-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute inset-0 bg-primary/45 backdrop-blur-sm",
				onClick: () => setOpen(null)
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative w-full max-w-xl rounded-3xl border border-border bg-card p-6 shadow-[0_30px_80px_-30px_rgba(16,30,61,0.7)]",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-4 flex items-start justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-base font-semibold",
							children: open.type
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-muted-foreground",
							children: [
								open.id,
								" · ",
								open.facility,
								" · ",
								open.state,
								" State"
							]
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setOpen(null),
							className: "rounded-lg p-1 hover:bg-accent",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "rounded-xl bg-muted/60 px-3 py-2 text-xs",
						children: open.summary
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 space-y-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[10px] tracking-wide text-muted-foreground uppercase",
							children: "Investigation timeline"
						}), [
							{
								at: open.reported,
								label: "Incident reported by operator"
							},
							{
								at: open.reported,
								label: "Notified to compliance partner and oversight"
							},
							{
								at: open.status === "Closed" ? "Closed" : "In progress",
								label: open.status === "Closed" ? "Root-cause report accepted, corrective actions verified" : "Root-cause analysis under review"
							}
						].map((s, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "mt-1 size-2 shrink-0 rounded-full bg-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-medium",
								children: s.label
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-muted-foreground",
								children: s.at
							})] })]
						}, idx))]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 rounded-xl bg-secondary/50 px-3 py-2 text-[11px] text-secondary-foreground",
						children: "Oversight may comment and request further information. Closing an incident is a compliance-partner action."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4 flex justify-end",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setOpen(null),
							className: "rounded-xl bg-primary px-4 py-2 text-xs font-medium text-primary-foreground",
							children: "Close"
						})
					}),
					rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RegisterState, {
						isLoading,
						error,
						empty: {
							title: "No incidents reported",
							body: "Reportable events at registered facilities appear here."
						}
					}) : null
				]
			})]
		}) : null
	] });
}
//#endregion
export { IncidentsPage as component };
