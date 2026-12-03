import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { S as useNavigate, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { v as Sparkles } from "../_libs/lucide-react.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { c as useDemo, i as fmtDate, o as fmtTonnes } from "./store-YsM4WZo5.mjs";
import { i as SectionCard, n as DemoNote, t as AppShell } from "./AppShell-DV89S7qu.mjs";
import { t as StatusBadge } from "./StatusBadge-D5eSpUIF.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/marketplace.rfqs.index-fUzvVC5o.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function RfqsPage() {
	const { state, createRfq, autoAggregate } = useDemo();
	const navigate = useNavigate();
	const [form, setForm] = (0, import_react.useState)({
		commodity: "Manganese ore",
		grade: "≥ 36% Mn",
		volumeTonnes: "1000000",
		incoterm: "CIF",
		destination: "Rotterdam, NL",
		deliveryWindow: "Jan 2027: Dec 2027",
		targetPriceUsd: "600"
	});
	const set = (k) => (e) => setForm((f) => ({
		...f,
		[k]: e.target.value
	}));
	const submit = async () => {
		const volume = Number(form.volumeTonnes);
		const price = Number(form.targetPriceUsd);
		if (!volume || !price) {
			toast.error("Volume and target price are required.");
			return;
		}
		const id = await createRfq({
			commodity: form.commodity,
			grade: form.grade,
			volumeTonnes: volume,
			incoterm: form.incoterm,
			destination: form.destination,
			deliveryWindow: form.deliveryWindow,
			targetPriceUsd: price
		});
		autoAggregate(id);
		toast.success(`${id} published to verified supply`, { description: "Matching verified miners aggregated by available capacity." });
		navigate({
			to: "/marketplace/rfqs/$id",
			params: { id }
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		title: "Requests for quotation",
		subtitle: "Publish demand, aggregate verified mine capacity and take it to contract",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-6 xl:grid-cols-[1fr_420px]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
				title: "Open & historic RFQs",
				description: `${state.rfqs.length} record(s)`,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "divide-y divide-border",
					children: state.rfqs.map((r) => {
						const filled = r.allocations.reduce((s, a) => s + a.tonnes, 0);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "py-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
											to: "/marketplace/rfqs/$id",
											params: { id: r.id },
											className: "font-medium hover:underline",
											children: r.reference
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: r.status }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-xs text-muted-foreground",
											children: [
												"raised ",
												fmtDate(r.createdAt),
												" by ",
												r.createdByName
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "ml-auto text-sm font-medium",
											children: [
												fmtTonnes(filled),
												" / ",
												fmtTonnes(r.volumeTonnes)
											]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-1 text-xs text-muted-foreground",
									children: [
										r.commodity,
										" ",
										r.grade,
										" · ",
										r.incoterm,
										" ",
										r.destination,
										" · ",
										r.deliveryWindow,
										" · target $",
										r.targetPriceUsd,
										"/t"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-2 h-1.5 w-full overflow-hidden rounded-full bg-muted",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "h-full rounded-full bg-primary transition-all",
										style: { width: `${Math.min(100, filled / r.volumeTonnes * 100)}%` }
									})
								})
							]
						}, r.id);
					})
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
				title: "Create offtake RFQ",
				description: "Pre-filled with the 1,000,000 t demo scenario",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Commodity",
							value: form.commodity,
							onChange: set("commodity")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Grade / specification",
							value: form.grade,
							onChange: set("grade")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Volume (tonnes)",
							value: form.volumeTonnes,
							onChange: set("volumeTonnes")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-3 sm:grid-cols-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Incoterm",
								value: form.incoterm,
								onChange: set("incoterm")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Target price ($/t)",
								value: form.targetPriceUsd,
								onChange: set("targetPriceUsd")
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Destination",
							value: form.destination,
							onChange: set("destination")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Delivery window",
							value: form.deliveryWindow,
							onChange: set("deliveryWindow")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							onClick: submit,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "size-4" }), " Publish & aggregate supply"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DemoNote, { children: "At 1,000,000 t and $600/t the commitment is $600m, the finance workspace assumes a $100m buyer contribution and a $500m financing requirement." })
					]
				})
			})]
		})
	});
}
function Field({ label, value, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "text-sm",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "mb-1 block text-muted-foreground",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
			value,
			onChange
		})]
	});
}
//#endregion
export { RfqsPage as component };
