import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { Qt as Circle, fn as Check, st as LoaderCircle } from "../_libs/lucide-react.mjs";
import { r as useApp } from "./store-CYv43-VL.mjs";
import { c as Pill, f as ScoreBar, h as usePartnerChecklist, o as PageHeader, s as Panel, t as AppShell } from "./AppShell-Bs0XCgDv.mjs";
import { t as ConditionList } from "./conditions-BSgh2fuD.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/logistics.partner.application-CzzTio6A.js
var import_jsx_runtime = require_jsx_runtime();
var STAGES = [
	{
		name: "Company registration",
		detail: "CAC records, TIN and directors submitted",
		state: "done"
	},
	{
		name: "Fleet & driver declaration",
		detail: "12 vehicles and 14 drivers registered",
		state: "done"
	},
	{
		name: "Compliance review",
		detail: "Reviewer Ngozi Adeyemi is working through 9 check domains",
		state: "active"
	},
	{
		name: "Additional information",
		detail: "Mineral transport authorisation outstanding",
		state: "active"
	},
	{
		name: "Decision",
		detail: "Approval, conditional approval or rejection issued",
		state: "todo"
	},
	{
		name: "Continuous monitoring",
		detail: "Automatic expiry and risk monitoring begins",
		state: "todo"
	}
];
function ApplicationPage() {
	const { myCompany } = useApp();
	const c = myCompany;
	const { rows, missing } = usePartnerChecklist();
	const required = rows.filter((r) => r.required).length;
	const stages = [
		STAGES[0],
		{
			name: "Document upload",
			detail: `${required - missing.length} of ${required} required documents provided`,
			state: missing.length ? "active" : "done"
		},
		{
			...STAGES[1],
			detail: `${c.vehicles.length} vehicles and ${c.drivers.length} drivers registered`
		},
		...STAGES.slice(2)
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, {
		role: "partner",
		breadcrumbs: [{
			label: c.name,
			to: "/logistics/partner"
		}, { label: "Application progress" }],
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
				title: "Application progress",
				description: `Submitted ${c.submitted} · reviewer ${c.reviewer} · status ${c.status}`
			}),
			(c.conditions ?? []).length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				className: "mb-4",
				title: "Approval conditions",
				description: "Upload the evidence each condition asks for. A compliance officer reviews it and resolves the condition.",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConditionList, {
					company: c,
					mode: "applicant"
				})
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 lg:grid-cols-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
					className: "lg:col-span-2",
					title: "Onboarding stages",
					bodyClassName: "p-5",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
						className: "space-y-4",
						children: stages.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col items-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "grid h-7 w-7 place-items-center rounded-full text-white " + (s.state === "done" ? "bg-[var(--brand)]" : s.state === "active" ? "bg-[var(--link)]" : "bg-muted text-muted-foreground"),
									children: s.state === "done" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3.5 w-3.5" }) : s.state === "active" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-3.5 w-3.5 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Circle, { className: "h-3 w-3" })
								}), i < stages.length - 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "mt-1 w-px flex-1 bg-border" }) : null]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "pb-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-medium text-[var(--brand)]",
									children: s.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted-foreground",
									children: s.detail
								})]
							})]
						}, s.name))
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
						title: "Completion",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScoreBar, {
							label: "Overall application",
							value: 78
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 space-y-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScoreBar, {
								label: "Documents provided",
								value: 90
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScoreBar, {
								label: "Checks cleared",
								value: 67
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
						title: "What happens next",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
							className: "space-y-2 text-xs text-muted-foreground",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Respond to the open information request before the due date." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Beldium re-runs the mineral transport check within 2 business days." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "A decision is issued and continuous monitoring begins." })
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 flex flex-wrap gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
								tone: "warning",
								children: "Mineral haulage restricted"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
								tone: "success",
								children: "General freight permitted"
							})]
						})]
					})]
				})]
			})
		]
	});
}
//#endregion
export { ApplicationPage as component };
