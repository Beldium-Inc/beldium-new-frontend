import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { a as TableHeader, i as TableHead, n as TableBody, o as TableRow, r as TableCell, t as Table } from "./table-C0WYWEQX.mjs";
import { o as useDemo } from "./store-BuE0O-XR.mjs";
import { t as AppShell } from "./app-shell-cUK8DRlo.mjs";
import { i as StatusPill, n as Panel } from "./compliance-ui-Dowmjn2B.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/warehousing.operator.locations-B9lZ-xF8.js
var import_jsx_runtime = require_jsx_runtime();
function LocationsPage() {
	const { myWarehouse, state } = useDemo();
	const facilities = state.facilities.filter((f) => f.warehouse === myWarehouse?.id);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		role: "operator",
		title: "Storage locations",
		subtitle: "Facility → zone hierarchy",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-6",
			children: [facilities.map((f) => {
				const zones = state.zones.filter((z) => z.facility === f.id);
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
					title: f.name,
					description: f.address,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Zone" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Type" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Temperature range" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Capacity" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Restricted" })
					] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableBody, { children: [zones.map((z) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							className: "font-medium text-primary",
							children: z.name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							className: "text-sm text-muted-foreground",
							children: z.storage_type
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
							className: "text-sm",
							children: [
								z.temperature_min ?? "-",
								"°C – ",
								z.temperature_max ?? "-",
								"°C"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
							className: "text-sm",
							children: [
								Number(z.capacity).toLocaleString(),
								" ",
								z.capacity_unit
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, {
							tone: z.restricted ? "warning" : "success",
							children: z.restricted ? "Restricted" : "Open"
						}) })
					] }, z.id)), zones.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						colSpan: 5,
						className: "py-6 text-center text-sm text-muted-foreground",
						children: "No zones configured for this facility."
					}) })] })] })
				}, f.id);
			}), facilities.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				title: "No facilities",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground",
					children: "Register a facility first."
				})
			})]
		})
	});
}
//#endregion
export { LocationsPage as component };
