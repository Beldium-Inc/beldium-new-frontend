import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { En as ArrowRight, G as PackageCheck, Tt as FlaskConical, mt as Info, u as Truck, yn as Boxes } from "../_libs/lucide-react.mjs";
import { _ as useAppState, a as Panel, c as RegisterState, g as statusTone, i as PageHeader, o as PanelHeader, s as Pill } from "./store-CaqYDyqU.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/processing.traceability-DD4He1tu.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function TraceabilityPage() {
	const { traceRuns, isLoading, error } = useAppState();
	const [selected, setSelected] = import_react.useState(null);
	const run = traceRuns.find((r) => r.runId === selected) ?? traceRuns[0];
	if (!run) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RegisterState, {
		isLoading,
		error,
		empty: {
			title: "No production runs recorded",
			body: "Runs appear here once a processor logs an input batch through to its output batch."
		}
	}) });
	const stages = [
		{
			icon: Truck,
			label: "Input batch",
			id: run.inputBatch,
			lines: [run.inputSource, run.inputMass]
		},
		{
			icon: Boxes,
			label: "Production run",
			id: run.runId,
			lines: [run.process, `${run.started} → ${run.completed}`]
		},
		{
			icon: PackageCheck,
			label: "Output batch",
			id: run.outputBatch,
			lines: [run.outputMass, `Yield ${run.yield}`]
		},
		{
			icon: FlaskConical,
			label: "Post-process quality",
			id: run.qc.verdict,
			lines: [run.qc.assay, run.qc.lab]
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			eyebrow: "Operational context",
			title: "Beldium Batch traceability",
			description: "Production traceability is shown here as operational context. It is not part of the compliance assessment itself, the compliance layer draws on it only to confirm that batch records and reconciliation controls are being maintained."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-start gap-3 rounded-2xl border border-secondary bg-secondary/40 px-4 py-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "mt-0.5 size-4 shrink-0 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-xs text-secondary-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-semibold",
					children: "Context, not control."
				}), " Compliance decisions are made against the ten evidence sections. Batch records are referenced during Operational Controls review and during physical inspection reconciliation."]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex flex-wrap gap-2",
			children: traceRuns.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				onClick: () => setSelected(r.runId),
				className: cn("rounded-2xl border px-4 py-2.5 text-left text-xs", selected === r.runId ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:bg-accent"),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-semibold",
					children: r.runId
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: cn("text-[11px]", selected === r.runId ? "opacity-75" : "text-muted-foreground"),
					children: r.facility
				})]
			}, r.runId))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelHeader, {
				title: `${run.runId}: chain of custody`,
				subtitle: run.facility,
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Boxes, { className: "size-4" }),
				action: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Pill, {
					tone: statusTone(run.qc.verdict),
					children: ["QC ", run.qc.verdict]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-4 p-5 lg:grid-cols-4",
				children: stages.map((s, i) => {
					const Icon = s.icon;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative rounded-2xl border border-border p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "flex size-9 items-center justify-center rounded-xl bg-accent text-primary",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-4" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-[10px] tracking-wide text-muted-foreground uppercase",
								children: s.label
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-0.5 text-sm font-semibold break-all",
								children: s.id
							}),
							s.lines.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-[11px] text-muted-foreground",
								children: l
							}, l)),
							i < stages.length - 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "absolute top-1/2 -right-3 hidden size-4 -translate-y-1/2 text-muted-foreground lg:block" }) : null
						]
					}, s.label);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 border-t border-border p-5 sm:grid-cols-2 lg:grid-cols-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, {
						k: "Mass balance",
						v: `${run.inputMass} in → ${run.outputMass} out`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, {
						k: "Recovery / yield",
						v: run.yield
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, {
						k: "Moisture",
						v: run.qc.moisture
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, {
						k: "Retention sample",
						v: "Held, 90 days"
					})
				]
			})
		] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelHeader, {
			title: "All production runs",
			subtitle: "Last 30 days across monitored facilities"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "overflow-x-auto",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
				className: "w-full min-w-[820px] text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
					className: "border-b border-border text-left text-[11px] tracking-wide text-muted-foreground uppercase",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-5 py-3 font-medium",
							children: "Run"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-5 py-3 font-medium",
							children: "Input batch"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-5 py-3 font-medium",
							children: "Output batch"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-5 py-3 font-medium",
							children: "Facility"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-5 py-3 font-medium",
							children: "Yield"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-5 py-3 font-medium",
							children: "QC"
						})
					]
				}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
					className: "divide-y divide-border",
					children: traceRuns.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
						className: "hover:bg-accent/50",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-5 py-3 text-xs font-medium",
								children: r.runId
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-5 py-3 text-xs",
								children: r.inputBatch
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-5 py-3 text-xs",
								children: r.outputBatch
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-5 py-3 text-xs",
								children: r.facility
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-5 py-3 text-xs",
								children: r.yield
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-5 py-3",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
									tone: statusTone(r.qc.verdict),
									children: r.qc.verdict
								})
							})
						]
					}, r.runId))
				})]
			})
		})] })
	] });
}
function Cell({ k, v }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-xl bg-muted/60 px-3 py-2.5",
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
export { TraceabilityPage as component };
