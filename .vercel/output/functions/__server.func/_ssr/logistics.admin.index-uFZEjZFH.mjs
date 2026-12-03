import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { C as ShieldCheck, r as Users, vn as Building2 } from "../_libs/lucide-react.mjs";
import { r as useApp } from "./store-CYv43-VL.mjs";
import { c as Pill, o as PageHeader, p as StatCard, s as Panel, t as AppShell } from "./AppShell-Bs0XCgDv.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/logistics.admin.index-uFZEjZFH.js
var import_jsx_runtime = require_jsx_runtime();
var ROLES = [
	{
		role: "Compliance Operator",
		users: 6,
		perms: [
			"Review applications",
			"Verify documents",
			"Issue decisions"
		]
	},
	{
		role: "Logistics Partner",
		users: 42,
		perms: [
			"Manage own company",
			"Upload documents",
			"Respond to requests"
		]
	},
	{
		role: "Regulator",
		users: 4,
		perms: ["Read-only register", "Export reports"]
	},
	{
		role: "Beldium Admin",
		users: 2,
		perms: ["Manage users & roles", "Configure check domains"]
	}
];
function AdminOverview() {
	const { companies, audit } = useApp();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, {
		role: "admin",
		breadcrumbs: [{ label: "Beldium Admin" }, { label: "Overview" }],
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
				title: "Platform administration",
				description: "Placeholder admin view demonstrating role separation across the Beldium prototype."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3 sm:grid-cols-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Tenants",
						value: companies.length,
						icon: Building2,
						tone: "info"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Platform users",
						value: 54,
						icon: Users,
						tone: "info"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Audit events",
						value: audit.length,
						icon: ShieldCheck,
						tone: "success"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				className: "mt-4",
				title: "Roles & permissions",
				bodyClassName: "p-0",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "divide-y divide-border",
					children: ROLES.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex flex-wrap items-center gap-3 px-5 py-3.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0 flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-medium text-[var(--brand)]",
								children: r.role
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-1 flex flex-wrap gap-1.5",
								children: r.perms.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
									tone: "neutral",
									children: p
								}, p))
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Pill, {
							tone: "info",
							children: [r.users, " users"]
						})]
					}, r.role))
				})
			})
		]
	});
}
//#endregion
export { AdminOverview as component };
