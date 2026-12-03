import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { r as useApp } from "./store-CYv43-VL.mjs";
import { c as Pill, l as ReadOnlyNotice, m as StatusBadge, o as PageHeader, s as Panel, t as AppShell } from "./AppShell-Bs0XCgDv.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/logistics.regulator.operators-DJ1anOdC.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function RegulatorOperators() {
	const { companies } = useApp();
	const [query, setQuery] = import_react.useState("");
	const rows = companies.filter((c) => [
		c.name,
		c.id,
		c.location,
		c.status
	].join(" ").toLowerCase().includes(query.toLowerCase()));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, {
		role: "regulator",
		breadcrumbs: [{
			label: "Regulatory Oversight",
			to: "/logistics/regulator"
		}, { label: "Registered operators" }],
		search: {
			value: query,
			onChange: setQuery,
			placeholder: "Search operators…"
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
				title: "Registered operators",
				description: "Read-only register maintained by Beldium compliance operations."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReadOnlyNotice, { text: "You can view and export this register. Editing operator records is not permitted from the regulatory portal." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				className: "mt-4",
				bodyClassName: "p-0",
				title: "Operator register",
				description: `${rows.length} operators`,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "overflow-x-auto",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "w-full min-w-[900px] text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							className: "border-b border-border bg-muted/60 text-left text-[11px] tracking-wide text-muted-foreground uppercase",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-5 py-3 font-semibold",
									children: "Operator"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-3 py-3 font-semibold",
									children: "Beldium ID"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-3 py-3 font-semibold",
									children: "Location"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-3 py-3 font-semibold",
									children: "Fleet"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-3 py-3 font-semibold",
									children: "Drivers"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-3 py-3 font-semibold",
									children: "Risk"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-5 py-3 font-semibold",
									children: "Status"
								})
							]
						}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
							className: "divide-y divide-border",
							children: rows.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "hover:bg-muted/40",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-5 py-3 text-sm font-medium text-[var(--brand)]",
										children: c.name
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-3 py-3 text-xs",
										children: c.id
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-3 py-3 text-xs text-muted-foreground",
										children: c.location
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-3 py-3 text-xs",
										children: c.fleetSize
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-3 py-3 text-xs",
										children: c.driverCount
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-3 py-3",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Pill, {
											tone: c.risk === "High" ? "danger" : c.risk === "Medium" ? "warning" : "success",
											children: [
												c.risk,
												" · ",
												c.riskScore
											]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-5 py-3",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: c.status })
									})
								]
							}, c.id))
						})]
					})
				})
			})
		]
	});
}
//#endregion
export { RegulatorOperators as component };
