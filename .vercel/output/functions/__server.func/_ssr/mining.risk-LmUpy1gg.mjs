import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { i as useStore } from "./store-klygm7QU.mjs";
import { i as StatusChip, n as RiskChip, r as ScorePill } from "./chips-Bi7SYxYa.mjs";
import { a as PageHeader, i as KpiCard, o as Panel } from "./primitives-7svkKvkz.mjs";
import { l as useListFilters, n as ListToolbar, s as matchesFilters, t as ListState } from "./listkit-pJapplLv.mjs";
import { a as TableHeader, i as TableHead, n as TableBody, o as TableRow, r as TableCell, t as Table } from "./table-C0WYWEQX.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/mining.risk-LmUpy1gg.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var RISK_ORDER = {
	High: 0,
	Medium: 1,
	Low: 2
};
/** The three weakest scoring factors, worst first. */
function weakest(site) {
	return [...site.scoreFactors].sort((a, b) => a.score - b.score).slice(0, 3);
}
function RiskPage() {
	const { sites, isLoading, error } = useStore();
	const [filters, setFilters] = useListFilters();
	const [sort, setSort] = (0, import_react.useState)("risk");
	const rows = sites.filter((s) => matchesFilters(filters, { status: `${s.risk}` }, [
		s.name,
		s.code,
		s.mineral,
		s.state,
		...s.riskReasons
	])).sort((a, b) => sort === "risk" ? RISK_ORDER[a.risk] - RISK_ORDER[b.risk] || a.complianceScore - b.complianceScore : a.complianceScore - b.complianceScore);
	const band = (r) => sites.filter((s) => s.risk === r).length;
	const average = sites.length ? Math.round(sites.reduce((sum, s) => sum + s.complianceScore, 0) / sites.length) : 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			eyebrow: "Assurance",
			title: "Risk",
			description: "Every site ranked by risk band and compliance score, with the reasons and weakest factors behind each score."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KpiCard, {
					label: "High risk",
					value: band("High"),
					tone: "danger"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KpiCard, {
					label: "Medium risk",
					value: band("Medium"),
					tone: "warning"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KpiCard, {
					label: "Low risk",
					value: band("Low"),
					tone: "success"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KpiCard, {
					label: "Average score",
					value: sites.length ? `${average}/100` : "—"
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ListToolbar, {
			filters,
			onChange: setFilters,
			statuses: [
				"High",
				"Medium",
				"Low"
			],
			showSite: false,
			placeholder: "Search site, mineral, state or reason",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				size: "sm",
				variant: sort === "risk" ? "default" : "outline",
				onClick: () => setSort("risk"),
				children: "Sort by risk"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				size: "sm",
				variant: sort === "score" ? "default" : "outline",
				onClick: () => setSort("score"),
				children: "Sort by score"
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListState, {
			loading: isLoading,
			error,
			empty: rows.length === 0,
			emptyTitle: "No sites to rank",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				bodyClassName: "p-0",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "overflow-x-auto",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Site" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Risk" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Score" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Why" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Weakest factors" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Status" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
							className: "text-right",
							children: "Action"
						})
					] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: rows.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
							className: "font-medium",
							children: [s.name, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-muted-foreground",
								children: [
									s.mineral,
									" · ",
									s.state
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RiskChip, { value: s.risk }) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScorePill, { score: s.complianceScore }) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							className: "max-w-xs text-xs text-muted-foreground",
							children: s.riskReasons.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "list-disc space-y-0.5 pl-4",
								children: s.riskReasons.slice(0, 3).map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: r }, r))
							}) : "—"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							className: "text-xs",
							children: weakest(s).length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "space-y-0.5",
								children: weakest(s).map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
									f.label,
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "tabular-nums text-muted-foreground",
										children: [
											"(",
											f.score,
											")"
										]
									})
								] }, f.id))
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-muted-foreground",
								children: "From review sections"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusChip, { value: s.status }) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							className: "text-right",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								size: "sm",
								variant: "outline",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/mining/sites/$siteId",
									params: { siteId: s.id },
									children: "Score breakdown"
								})
							})
						})
					] }, s.id)) })] })
				})
			})
		})
	] });
}
//#endregion
export { RiskPage as component };
