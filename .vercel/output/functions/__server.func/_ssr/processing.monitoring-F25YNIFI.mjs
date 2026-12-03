import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { f as TrendingUp, p as TrendingDown, xt as Gauge } from "../_libs/lucide-react.mjs";
import { _ as useAppState, a as Panel, d as ScoreBar, f as StatCard, g as statusTone, i as PageHeader, m as processingTypeLabel, o as PanelHeader, s as Pill } from "./store-CaqYDyqU.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/processing.monitoring-F25YNIFI.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var BANDS = [
	{
		label: "Compliant (80–100)",
		min: 80,
		tone: "success"
	},
	{
		label: "Watch (60–79)",
		min: 60,
		tone: "warning"
	},
	{
		label: "At risk (< 60)",
		min: 0,
		tone: "danger"
	}
];
function MonitoringPage() {
	const { processors, regionalCompliance, kpiTrend, totals } = useAppState();
	const onWatch = processors.filter((p) => p.complianceScore >= 60 && p.complianceScore < 80).length;
	const atRisk = processors.filter((p) => p.complianceScore < 60).length;
	const inspected = processors.filter((p) => p.lastInspection !== "-").length;
	const coverage = processors.length ? Math.round(inspected / processors.length * 100) : 0;
	const [region, setRegion] = import_react.useState("All regions");
	const regions = ["All regions", ...regionalCompliance.map((r) => r.region)];
	const banded = BANDS.map((b, i) => ({
		...b,
		items: processors.filter((p) => p.complianceScore >= b.min && (i === 0 || p.complianceScore < BANDS[i - 1].min))
	}));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			eyebrow: "Regulatory oversight",
			title: "Compliance monitoring",
			description: "Continuous view of processor standing. Scores blend documentary currency, inspection outcomes, environmental performance and open non-conformities.",
			actions: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-wrap gap-1.5",
				children: regions.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: () => setRegion(r),
					className: cn("rounded-full border px-3 py-1.5 text-xs font-medium", region === r ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:bg-accent"),
					children: r
				}, r))
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					label: "Mean national score",
					value: totals?.average_compliance_score ?? 0,
					hint: `Across ${processors.length} registered processors`,
					tone: "success",
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, { className: "size-4" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					label: "Facilities on watch",
					value: onWatch,
					hint: "Score 60–79",
					tone: "warning",
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gauge, { className: "size-4" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					label: "At-risk processors",
					value: atRisk,
					hint: "Score below 60",
					tone: "danger",
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingDown, { className: "size-4" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					label: "Inspection coverage",
					value: `${coverage}%`,
					hint: "Processors with a recorded site visit",
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gauge, { className: "size-4" })
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid gap-6 xl:grid-cols-3",
			children: banded.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelHeader, {
				title: b.label,
				subtitle: `${b.items.length} processors`
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "divide-y divide-border",
				children: [b.items.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/processing/processors/$id",
					params: { id: p.id },
					className: "block px-5 py-3 hover:bg-accent/60",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-medium",
								children: p.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
								tone: b.tone,
								children: p.complianceScore
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-0.5 text-[11px] text-muted-foreground",
							children: [
								p.state,
								" State · ",
								processingTypeLabel(p.processingType)
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScoreBar, {
								value: p.complianceScore,
								tone: b.tone
							})
						})
					]
				}, p.id)), b.items.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "px-5 py-8 text-center text-xs text-muted-foreground",
					children: "None in band."
				}) : null]
			})] }, b.label))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelHeader, {
			title: "Regional detail",
			subtitle: "Standing distribution and monitoring load"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "overflow-x-auto",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
				className: "w-full min-w-[760px] text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
					className: "border-b border-border text-left text-[11px] tracking-wide text-muted-foreground uppercase",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-5 py-3 font-medium",
							children: "Region"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-5 py-3 font-medium",
							children: "Processors"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-5 py-3 font-medium",
							children: "Compliant"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-5 py-3 font-medium",
							children: "Conditional"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-5 py-3 font-medium",
							children: "Suspended"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-5 py-3 font-medium",
							children: "Average score"
						})
					]
				}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
					className: "divide-y divide-border",
					children: regionalCompliance.filter((r) => region === "All regions" || r.region === region).map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
						className: "hover:bg-accent/50",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-5 py-3 text-xs font-medium",
								children: r.region
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-5 py-3 text-xs",
								children: r.processors
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-5 py-3 text-xs",
								children: r.compliant
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-5 py-3 text-xs",
								children: r.conditional
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-5 py-3 text-xs",
								children: r.suspended
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-5 py-3",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
									tone: statusTone(r.avgScore >= 78 ? "Approved" : r.avgScore >= 70 ? "Conditional" : "Suspended"),
									children: r.avgScore
								})
							})
						]
					}, r.region))
				})]
			})
		})] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelHeader, {
			title: "Monitoring workload",
			subtitle: "Inspections completed per month"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex items-end gap-4 px-5 py-6",
			children: kpiTrend.map((k) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-1 flex-col items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex h-28 w-full items-end justify-center",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-8 rounded-t-lg bg-primary",
						style: { height: `${k.inspections / 22 * 100}%` }
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-[11px] text-muted-foreground",
					children: k.month
				})]
			}, k.month))
		})] })
	] });
}
//#endregion
export { MonitoringPage as component };
