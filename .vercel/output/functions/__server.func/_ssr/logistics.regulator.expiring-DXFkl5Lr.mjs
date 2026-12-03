import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { r as useApp } from "./store-CYv43-VL.mjs";
import { c as Pill, l as ReadOnlyNotice, o as PageHeader, s as Panel, t as AppShell } from "./AppShell-Bs0XCgDv.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/logistics.regulator.expiring-DXFkl5Lr.js
var import_jsx_runtime = require_jsx_runtime();
function RegulatorExpiring() {
	const { companies } = useApp();
	const rows = companies.flatMap((c) => c.documents.map((d) => ({
		...d,
		company: c.name,
		companyId: c.id
	}))).filter((d) => d.expires < "2026-12-01").sort((a, b) => a.expires.localeCompare(b.expires));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, {
		role: "regulator",
		breadcrumbs: [{
			label: "Regulatory Oversight",
			to: "/logistics/regulator"
		}, { label: "Expiring credentials" }],
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
				title: "Expiring credentials",
				description: "Credentials expiring within the current monitoring window."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReadOnlyNotice, { text: "Read-only monitoring view. Renewal enforcement is handled by Beldium compliance operations." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				className: "mt-4",
				bodyClassName: "p-0",
				title: "Expiry watchlist",
				description: `${rows.length} credentials`,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "overflow-x-auto",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "w-full min-w-[860px] text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							className: "border-b border-border bg-muted/60 text-left text-[11px] tracking-wide text-muted-foreground uppercase",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-5 py-3 font-semibold",
									children: "Credential"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-3 py-3 font-semibold",
									children: "Operator"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-3 py-3 font-semibold",
									children: "Issuer"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-3 py-3 font-semibold",
									children: "Reference"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-5 py-3 font-semibold",
									children: "Expires"
								})
							]
						}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
							className: "divide-y divide-border",
							children: rows.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "hover:bg-muted/40",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-5 py-3 text-sm font-medium text-[var(--brand)]",
										children: d.name
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-3 py-3 text-xs",
										children: d.company
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-3 py-3 text-xs text-muted-foreground",
										children: d.issuer
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-3 py-3 text-xs",
										children: d.reference
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-5 py-3",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
											tone: d.expires < "2026-09-15" ? "danger" : d.expires < "2026-10-15" ? "warning" : "neutral",
											children: d.expires
										})
									})
								]
							}, `${d.companyId}-${d.id}`))
						})]
					})
				})
			})
		]
	});
}
//#endregion
export { RegulatorExpiring as component };
