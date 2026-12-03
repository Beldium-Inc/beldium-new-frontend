import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { a as TableHeader, i as TableHead, n as TableBody, o as TableRow, r as TableCell, t as Table } from "./table-C0WYWEQX.mjs";
import { o as useDemo } from "./store-BuE0O-XR.mjs";
import { t as AppShell } from "./app-shell-cUK8DRlo.mjs";
import { a as toneForStatus, i as StatusPill, n as Panel } from "./compliance-ui-Dowmjn2B.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/warehousing.regulator.certificates-CSDs7jac.js
var import_jsx_runtime = require_jsx_runtime();
function RegulatorCertificates() {
	const { state } = useDemo();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		role: "regulator",
		title: "Certificates",
		subtitle: "Issued and maintained by Beldium Warehouse Compliance Partner",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
			title: "Certificate register",
			description: "A suspended or expired certificate blocks new stock intake at the facility.",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Warehouse" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Facility" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Scope" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Issued" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Expires" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Status" })
			] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableBody, { children: [state.certificates.map((c) => {
				const w = state.warehouses.find((x) => x.id === c.warehouse);
				const f = state.facilities.find((x) => x.id === c.facility);
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						className: "text-sm font-medium text-primary",
						children: w?.name ?? "-"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						className: "text-sm text-muted-foreground",
						children: f?.name ?? "-"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						className: "text-sm",
						children: c.scope || "-"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						className: "text-sm",
						children: c.issued_on
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						className: "text-sm",
						children: c.expires_on
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, {
						tone: c.is_expiring ? "warning" : toneForStatus(c.status),
						children: c.status
					}) })
				] }, c.id);
			}), state.certificates.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
				colSpan: 6,
				className: "py-8 text-center text-sm text-muted-foreground",
				children: "No certificates issued yet."
			}) })] })] })
		})
	});
}
//#endregion
export { RegulatorCertificates as component };
