import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { W as PackagePlus, n as Warehouse, u as Truck, yn as Boxes } from "../_libs/lucide-react.mjs";
import { a as TableHeader, i as TableHead, n as TableBody, o as TableRow, r as TableCell, t as Table } from "./table-C0WYWEQX.mjs";
import { o as useDemo } from "./store-BuE0O-XR.mjs";
import { n as labelStatus, t as AppShell } from "./app-shell-cUK8DRlo.mjs";
import { a as toneForStatus, i as StatusPill, n as Panel, r as StatCard } from "./compliance-ui-Dowmjn2B.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/warehousing.operator.index-BnDtmYb9.js
var import_jsx_runtime = require_jsx_runtime();
function OperatorDashboard() {
	const { state, myWarehouse, myApplication, user, expiringDocuments } = useDemo();
	const myFacilities = state.facilities.filter((f) => f.warehouse === myWarehouse?.id);
	const myLots = state.lots.filter((l) => l.warehouse === myWarehouse?.id);
	const storedTonnes = myLots.reduce((n, l) => n + Number(l.quantity), 0);
	const quarantined = myLots.filter((l) => l.status === "quarantined");
	const myDocs = expiringDocuments.filter((d) => d.application === myApplication?.id);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		role: "operator",
		title: myWarehouse?.name ?? "Warehouse operations",
		subtitle: user?.name ?? "",
		actions: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			asChild: true,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/warehousing/operator/receive",
				children: "Receive shipment"
			})
		}),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-4 sm:grid-cols-2 xl:grid-cols-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
							label: "Stored quantity",
							value: storedTonnes.toLocaleString(),
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Warehouse, { className: "size-5" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
							label: "Facilities",
							value: myFacilities.length,
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PackagePlus, { className: "size-5" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
							label: "Lots",
							value: myLots.length,
							hint: `${quarantined.length} quarantined`,
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Boxes, { className: "size-5" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
							label: "Documents expiring",
							value: myDocs.length,
							tone: myDocs.length ? "warning" : "success",
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Truck, { className: "size-5" })
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
					title: "Admission status",
					description: "Beldium supervision state for this warehouse.",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-3",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl bg-secondary/60 p-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, {
								tone: toneForStatus(myApplication?.status ?? "not_started"),
								children: labelStatus(myApplication?.status ?? "not_started")
							}), myApplication && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-2 text-sm text-foreground",
								children: [
									myWarehouse?.reference,
									" · risk score ",
									myApplication.risk.compliance_score,
									"/100"
								]
							})]
						})
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
					title: "Lots",
					description: "Current inventory on your register.",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Reference" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Product" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Owner" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Quantity" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Status" })
					] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableBody, { children: [myLots.slice(0, 8).map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							className: "font-medium text-primary",
							children: l.reference
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							className: "text-sm",
							children: l.product_name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							className: "text-sm text-muted-foreground",
							children: l.owner_name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
							className: "text-sm",
							children: [
								Number(l.quantity).toLocaleString(),
								" ",
								l.unit
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, {
							tone: toneForStatus(l.status),
							children: l.status
						}) })
					] }, l.id)), myLots.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						colSpan: 5,
						className: "py-8 text-center text-sm text-muted-foreground",
						children: "No lots recorded yet."
					}) })] })] })
				})
			]
		})
	});
}
//#endregion
export { OperatorDashboard as component };
