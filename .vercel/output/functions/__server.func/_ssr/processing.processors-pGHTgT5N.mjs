import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { b as Link, g as Outlet, p as useRouterState } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { O as Search, Vt as Factory } from "../_libs/lucide-react.mjs";
import { _ as useAppState, a as Panel, c as RegisterState, d as ScoreBar, g as statusTone, i as PageHeader, m as processingTypeLabel, s as Pill } from "./store-CaqYDyqU.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/processing.processors-pGHTgT5N.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ProcessorsLayout() {
	if (useRouterState({ select: (s) => s.location.pathname }) !== "/processing/processors") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProcessorsList, {});
}
var STATUSES = [
	"All",
	"Approved",
	"Conditional",
	"Under Review",
	"Suspended"
];
function ProcessorsList() {
	const { processors, isLoading, error } = useAppState();
	const [status, setStatus] = import_react.useState("All");
	const [q, setQ] = import_react.useState("");
	const rows = processors.filter((p) => (status === "All" || p.status === status) && `${p.name} ${p.rcNumber} ${p.state}`.toLowerCase().includes(q.toLowerCase()));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		eyebrow: "Regulatory oversight",
		title: "Registered processors & facilities",
		description: "National register of licensed processing operators. Oversight is read-only: standing changes are effected by the Beldium compliance partner."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-center gap-3 border-b border-border px-5 py-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative min-w-56 flex-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					value: q,
					onChange: (e) => setQ(e.target.value),
					placeholder: "Search processor, RC number or State",
					className: "w-full rounded-xl border border-border bg-muted/50 py-2 pr-3 pl-9 text-sm outline-none focus:border-ring"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-wrap gap-1.5",
				children: STATUSES.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: () => setStatus(s),
					className: cn("rounded-full border px-3 py-1.5 text-xs font-medium", status === s ? "border-primary bg-primary text-primary-foreground" : "border-border hover:bg-accent"),
					children: s
				}, s))
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "divide-y divide-border md:hidden",
			children: rows.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/processing/processors/$id",
				params: { id: p.id },
				className: "block px-4 py-4 hover:bg-accent/50",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "flex items-center gap-2 text-sm font-medium",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Factory, { className: "size-3.5 shrink-0 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "truncate",
									children: p.name
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "pl-5 text-[11px] text-muted-foreground",
								children: p.rcNumber
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
							tone: statusTone(p.status),
							children: p.status
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-2 text-xs text-muted-foreground",
						children: [
							processingTypeLabel(p.processingType),
							" · ",
							p.lga,
							" LGA, ",
							p.state,
							" State"
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mb-1 text-[10px] text-muted-foreground",
							children: [
								p.complianceScore,
								"% compliance · ",
								p.facilities,
								" ",
								p.facilities === 1 ? "facility" : "facilities",
								" · ",
								p.openNCs,
								" open"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScoreBar, {
							value: p.complianceScore,
							tone: p.complianceScore >= 80 ? "success" : p.complianceScore >= 60 ? "warning" : "danger"
						})]
					})
				]
			}, p.id))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "hidden overflow-x-auto md:block",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
				className: "w-full min-w-[940px] text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
					className: "border-b border-border text-left text-[11px] tracking-wide text-muted-foreground uppercase",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-5 py-3 font-medium",
							children: "Processor"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-5 py-3 font-medium",
							children: "Processing type"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-5 py-3 font-medium",
							children: "Location"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-5 py-3 font-medium",
							children: "Facilities"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-5 py-3 font-medium",
							children: "Compliance score"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-5 py-3 font-medium",
							children: "Open NCs"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-5 py-3 font-medium",
							children: "Standing"
						})
					]
				}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
					className: "divide-y divide-border",
					children: rows.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
						className: "hover:bg-accent/50",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
								className: "px-5 py-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/processing/processors/$id",
									params: { id: p.id },
									className: "flex items-center gap-2 font-medium hover:underline",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Factory, { className: "size-3.5 text-muted-foreground" }), p.name]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "pl-5 text-[11px] text-muted-foreground",
									children: [
										p.rcNumber,
										" · TIN ",
										p.tin
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-5 py-4 text-xs",
								children: processingTypeLabel(p.processingType)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
								className: "px-5 py-4 text-xs",
								children: [
									p.lga,
									" LGA",
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[11px] text-muted-foreground",
										children: [p.state, " State"]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-5 py-4 text-xs",
								children: p.facilities
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-5 py-4",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "w-28",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mb-1 text-[10px] text-muted-foreground",
										children: [p.complianceScore, "%"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScoreBar, {
										value: p.complianceScore,
										tone: p.complianceScore >= 80 ? "success" : p.complianceScore >= 60 ? "warning" : "danger"
									})]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-5 py-4 text-xs",
								children: p.openNCs
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-5 py-4",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
									tone: statusTone(p.status),
									children: p.status
								})
							})
						]
					}, p.id))
				})]
			})
		}),
		rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RegisterState, {
			isLoading,
			error,
			empty: {
				title: "No processors on the register",
				body: "A processor joins the register once its application has been decided."
			}
		}) : null
	] })] });
}
//#endregion
export { ProcessorsLayout as component };
