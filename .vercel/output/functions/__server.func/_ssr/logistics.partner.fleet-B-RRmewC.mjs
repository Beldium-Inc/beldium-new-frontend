import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { C as ShieldCheck, R as Radio, tt as MapPin, u as Truck, xt as Gauge } from "../_libs/lucide-react.mjs";
import { r as useApp } from "./store-CYv43-VL.mjs";
import { c as Pill, o as PageHeader, p as StatCard, r as ComplianceBanner, s as Panel, t as AppShell } from "./AppShell-Bs0XCgDv.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/logistics.partner.fleet-B-RRmewC.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var tone = (s) => s === "Compliant" ? "success" : s === "Attention" ? "warning" : "danger";
function FleetPage() {
	const { myCompany } = useApp();
	const company = myCompany;
	const [query, setQuery] = import_react.useState("");
	const [filter, setFilter] = import_react.useState("All");
	const vehicles = company.vehicles.filter((v) => (filter === "All" || v.status === filter) && [
		v.registration,
		v.make,
		v.model,
		v.type,
		v.vin
	].join(" ").toLowerCase().includes(query.toLowerCase()));
	const attention = company.vehicles.filter((v) => v.status !== "Compliant").length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, {
		role: "partner",
		breadcrumbs: [{
			label: company.name,
			to: "/logistics/partner"
		}, { label: "Fleet" }],
		search: {
			value: query,
			onChange: setQuery,
			placeholder: "Search registration, VIN, model…"
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
				title: "Fleet compliance",
				description: "Each vehicle is a separate compliance object. Beldium continuously monitors insurance, roadworthiness and telematics."
			}),
			attention > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ComplianceBanner, {
				tone: "warning",
				title: `${attention} vehicle${attention > 1 ? "s" : ""} need attention`,
				body: "Vehicles with expired roadworthiness or inactive GPS cannot be dispatched on Beldium-managed mineral routes."
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3 sm:grid-cols-2 xl:grid-cols-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Vehicles registered",
						value: company.vehicles.length,
						icon: Truck,
						tone: "info"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Fully compliant",
						value: company.vehicles.filter((v) => v.status === "Compliant").length,
						icon: ShieldCheck,
						tone: "success"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Needs attention",
						value: attention,
						icon: Gauge,
						tone: "warning"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "GPS active",
						value: company.vehicles.filter((v) => v.gps === "Active").length,
						icon: Radio,
						tone: "info"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "my-4 flex flex-wrap gap-1.5",
				children: [
					"All",
					"Compliant",
					"Attention",
					"Non-compliant"
				].map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setFilter(f),
					className: "rounded-full border px-3 py-1 text-xs font-medium transition " + (filter === f ? "border-[var(--brand)] bg-[var(--brand)] text-white" : "border-border bg-card text-muted-foreground hover:border-[var(--link)]/50"),
					children: f
				}, f))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-3 lg:grid-cols-2",
				children: vehicles.map((v) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
					bodyClassName: "p-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[var(--brand-soft)] text-[var(--brand)]",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Truck, { className: "h-4.5 w-4.5" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-display text-sm font-semibold text-[var(--brand)]",
											children: v.registration
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
											tone: tone(v.status),
											children: v.status
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "ml-auto text-[11px] text-muted-foreground",
											children: v.reference || v.id
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-muted-foreground",
									children: [
										v.year,
										" ",
										v.make,
										" ",
										v.model,
										" · ",
										v.type
									]
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
							className: "mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-xs",
							children: [
								["VIN", v.vin],
								["Capacity", v.capacity],
								["Ownership", v.ownership],
								["Insurer", v.insurer],
								["Insurance expiry", v.insuranceExpiry],
								["Roadworthiness", v.roadworthinessExpiry],
								["Operating status", v.operatingStatus || "Not declared"],
								["Maintenance status", v.maintenanceStatus || "Not declared"],
								["Tracking capability", v.trackingCapability || "Not declared"],
								["Insurance declared", v.insuranceDeclared ? "Yes" : "No"],
								["Roadworthiness declared", v.roadworthinessDeclared ? "Yes" : "No"],
								["Safety equipment declared", v.safetyEquipmentDeclared ? "Yes" : "No"]
							].map(([k, val]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-[11px] text-muted-foreground",
								children: k
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "font-medium text-[var(--brand)]",
								children: val
							})] }, k))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 flex flex-wrap items-center gap-2 border-t border-border pt-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Pill, {
								tone: v.gps === "Active" ? "success" : v.gps === "Intermittent" ? "warning" : "danger",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radio, { className: "h-3 w-3" }),
									" GPS ",
									v.gps
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Pill, {
								tone: "neutral",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-3 w-3" }),
									" ",
									v.location
								]
							})]
						})
					]
				}, v.id))
			})
		]
	});
}
//#endregion
export { FleetPage as component };
