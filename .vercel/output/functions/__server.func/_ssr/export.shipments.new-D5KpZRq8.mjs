import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { u as useStore } from "./store-uSGHYJwz.mjs";
import { S as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { t as AppShell } from "./AppShell-CRLYGzcs.mjs";
import { a as Panel, n as DisclaimerNote } from "./ui-kit-CtS9WLHF.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/export.shipments.new-D5KpZRq8.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var PORT_OPTIONS = [
	"Apapa Port, Lagos",
	"Tin Can Island Port, Lagos",
	"Onne Port, Rivers",
	"Warri Port, Delta",
	"Calabar Port, Cross River",
	"Murtala Muhammed Intl (air)"
];
var INCOTERM_OPTIONS = [
	"FOB",
	"CFR",
	"CIF",
	"CIP",
	"EXW",
	"DAP"
];
function NewShipmentPage() {
	const { state, user, createShipment } = useStore();
	const navigate = useNavigate();
	const myProducts = state.products.filter((p) => p.exporter === user?.exporterId);
	const myBuyers = state.buyers.filter((b) => b.exporter === user?.exporterId);
	const [form, setForm] = import_react.useState({
		product: myProducts[0]?.id ?? "",
		buyer: myBuyers[0]?.id ?? "",
		destination_country: "",
		port_of_loading: PORT_OPTIONS[0],
		port_of_discharge: "",
		quantity: "",
		unit: "tonnes",
		estimated_value: "",
		currency: "USD",
		expected_ship_date: ""
	});
	const set = (k) => (e) => setForm((f) => ({
		...f,
		[k]: e.target.value
	}));
	const submit = (e) => {
		e.preventDefault();
		if (!user?.exporterId || !form.product || !form.buyer) {
			toast.error("Register a product and a buyer before submitting a shipment.");
			return;
		}
		createShipment({
			exporter: user.exporterId,
			product: form.product,
			buyer: form.buyer,
			destination_country: form.destination_country || "-",
			port_of_loading: form.port_of_loading,
			port_of_discharge: form.port_of_discharge || "-",
			quantity: form.quantity || "0",
			unit: form.unit,
			estimated_value: form.estimated_value || "0",
			currency: form.currency,
			expected_ship_date: form.expected_ship_date || (/* @__PURE__ */ new Date()).toISOString().slice(0, 10),
			status: "planned"
		}).then((id) => {
			toast.success("Shipment recorded");
			navigate({
				to: "/export/shipments/$id",
				params: { id }
			});
		});
	};
	const selectCls = "h-9 w-full rounded-md border border-input bg-card px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring/40";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		title: "New shipment",
		subtitle: "Record a shipment against your admitted product and buyer",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit: submit,
			className: "grid gap-4 lg:grid-cols-[1.4fr_0.6fr]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
					title: "Product & buyer",
					description: "Must already be registered on your exporter profile.",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-4 sm:grid-cols-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Product" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									className: selectCls,
									value: form.product,
									onChange: set("product"),
									children: [myProducts.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "",
										children: "No products registered"
									}), myProducts.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
										value: p.id,
										children: [
											p.name,
											" (",
											p.hs_code,
											")"
										]
									}, p.id))]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Buyer" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									className: selectCls,
									value: form.buyer,
									onChange: set("buyer"),
									children: [myBuyers.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "",
										children: "No buyers registered"
									}), myBuyers.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
										value: b.id,
										children: [
											b.name,
											" (",
											b.country,
											")"
										]
									}, b.id))]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Quantity" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									value: form.quantity,
									onChange: set("quantity"),
									placeholder: "24000"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Unit" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									value: form.unit,
									onChange: set("unit"),
									placeholder: "tonnes"
								})]
							})
						]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
					title: "Commercial & logistics",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-4 sm:grid-cols-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Destination country" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									value: form.destination_country,
									onChange: set("destination_country")
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Port of loading" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									className: selectCls,
									value: form.port_of_loading,
									onChange: set("port_of_loading"),
									children: PORT_OPTIONS.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: p }, p))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Port of discharge" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									value: form.port_of_discharge,
									onChange: set("port_of_discharge")
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Incoterm reference" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									className: selectCls,
									defaultValue: INCOTERM_OPTIONS[0],
									children: INCOTERM_OPTIONS.map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: i }, i))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Estimated value" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									value: form.estimated_value,
									onChange: set("estimated_value"),
									placeholder: "612400"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Expected ship date" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									type: "date",
									value: form.expected_ship_date,
									onChange: set("expected_ship_date")
								})]
							})
						]
					})
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
					title: "What happens next",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
							className: "space-y-3 text-xs leading-relaxed text-muted-foreground",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "1. The shipment is added to your register." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "2. Your exporter admission application still governs compliance status." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "3. Attach supporting evidence against the relevant domain in your application." })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DisclaimerNote, { className: "mt-4" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "submit",
							className: "mt-4 w-full",
							size: "lg",
							children: "Record shipment"
						})
					]
				})
			})]
		})
	});
}
//#endregion
export { NewShipmentPage as component };
