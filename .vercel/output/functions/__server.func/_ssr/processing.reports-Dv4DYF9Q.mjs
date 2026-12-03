import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { At as FileText, Gt as Download, st as LoaderCircle, t as X } from "../_libs/lucide-react.mjs";
import { _ as useAppState, a as Panel, i as PageHeader, o as PanelHeader, s as Pill } from "./store-CaqYDyqU.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/processing.reports-Dv4DYF9Q.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var KINDS = [
	{
		value: "national_compliance",
		label: "National compliance summary"
	},
	{
		value: "environmental_exceedances",
		label: "Environmental exceedance summary"
	},
	{
		value: "inspection_programme",
		label: "Inspection programme review"
	},
	{
		value: "non_conformity_register",
		label: "Non-conformity register"
	}
];
var PERIODS = [
	{
		value: "last_month",
		label: "Last month"
	},
	{
		value: "last_quarter",
		label: "Last quarter"
	},
	{
		value: "year_to_date",
		label: "Year to date"
	},
	{
		value: "all_time",
		label: "All time"
	}
];
function ReportsPage() {
	const { reports, regionalCompliance, kpiTrend, generateReport, capabilities } = useAppState();
	const scopes = import_react.useMemo(() => ["All regions", ...regionalCompliance.map((r) => r.region)], [regionalCompliance]);
	const [scope, setScope] = import_react.useState("All regions");
	const [kind, setKind] = import_react.useState(KINDS[0].value);
	const [period, setPeriod] = import_react.useState("last_quarter");
	const [preview, setPreview] = import_react.useState(null);
	const [compiling, setCompiling] = import_react.useState(false);
	const [compiled, setCompiled] = import_react.useState(null);
	const [failure, setFailure] = import_react.useState(null);
	const compile = () => {
		setCompiling(true);
		setFailure(null);
		setCompiled(null);
		generateReport({
			kind,
			scope,
			period
		}).then(setCompiled).catch((cause) => setFailure(cause.message)).finally(() => setCompiling(false));
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			eyebrow: "Regulatory oversight",
			title: "Reports & analytics",
			description: "Assemble oversight reporting packs from the compliance record. Reports are read-only extracts; they do not alter processor standing."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid grid-cols-[minmax(0,1fr)] gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
				className: "min-w-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelHeader, {
					title: "Generate report",
					subtitle: "Composed from current compliance data"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4 px-5 py-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Report type",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								value: kind,
								onChange: (e) => setKind(e.target.value),
								className: "w-full min-w-0 rounded-xl border border-border bg-muted/50 px-3 py-2 text-sm outline-none focus:border-ring",
								children: KINDS.map((k) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: k.value,
									children: k.label
								}, k.value))
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Scope",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-wrap gap-1.5",
								children: scopes.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: () => setScope(s),
									className: cn("rounded-full border px-3 py-1.5 text-xs font-medium", scope === s ? "border-primary bg-primary text-primary-foreground" : "border-border hover:bg-accent"),
									children: s
								}, s))
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Period",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-wrap gap-1.5",
								children: PERIODS.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: () => setPeriod(p.value),
									className: cn("rounded-full border px-3 py-1.5 text-xs font-medium", period === p.value ? "border-primary bg-primary text-primary-foreground" : "border-border hover:bg-accent"),
									children: p.label
								}, p.value))
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: compile,
							disabled: compiling || !capabilities?.can_read_register,
							title: capabilities?.can_read_register ? "Compile this report from the register" : "Only the compliance desk and regulators can compile reports.",
							className: "inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground disabled:opacity-40",
							children: [compiling ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "size-4" }), compiling ? "Compiling…" : "Generate report"]
						}),
						failure ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "rounded-2xl border border-destructive/50 bg-destructive/10 px-4 py-3 text-[11px] text-destructive-foreground",
							children: failure
						}) : null,
						compiled ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl border border-border bg-success/25 px-4 py-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-medium",
									children: "Report ready"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-0.5 text-[11px] text-muted-foreground",
									children: [
										compiled.id,
										" · ",
										compiled.title,
										" · ",
										compiled.period,
										" · ",
										compiled.pages,
										" ",
										compiled.pages === 1 ? "page" : "pages"
									]
								}),
								compiled.fileUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: compiled.fileUrl,
									target: "_blank",
									rel: "noreferrer",
									className: "mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:underline",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "size-3.5" }), " Download PDF"]
								}) : null
							]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "rounded-2xl border border-border bg-muted/50 px-4 py-3 text-[11px] text-muted-foreground",
							children: "A report is a point-in-time extract: its figures are those held when it is compiled, and are not restated afterwards. Generating again produces a new document rather than updating this one."
						})
					]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelHeader, {
					title: "Report library",
					subtitle: "Previously published packs"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "divide-y divide-border",
					children: reports.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => setPreview(r),
						className: "flex w-full items-center gap-3 px-5 py-4 text-left hover:bg-accent/60",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "flex size-9 items-center justify-center rounded-xl bg-secondary text-secondary-foreground",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "size-4" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "truncate text-sm font-medium",
									children: r.title
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] text-muted-foreground",
									children: [
										r.id,
										" · ",
										r.period,
										" · generated ",
										r.generated,
										" · ",
										r.pages,
										" pages"
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
								tone: "neutral",
								children: r.scope
							})
						]
					}, r.id))
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelHeader, {
						title: "Trend snapshot",
						subtitle: "Approvals vs non-conformities by month"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-end gap-4 px-5 py-6",
						children: kpiTrend.map((k) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-1 flex-col items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex h-28 w-full items-end justify-center gap-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-4 rounded-t-md bg-primary",
									style: { height: `${k.approvals / 20 * 100}%` }
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-4 rounded-t-md bg-warning",
									style: { height: `${k.nonconformities / 20 * 100}%` }
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[11px] text-muted-foreground",
								children: k.month
							})]
						}, k.month))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-4 border-t border-border px-5 py-3 text-[11px] text-muted-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-2 rounded-full bg-primary" }), " Approvals"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-2 rounded-full bg-warning" }), " Non-conformities"]
						})]
					})
				] })]
			})]
		}),
		preview ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "fixed inset-0 z-50 flex items-center justify-center p-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute inset-0 bg-primary/45 backdrop-blur-sm",
				onClick: () => setPreview(null)
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative w-full max-w-lg rounded-3xl border border-border bg-card p-6 shadow-[0_30px_80px_-30px_rgba(16,30,61,0.7)]",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-4 flex items-start justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-base font-semibold",
							children: preview.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-muted-foreground",
							children: [
								preview.id,
								" · ",
								preview.scope
							]
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setPreview(null),
							className: "rounded-lg p-1 hover:bg-accent",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex h-56 items-center justify-center rounded-2xl border border-dashed border-border bg-muted/50 text-center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "mx-auto size-8 text-muted-foreground" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-xs font-medium",
								children: "Document preview"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[11px] text-muted-foreground",
								children: [
									preview.pages,
									" ",
									preview.pages === 1 ? "page" : "pages",
									" · ",
									preview.period
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-[11px] text-muted-foreground",
								children: preview.fileUrl ? "Download to open the document." : "No document was stored."
							})
						] })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 flex justify-end gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setPreview(null),
							className: "rounded-xl border border-border px-4 py-2 text-xs font-medium",
							children: "Close"
						}), preview.fileUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: preview.fileUrl,
							target: "_blank",
							rel: "noreferrer",
							className: "inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-xs font-medium text-primary-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "size-3.5" }), " Download"]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							title: "No document was stored for this report.",
							className: "inline-flex cursor-not-allowed items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-xs font-medium text-primary-foreground opacity-40",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "size-3.5" }), " No file stored"]
						})]
					})
				]
			})]
		}) : null
	] });
}
function Field({ label, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "mb-1.5 text-[10px] tracking-wide text-muted-foreground uppercase",
		children: label
	}), children] });
}
//#endregion
export { ReportsPage as component };
