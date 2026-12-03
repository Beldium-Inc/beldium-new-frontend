import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { c as useDemo, i as fmtDate, o as fmtTonnes, s as fmtUsd } from "./store-YsM4WZo5.mjs";
import { i as SectionCard, n as DemoNote, t as AppShell } from "./AppShell-DV89S7qu.mjs";
import { t as StatusBadge } from "./StatusBadge-D5eSpUIF.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/marketplace.orders-NS25MYEu.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var OPTIONS = {
	logistics: [
		"Beldium Bulk Chartering (handysize programme)",
		"Kuehne bulk forwarding",
		"Producer-arranged FOB"
	],
	insurance: [
		"Marine cargo all-risk, Lloyd's syndicate",
		"Trade credit + political risk (MIGA)",
		"Buyer's own policy"
	],
	quality: [
		"SGS independent inspection at load & discharge",
		"Bureau Veritas draft survey",
		"Producer certificate of analysis only"
	],
	finance: [
		"Beldium supply-chain finance panel",
		"Bank-issued documentary LC",
		"Buyer prepayment"
	]
};
function Orders() {
	const { state, saveServices } = useDemo();
	const rfq = state.rfqs.find((r) => r.status === "accepted") ?? state.rfqs[0];
	const [sel, setSel] = (0, import_react.useState)({
		logistics: rfq.services?.logistics ?? OPTIONS.logistics[0],
		insurance: rfq.services?.insurance ?? OPTIONS.insurance[0],
		quality: rfq.services?.quality ?? OPTIONS.quality[0],
		finance: rfq.services?.finance ?? OPTIONS.finance[0]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		title: "Orders & contracts",
		subtitle: "Contracted volume and transaction services setup",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
				title: "Contract book",
				description: `${state.orders.length} active and settled contracts`,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "-mx-5 overflow-x-auto px-5",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "w-full min-w-[720px] text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							className: "border-b border-border text-left text-xs tracking-wide text-muted-foreground uppercase",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-2 pr-4 font-medium",
									children: "Reference"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-2 pr-4 font-medium",
									children: "Counterparty"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-2 pr-4 font-medium",
									children: "Volume"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-2 pr-4 font-medium",
									children: "Value"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-2 pr-4 font-medium",
									children: "Updated"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-2 font-medium",
									children: "Stage"
								})
							]
						}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: state.orders.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							className: "border-b border-border/70 last:border-0",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "py-3 pr-4 font-medium",
									children: o.reference
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "py-3 pr-4",
									children: o.counterparty
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "py-3 pr-4",
									children: fmtTonnes(o.tonnes)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "py-3 pr-4",
									children: fmtUsd(o.valueUsd)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "py-3 pr-4 whitespace-nowrap",
									children: fmtDate(o.updatedAt)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "py-3 capitalize",
									children: o.stage
								})
							]
						}, o.id)) })]
					})
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionCard, {
				title: `Transaction services setup, ${rfq.reference}`,
				description: "Choose the service stack for the accepted aggregated supply",
				actions: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: rfq.services?.confirmed ? "verified" : "pending" }),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid gap-5 lg:grid-cols-2",
						children: Object.keys(OPTIONS).map((cat) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-medium capitalize",
							children: cat
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-2 space-y-2",
							children: OPTIONS[cat].map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setSel((s) => ({
									...s,
									[cat]: opt
								})),
								className: cn("w-full rounded-md border px-3 py-2 text-left text-sm transition", sel[cat] === opt ? "border-primary bg-secondary/60 font-medium" : "border-border hover:border-primary/40"),
								children: opt
							}, opt))
						})] }, cat))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-5 flex flex-wrap items-center gap-3 border-t border-border pt-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							onClick: () => {
								saveServices(rfq.id, {
									...sel,
									confirmed: true
								});
								toast.success("Transaction services confirmed", { description: "Logistics, insurance, quality and finance providers locked to the contract." });
							},
							children: "Confirm service stack"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground",
							children: "Next step: finance workspace to raise the financing request."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DemoNote, { children: [
						"Aggregated pool: ",
						fmtTonnes(rfq.allocations.reduce((s, a) => s + a.tonnes, 0)),
						" across",
						" ",
						rfq.allocations.length,
						" verified producers, ",
						rfq.incoterm,
						" ",
						rfq.destination,
						"."
					] })
				]
			})]
		})
	});
}
//#endregion
export { Orders as component };
