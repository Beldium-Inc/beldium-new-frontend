import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { u as useStore } from "./store-uSGHYJwz.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as AppShell } from "./AppShell-CRLYGzcs.mjs";
import { a as Panel, c as Stat, n as DisclaimerNote, o as Pill, t as ApplicationStatusPill } from "./ui-kit-CtS9WLHF.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/export.oversight-B9-pW_f4.js
var import_jsx_runtime = require_jsx_runtime();
var DECIDED = /* @__PURE__ */ new Set([
	"approved",
	"conditionally_approved",
	"rejected"
]);
function OversightPage() {
	const { state } = useStore();
	const approved = state.applications.filter((a) => a.status === "approved" || a.status === "conditionally_approved");
	const highRisk = state.applications.filter((a) => a.risk.risk_band === "high");
	const open = state.applications.filter((a) => !DECIDED.has(a.status));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, {
		title: "Regulatory oversight",
		subtitle: "Read-only visibility across Beldium compliance activity",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 sm:grid-cols-2 xl:grid-cols-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						label: "Exporters monitored",
						value: state.exporters.length
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						label: "Approved",
						value: approved.length,
						tone: "success",
						hint: "Approved or conditional"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						label: "High risk",
						value: highRisk.length,
						tone: "danger"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						label: "Open applications",
						value: open.length,
						tone: "warning"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				title: "Exporter register",
				description: "Oversight users can view records but cannot edit them.",
				bodyClassName: "p-0",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "divide-y divide-border",
					children: state.exporters.map((e) => {
						const application = state.applications.find((a) => a.exporter === e.id);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-col gap-3 px-5 py-4 lg:flex-row lg:items-center lg:justify-between",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
											to: "/export/exporters/$id",
											params: { id: e.id },
											className: "font-display text-sm font-semibold hover:underline",
											children: e.name
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ApplicationStatusPill, { status: application?.status ?? "not_started" }),
										application && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Pill, {
											tone: application.risk.risk_band === "high" ? "danger" : application.risk.risk_band === "medium" ? "warning" : "success",
											children: [
												"Risk ",
												application.risk.compliance_score,
												" · ",
												application.risk.risk_band
											]
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-1 text-xs text-muted-foreground",
									children: [
										e.reference,
										" · ",
										e.destinations.join(", ") || "No destinations listed"
									]
								})]
							})
						}, e.id);
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
				title: "Scope of this view",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "space-y-2 text-xs leading-relaxed text-muted-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "View compliance records, domain reviews and audit trails." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "No editing of exporter records, documents or decisions." })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DisclaimerNote, { className: "mt-4" })]
			})
		]
	});
}
//#endregion
export { OversightPage as component };
