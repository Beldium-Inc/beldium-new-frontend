import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { S as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { o as useDemo } from "./store-BuE0O-XR.mjs";
import { t as AppShell } from "./app-shell-cUK8DRlo.mjs";
import { n as Panel } from "./compliance-ui-Dowmjn2B.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/warehousing.operator.receive-BM_D3l8E.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ReceivePage() {
	const { myWarehouse, state, createLot } = useDemo();
	const navigate = useNavigate();
	const facilities = state.facilities.filter((f) => f.warehouse === myWarehouse?.id);
	const [facility, setFacility] = (0, import_react.useState)(facilities[0]?.id ?? "");
	const zonesForFacility = state.zones.filter((z) => z.facility === facility);
	const [zone, setZone] = (0, import_react.useState)(zonesForFacility[0]?.id ?? "");
	const [form, setForm] = (0, import_react.useState)({
		product_name: "",
		batch_number: "",
		owner_name: "",
		quantity: "",
		actual_weighbridge_quantity: "",
		unit: "tonnes",
		received_on: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10)
	});
	const declared = Number(form.quantity) || 0;
	const measured = Number(form.actual_weighbridge_quantity) || 0;
	const variance = declared > 0 && form.actual_weighbridge_quantity ? (measured - declared) / declared * 100 : null;
	const set = (k) => (e) => setForm((f) => ({
		...f,
		[k]: e.target.value
	}));
	const submit = (e) => {
		e.preventDefault();
		if (!myWarehouse || !facility || !zone) {
			toast.error("Select a facility and zone before receiving stock.");
			return;
		}
		createLot({
			warehouse: myWarehouse.id,
			facility,
			zone,
			product_name: form.product_name || "Mineral consignment",
			batch_number: form.batch_number || "-",
			owner_name: form.owner_name || "-",
			quantity: form.quantity || "0",
			actual_weighbridge_quantity: form.actual_weighbridge_quantity || null,
			unit: form.unit,
			received_on: form.received_on,
			expires_on: null,
			status: "received"
		}).then(() => {
			toast.success("Shipment received into inventory");
			navigate({ to: "/warehousing/operator/inventory" });
		});
	};
	const selectCls = "h-10 w-full rounded-xl border border-input bg-background px-3 text-sm";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		role: "operator",
		title: "Receive shipment",
		subtitle: "Book an inbound shipment into storage as a new lot",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit: submit,
			className: "grid gap-6 xl:grid-cols-[1.4fr_0.6fr]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
				title: "Shipment details",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-4 sm:grid-cols-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Facility" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								className: selectCls,
								value: facility,
								onChange: (e) => {
									setFacility(e.target.value);
									setZone("");
								},
								children: [facilities.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "",
									children: "No facilities registered"
								}), facilities.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: f.id,
									children: f.name
								}, f.id))]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Zone" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								className: selectCls,
								value: zone,
								onChange: (e) => setZone(e.target.value),
								children: [zonesForFacility.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "",
									children: "No zones in this facility"
								}), zonesForFacility.map((z) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: z.id,
									children: z.name
								}, z.id))]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "product",
								children: "Product"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "product",
								value: form.product_name,
								onChange: set("product_name"),
								className: "rounded-xl"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "batch",
								children: "Batch number"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "batch",
								value: form.batch_number,
								onChange: set("batch_number"),
								className: "rounded-xl"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "owner",
								children: "Owner"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "owner",
								value: form.owner_name,
								onChange: set("owner_name"),
								className: "rounded-xl"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "qty",
								children: "Declared quantity"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "qty",
								type: "number",
								step: "0.01",
								value: form.quantity,
								onChange: set("quantity"),
								className: "rounded-xl"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "unit",
								children: "Unit"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "unit",
								value: form.unit,
								onChange: set("unit"),
								className: "rounded-xl"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "received",
								children: "Received on"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "received",
								type: "date",
								value: form.received_on,
								onChange: set("received_on"),
								className: "rounded-xl"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "actualQty",
								children: "Weighbridge quantity (optional)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "actualQty",
								type: "number",
								step: "0.01",
								value: form.actual_weighbridge_quantity,
								onChange: set("actual_weighbridge_quantity"),
								className: "rounded-xl",
								placeholder: "Measured weight, if weighed on intake"
							})]
						})
					]
				}), variance !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: `mt-4 text-xs font-medium ${Math.abs(variance) > 2 ? "text-destructive" : "text-muted-foreground"}`,
					children: [
						"Variance vs declared: ",
						variance > 0 ? "+" : "",
						variance.toFixed(2),
						"%",
						Math.abs(variance) > 2 ? ". Exceeds 2% tolerance, will be flagged for review." : ""
					]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
				title: "What happens next",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground",
					children: "The lot is added to your inventory register as \"received\". Advance it through stored, released and dispatched from the inventory page. If a weighbridge reading is captured, the variance against the declared quantity is recorded against the lot for audit."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "submit",
					className: "mt-4 w-full rounded-xl bg-link text-link-foreground hover:bg-link/90",
					children: "Confirm receipt"
				})]
			})]
		})
	});
}
//#endregion
export { ReceivePage as component };
