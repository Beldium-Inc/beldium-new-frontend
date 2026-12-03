import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { At as FileText, X as MessageSquareWarning } from "../_libs/lucide-react.mjs";
import { r as useApp } from "./store-CYv43-VL.mjs";
import { c as Pill, o as PageHeader, s as Panel, t as AppShell } from "./AppShell-Bs0XCgDv.mjs";
import { n as RequestInfoModal } from "./logistics.operator.applications._companyId-DWugV0W3.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/logistics.operator.requests-DKtP__bx.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function RequestsPage() {
	const { requests } = useApp();
	const [query, setQuery] = import_react.useState("");
	const [status, setStatus] = import_react.useState("All");
	const [open, setOpen] = import_react.useState(false);
	const rows = requests.filter((r) => (status === "All" || r.status === status) && (r.company.toLowerCase().includes(query.toLowerCase()) || r.reason.toLowerCase().includes(query.toLowerCase())));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, {
		role: "operator",
		breadcrumbs: [{
			label: "Compliance Operations",
			to: "/logistics/operator"
		}, { label: "Information requests" }],
		search: {
			value: query,
			onChange: setQuery,
			placeholder: "Search requests…"
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
				title: "Information requests",
				description: "Every additional-information request raised with logistics partners, with SLA due dates.",
				actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => setOpen(true),
					className: "inline-flex items-center gap-1.5 rounded-lg bg-[var(--brand)] px-3 py-2 text-xs font-medium text-white hover:bg-[var(--brand)]/90",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquareWarning, { className: "h-3.5 w-3.5" }), " New request"]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mb-4 flex flex-wrap gap-1.5",
				children: [
					"All",
					"Open",
					"Responded",
					"Closed"
				].map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setStatus(s),
					className: "rounded-full border px-3 py-1 text-xs font-medium transition " + (status === s ? "border-[var(--brand)] bg-[var(--brand)] text-white" : "border-border bg-card text-muted-foreground hover:border-[var(--link)]/50"),
					children: s
				}, s))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-3",
				children: [rows.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
					bodyClassName: "p-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-display text-sm font-semibold text-[var(--brand)]",
									children: r.reason
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
									tone: r.status === "Open" ? "warning" : r.status === "Responded" ? "info" : "success",
									children: r.status
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/logistics/operator/applications/$companyId",
									params: { companyId: r.companyId },
									search: { tab: "requests" },
									className: "text-xs font-medium text-[var(--link)] hover:underline",
									children: r.company
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "ml-auto text-xs text-muted-foreground",
									children: [
										"raised ",
										r.raisedAt,
										" · due ",
										r.due,
										r.overdue && r.status === "Open" ? " (overdue)" : ""
									]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-muted-foreground",
							children: r.message
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-2 flex flex-wrap gap-1.5",
							children: r.items.map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Pill, {
								tone: "neutral",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-3 w-3" }),
									" ",
									i
								]
							}) }, i))
						}),
						r.response ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 rounded-lg border border-[#b9d3fb] bg-[var(--brand-soft)]/50 px-3 py-2 text-xs",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "font-medium text-[var(--brand)]",
									children: ["Partner response · ", r.response.at]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-0.5 text-muted-foreground",
									children: r.response.message
								}),
								(r.response.fileNames ?? []).map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/logistics/operator/applications/$companyId",
									params: { companyId: r.companyId },
									search: {
										tab: "documents",
										doc: f.id
									},
									className: "mt-1 flex items-center gap-1.5 text-[var(--link)] hover:underline",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-3 w-3" }),
										" ",
										f.name
									]
								}, f.id))
							]
						}) : null
					]
				}, r.id)), rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "py-6 text-center text-sm text-muted-foreground",
					children: "No requests match the current filter."
				}) }) : null]
			}),
			open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RequestInfoModal, { onClose: () => setOpen(false) }) : null
		]
	});
}
//#endregion
export { RequestsPage as component };
