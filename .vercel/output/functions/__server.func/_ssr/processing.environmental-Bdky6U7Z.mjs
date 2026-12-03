import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { t as X, ut as Leaf } from "../_libs/lucide-react.mjs";
import { _ as useAppState, a as Panel, c as RegisterState, f as StatCard, g as statusTone, i as PageHeader, s as Pill } from "./store-CaqYDyqU.mjs";
import { t as Route } from "./processing.environmental-Cmb6C6U3.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/processing.environmental-Bdky6U7Z.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function EnvironmentalPage() {
	const { envAlerts, setAlertStatus, capabilities, isLoading, error } = useAppState();
	const [busy, setBusy] = import_react.useState(false);
	const canAct = capabilities?.audience === "operator" || capabilities?.audience === "regulator";
	const [filter, setFilter] = import_react.useState("All");
	const { ref } = Route.useSearch();
	const [detail, setDetail] = import_react.useState(null);
	import_react.useEffect(() => {
		if (!ref) return;
		const match = envAlerts.find((a) => a.id === ref);
		if (match) setDetail(match);
	}, [ref, envAlerts]);
	const rows = envAlerts.filter((a) => filter === "All" || a.status === filter);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			eyebrow: "Regulatory oversight",
			title: "Environmental alerts",
			description: "Automated exceedance detection from facility monitoring submissions and third-party sampling. Oversight can acknowledge and escalate; remediation is directed through the compliance partner."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					label: "Open exceedances",
					value: envAlerts.filter((a) => a.status === "Open").length,
					tone: "danger",
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Leaf, { className: "size-4" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					label: "Critical severity",
					value: envAlerts.filter((a) => a.severity === "Critical").length,
					tone: "warning"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					label: "Resolved this quarter",
					value: envAlerts.filter((a) => a.status === "Resolved").length,
					tone: "success"
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex flex-wrap gap-1.5 border-b border-border px-5 py-4",
			children: [
				"All",
				"Open",
				"Acknowledged",
				"Resolved"
			].map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				onClick: () => setFilter(f),
				className: cn("rounded-full border px-3 py-1.5 text-xs font-medium", filter === f ? "border-primary bg-primary text-primary-foreground" : "border-border hover:bg-accent"),
				children: f
			}, f))
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "divide-y divide-border",
			children: rows.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				onClick: () => setDetail(a),
				className: "flex w-full flex-wrap items-center gap-3 px-5 py-4 text-left hover:bg-accent/60",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0 flex-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-medium",
								children: a.parameter
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
								tone: statusTone(a.severity),
								children: a.severity
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
								tone: statusTone(a.status),
								children: a.status
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-0.5 text-[11px] text-muted-foreground",
						children: [
							a.id,
							" · ",
							a.facility,
							" · ",
							a.state,
							" State · detected ",
							a.detected
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-right",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-semibold text-destructive-foreground",
						children: a.reading
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-[11px] text-muted-foreground",
						children: ["limit ", a.threshold]
					})]
				})]
			}, a.id))
		})] }),
		detail ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "fixed inset-0 z-50 flex items-center justify-center p-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute inset-0 bg-primary/45 backdrop-blur-sm",
				onClick: () => setDetail(null)
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative w-full max-w-lg rounded-3xl border border-border bg-card p-6 shadow-[0_30px_80px_-30px_rgba(16,30,61,0.7)]",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-4 flex items-start justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-base font-semibold",
							children: detail.parameter
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-muted-foreground",
							children: [
								detail.id,
								" · ",
								detail.facility
							]
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setDetail(null),
							className: "rounded-lg p-1 hover:bg-accent",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-3 sm:grid-cols-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
								k: "Reading",
								v: detail.reading
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
								k: "Regulatory threshold",
								v: detail.threshold
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
								k: "Detected",
								v: detail.detected
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
								k: "State",
								v: `${detail.state} State`
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 rounded-xl bg-secondary/50 px-3 py-2 text-[11px] text-secondary-foreground",
						children: "Oversight actions available: acknowledge alert, request compliance partner follow-up, include in regional brief. Enforcement and facility-level directives are outside this role."
					}),
					canAct ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 flex flex-wrap justify-end gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							disabled: busy || detail.status !== "Open",
							onClick: () => {
								setBusy(true);
								setAlertStatus(detail.id, "acknowledged").then(() => setDetail(null)).catch((cause) => window.alert(cause.message)).finally(() => setBusy(false));
							},
							className: "rounded-xl border border-border px-4 py-2 text-xs font-medium hover:bg-accent disabled:opacity-40",
							children: detail.status === "Open" ? "Acknowledge" : "Acknowledged"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							disabled: busy || detail.status === "Resolved",
							onClick: () => {
								setBusy(true);
								setAlertStatus(detail.id, "resolved", "Exceedance closed out by the oversight desk.").then(() => setDetail(null)).catch((cause) => window.alert(cause.message)).finally(() => setBusy(false));
							},
							className: "rounded-xl bg-primary px-4 py-2 text-xs font-medium text-primary-foreground disabled:opacity-40",
							children: detail.status === "Resolved" ? "Resolved" : "Mark resolved"
						})]
					}) : null,
					rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RegisterState, {
						isLoading,
						error,
						empty: {
							title: "No environmental exceedances",
							body: "Alerts appear here when a monitored parameter crosses its permitted threshold."
						}
					}) : null
				]
			})]
		}) : null
	] });
}
function Box({ k, v }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-xl bg-muted/60 px-3 py-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-[10px] tracking-wide text-muted-foreground uppercase",
			children: k
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-0.5 text-xs font-medium",
			children: v
		})]
	});
}
//#endregion
export { EnvironmentalPage as component };
