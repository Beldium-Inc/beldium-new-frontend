import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { tt as MapPin, vn as Building2 } from "../_libs/lucide-react.mjs";
import { r as useApp } from "./store-CYv43-VL.mjs";
import { a as KeyValue, c as Pill, o as PageHeader, s as Panel, t as AppShell } from "./AppShell-Bs0XCgDv.mjs";
import { t as DeclaredProfilePanels } from "./declared-profile-BLCngujq.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/logistics.partner.company-C8mNFL3-.js
var import_jsx_runtime = require_jsx_runtime();
function CompanyPage() {
	const { myCompany } = useApp();
	const c = myCompany;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, {
		role: "partner",
		breadcrumbs: [{
			label: c.name,
			to: "/logistics/partner"
		}, { label: "Company information" }],
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
				title: "Company information",
				description: "Corporate record submitted to Beldium. Changes after submission require a compliance re-check."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 lg:grid-cols-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
					className: "lg:col-span-2",
					title: "Registered details",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyValue, { items: [
						{
							label: "Legal name",
							value: c.name
						},
						{
							label: "Beldium ID",
							value: c.id
						},
						{
							label: "RC number",
							value: c.rcNumber
						},
						{
							label: "TIN",
							value: c.regId
						},
						{
							label: "Incorporated",
							value: c.incorporated
						},
						{
							label: "Registered address",
							value: c.location
						},
						{
							label: "State",
							value: c.state
						},
						{
							label: "Local Government Area",
							value: c.declared?.localGovernmentArea
						},
						{
							label: "Year established",
							value: c.declared?.yearEstablished
						},
						{
							label: "Organisation type",
							value: c.declared?.logisticsType
						},
						{
							label: "Business email",
							value: c.declared?.businessEmail
						},
						{
							label: "Business telephone",
							value: c.declared?.businessPhone
						},
						{
							label: "Country",
							value: c.country
						},
						{
							label: "Employees",
							value: `${c.employees}`
						},
						{
							label: "Annual tonnage",
							value: c.annualTonnage
						},
						{
							label: "Website",
							value: c.website
						},
						{
							label: "Primary contact",
							value: `${c.contactName} · ${c.contactPhone}`
						}
					] })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
					title: "Services offered",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "flex flex-wrap gap-1.5",
						children: c.services.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
							tone: "info",
							children: s
						}) }, s))
					}), (c.restrictions ?? []).map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-4 rounded-lg bg-muted px-3 py-2 text-xs text-muted-foreground",
						children: [
							r.scope,
							" is currently restricted: ",
							r.reason
						]
					}, r.id))]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DeclaredProfilePanels, { company: c }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				className: "mt-4",
				title: "Operating locations",
				bodyClassName: "p-0",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "divide-y divide-border",
					children: c.operatingLocations.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex flex-wrap items-center gap-3 px-5 py-3.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "grid h-8 w-8 place-items-center rounded-lg bg-[var(--brand-soft)] text-[var(--brand)]",
								children: l.type === "Head Office" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, { className: "h-4 w-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-4 w-4" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-medium text-[var(--brand)]",
									children: l.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted-foreground",
									children: l.address
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
								tone: "neutral",
								children: l.type
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-xs text-muted-foreground",
								children: [l.staff, " staff"]
							})
						]
					}, l.name))
				})
			})
		]
	});
}
//#endregion
export { CompanyPage as component };
