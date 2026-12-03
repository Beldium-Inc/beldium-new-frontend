import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { u as useStore } from "./store-uSGHYJwz.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { O as Search } from "../_libs/lucide-react.mjs";
import { t as AppShell } from "./AppShell-CRLYGzcs.mjs";
import { a as Panel, o as Pill } from "./ui-kit-CtS9WLHF.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/export.shipments.index-pkI7v3Z7.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ShipmentsPage() {
	const { state, user } = useStore();
	const [q, setQ] = import_react.useState("");
	const rows = (user?.role === "exporter" ? state.shipments.filter((s) => s.exporter === user.exporterId) : state.shipments).filter((s) => `${s.reference} ${s.destination_country} ${s.port_of_loading}`.toLowerCase().includes(q.toLowerCase()));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		title: user?.role === "exporter" ? "My shipments" : "Shipments",
		subtitle: `${rows.length} record${rows.length === 1 ? "" : "s"}`,
		actions: user?.role === "exporter" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			size: "sm",
			asChild: true,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/export/shipments/new",
				children: "New shipment"
			})
		}) : null,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
			bodyClassName: "p-0",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2 border-b border-border px-5 py-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "size-4 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					value: q,
					onChange: (e) => setQ(e.target.value),
					placeholder: "Search by reference or destination",
					className: "h-9 border-0 shadow-none focus-visible:ring-0"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "divide-y divide-border",
				children: [rows.map((s) => {
					const exporter = state.exporters.find((e) => e.id === s.exporter);
					const product = state.products.find((p) => p.id === s.product);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/export/shipments/$id",
						params: { id: s.id },
						className: "flex flex-col gap-3 px-5 py-4 transition-colors hover:bg-secondary/60 lg:flex-row lg:items-center lg:justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-display text-sm font-semibold",
										children: s.reference
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
										tone: "neutral",
										children: s.status
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-1 text-sm text-muted-foreground",
									children: [
										product?.name ?? "Product",
										" · ",
										s.quantity,
										" ",
										s.unit,
										" · ",
										exporter?.name
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-muted-foreground",
									children: [
										s.port_of_loading,
										" → ",
										s.port_of_discharge,
										", ",
										s.destination_country,
										" · ETD",
										" ",
										s.expected_ship_date
									]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex shrink-0 items-center gap-6",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-right",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted-foreground",
									children: "Value"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-sm font-semibold",
									children: [
										s.currency,
										" ",
										Number(s.estimated_value).toLocaleString()
									]
								})]
							})
						})]
					}, s.id);
				}), rows.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "px-5 py-10 text-center text-sm text-muted-foreground",
					children: "No shipments found."
				})]
			})]
		})
	});
}
//#endregion
export { ShipmentsPage as component };
