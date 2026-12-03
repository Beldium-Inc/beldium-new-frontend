import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { C as ShieldCheck, S as ShieldX, n as Warehouse } from "../_libs/lucide-react.mjs";
import { a as TableHeader, i as TableHead, n as TableBody, o as TableRow, r as TableCell, t as Table } from "./table-C0WYWEQX.mjs";
import { o as useDemo } from "./store-BuE0O-XR.mjs";
import { t as AppShell } from "./app-shell-cUK8DRlo.mjs";
import { i as StatusPill, n as Panel, r as StatCard } from "./compliance-ui-Dowmjn2B.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/warehousing.partner.facilities-Cn1fXEnR.js
var import_jsx_runtime = require_jsx_runtime();
function FacilitiesPage() {
	const { state } = useDemo();
	const active = state.facilities.filter((f) => f.is_active).length;
	const inactive = state.facilities.length - active;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		role: "partner",
		title: "Warehouse register",
		subtitle: "All facilities supervised by Beldium Compliance Partners",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 sm:grid-cols-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Total facilities",
						value: state.facilities.length,
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Warehouse, { className: "size-5" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Active",
						value: active,
						tone: "success",
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "size-5" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Inactive",
						value: inactive,
						tone: "danger",
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldX, { className: "size-5" })
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				title: "Facility register",
				description: "Type, location and certificate expiry.",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Facility" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Operator" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "State" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Type" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Capacity" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Fire cert expiry" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Status" })
				] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableBody, { children: [state.facilities.map((f) => {
					const w = state.warehouses.find((x) => x.id === f.warehouse);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-medium text-foreground",
							children: f.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-muted-foreground",
							children: [
								f.state,
								", ",
								f.country
							]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							className: "text-sm text-muted-foreground",
							children: w?.name ?? "-"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							className: "text-sm",
							children: f.state
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							className: "text-sm text-muted-foreground",
							children: f.facility_type
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
							className: "text-sm",
							children: [
								Number(f.capacity).toLocaleString(),
								" ",
								f.capacity_unit
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							className: "text-sm text-muted-foreground",
							children: f.fire_certificate_expires_on ?? "-"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, {
							tone: f.is_active ? "success" : "danger",
							children: f.is_active ? "Active" : "Inactive"
						}) })
					] }, f.id);
				}), state.facilities.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					colSpan: 7,
					className: "py-8 text-center text-sm text-muted-foreground",
					children: "No facilities registered."
				}) })] })] })
			})]
		})
	});
}
//#endregion
export { FacilitiesPage as component };
