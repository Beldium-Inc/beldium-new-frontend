import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { It as FileClock, _n as CalendarClock } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { r as useApp } from "./store-CYv43-VL.mjs";
import { c as Pill, o as PageHeader, p as StatCard, r as ComplianceBanner, s as Panel, t as AppShell } from "./AppShell-Bs0XCgDv.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/logistics.operator.documents-RB4olcwk.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ExpiringDocs() {
	const { expiringDocuments } = useApp();
	const [query, setQuery] = import_react.useState("");
	const [severity, setSeverity] = import_react.useState("All");
	const rows = expiringDocuments.filter((d) => (severity === "All" || d.severity === severity.toLowerCase()) && (d.company.toLowerCase().includes(query.toLowerCase()) || d.document.toLowerCase().includes(query.toLowerCase())));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, {
		role: "operator",
		breadcrumbs: [{
			label: "Compliance Operations",
			to: "/logistics/operator"
		}, { label: "Expiring documents" }],
		search: {
			value: query,
			onChange: setQuery,
			placeholder: "Search documents or operators…"
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
				title: "Expiring documents",
				description: "Automated monitoring flags credentials before they lapse and restricts scope where required."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ComplianceBanner, {
				tone: "danger",
				title: "3 credentials expire within 10 days",
				body: "Operators with lapsed insurance are automatically suspended from dispatch until renewed cover is verified."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 gap-3 sm:grid-cols-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Critical (≤10 days)",
						value: expiringDocuments.filter((d) => d.severity === "critical").length,
						icon: FileClock,
						tone: "danger",
						onClick: () => setSeverity("Critical"),
						active: severity === "Critical"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Warning (≤30 days)",
						value: expiringDocuments.filter((d) => d.severity === "warning").length,
						icon: CalendarClock,
						tone: "warning",
						onClick: () => setSeverity("Warning"),
						active: severity === "Warning"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Watchlist (≤90 days)",
						value: expiringDocuments.filter((d) => d.severity === "watch").length,
						icon: CalendarClock,
						tone: "info",
						onClick: () => setSeverity("Watch"),
						active: severity === "Watch"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				className: "mt-4",
				title: "Monitoring schedule",
				description: `${rows.length} credentials tracked`,
				bodyClassName: "p-0",
				actions: severity !== "All" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setSeverity("All"),
					className: "text-xs font-medium text-[var(--link)] hover:underline",
					children: "Clear filter"
				}) : null,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "overflow-x-auto",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "w-full min-w-[860px] text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							className: "border-b border-border bg-muted/60 text-left text-[11px] tracking-wide text-muted-foreground uppercase",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-5 py-3 font-semibold",
									children: "Document"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-3 py-3 font-semibold",
									children: "Operator"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-3 py-3 font-semibold",
									children: "Category"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-3 py-3 font-semibold",
									children: "Expires"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-3 py-3 font-semibold",
									children: "Days left"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-5 py-3 text-right font-semibold",
									children: "Action"
								})
							]
						}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
							className: "divide-y divide-border",
							children: rows.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "hover:bg-muted/40",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-5 py-3 font-medium text-[var(--brand)]",
										children: d.document
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-3 py-3 text-xs",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
											to: "/logistics/operator/applications/$companyId",
											params: { companyId: d.companyId },
											search: { tab: "overview" },
											className: "text-[var(--link)] hover:underline",
											children: d.company
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-3 py-3 text-xs",
										children: d.category
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-3 py-3 text-xs text-muted-foreground",
										children: d.expires
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-3 py-3",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Pill, {
											tone: d.severity === "critical" ? "danger" : d.severity === "warning" ? "warning" : "neutral",
											children: [d.daysLeft, " days"]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-5 py-3 text-right",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => toast.success(`Renewal reminder sent to ${d.company}`),
											className: "rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-[var(--brand)] hover:border-[var(--link)]/50",
											children: "Send reminder"
										})
									})
								]
							}, d.id))
						})]
					})
				})
			})
		]
	});
}
//#endregion
export { ExpiringDocs as component };
