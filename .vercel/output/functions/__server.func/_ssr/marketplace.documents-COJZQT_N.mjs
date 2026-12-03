import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { c as useDemo, i as fmtDate } from "./store-YsM4WZo5.mjs";
import { i as SectionCard, t as AppShell } from "./AppShell-DV89S7qu.mjs";
import { t as StatusBadge } from "./StatusBadge-D5eSpUIF.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/marketplace.documents-COJZQT_N.js
var import_jsx_runtime = require_jsx_runtime();
function Documents() {
	const { state } = useDemo();
	const isOperator = state.role === "operator";
	const docs = (isOperator ? state.applications : state.applications.filter((a) => state.role === "offtaker" ? a.id === "APP-2041" : state.role === "buyer" ? a.id === "APP-2026" : a.id === "APP-2029")).flatMap((a) => a.documents.map((d) => ({
		...d,
		entity: a.entityName
	})));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		title: "Documents",
		subtitle: isOperator ? "All onboarding document packs" : "Your submitted documents",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
			title: "Document register",
			description: `${docs.length} document(s)`,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "-mx-5 overflow-x-auto px-5",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
					className: "w-full min-w-[720px] text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
						className: "border-b border-border text-left text-xs tracking-wide text-muted-foreground uppercase",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "py-2 pr-4 font-medium",
								children: "Document"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "py-2 pr-4 font-medium",
								children: "Entity"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "py-2 pr-4 font-medium",
								children: "Category"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "py-2 pr-4 font-medium",
								children: "Uploaded"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "py-2 pr-4 font-medium",
								children: "Expires"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "py-2 font-medium",
								children: "Status"
							})
						]
					}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: docs.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
						className: "border-b border-border/70 last:border-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "py-3 pr-4 font-medium",
								children: d.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "py-3 pr-4",
								children: d.entity
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "py-3 pr-4",
								children: d.kind
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "py-3 pr-4 whitespace-nowrap",
								children: fmtDate(d.uploadedAt)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "py-3 pr-4 whitespace-nowrap",
								children: d.expires ? fmtDate(d.expires) : "-"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "py-3",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: d.status })
							})
						]
					}, d.id)) })]
				})
			})
		})
	});
}
//#endregion
export { Documents as component };
