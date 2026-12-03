import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { At as FileText, C as ShieldCheck, En as ArrowRight, X as MessageSquareWarning, d as TriangleAlert, in as CircleCheck, r as Users, u as Truck } from "../_libs/lucide-react.mjs";
import { r as useApp } from "./store-CYv43-VL.mjs";
import { a as KeyValue, c as Pill, f as ScoreBar, m as StatusBadge, o as PageHeader, p as StatCard, r as ComplianceBanner, s as Panel, t as AppShell } from "./AppShell-Bs0XCgDv.mjs";
import { n as MineralScore } from "./mineral-DxBAnWnU.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/logistics.partner.index-CiGDbbwz.js
var import_jsx_runtime = require_jsx_runtime();
function PartnerDashboard() {
	const { myCompany, requests, notifications } = useApp();
	const company = myCompany;
	const open = requests.filter((r) => r.companyId === company.id && r.status === "Open");
	const openConditions = (company.conditions ?? []).filter((c) => !c.cleared && c.status !== "evidence_accepted" && c.status !== "under_review");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, {
		role: "partner",
		breadcrumbs: [{ label: company.name }, { label: "Dashboard" }],
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
				title: "Compliance overview",
				description: `Beldium ID ${company.id} · application submitted ${company.submitted} · reviewer ${company.reviewer}`,
				actions: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: company.status })
			}),
			openConditions.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-4 flex flex-wrap items-center gap-3 rounded-xl border border-[var(--warning)]/40 bg-[var(--warning)]/10 px-4 py-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "h-4 w-4 text-[var(--warning)]" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "min-w-0 flex-1 text-sm text-[var(--brand)]",
						children: openConditions.length === 1 ? `1 approval condition needs your evidence: ${openConditions[0].title}.` : `${openConditions.length} approval conditions need your evidence.`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/logistics/partner/application",
						className: "inline-flex items-center gap-1 text-xs font-semibold text-[var(--link)] hover:underline",
						children: ["Open conditions ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-3.5 w-3.5" })]
					})
				]
			}) : null,
			(company.restrictions ?? []).map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ComplianceBanner, {
				tone: "warning",
				title: `${r.scope} restricted`,
				body: r.reason
			}, r.id)),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3 sm:grid-cols-2 xl:grid-cols-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Verification status",
						value: company.status,
						icon: ShieldCheck,
						tone: "info"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Compliance score",
						value: `${company.riskScore}/100`,
						hint: `${company.risk} risk`,
						icon: CircleCheck,
						tone: "warning"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Open information requests",
						value: open.length,
						hint: "Action required",
						icon: MessageSquareWarning,
						tone: "danger"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Unread notices",
						value: notifications.filter((n) => n.audience.includes("partner") && !n.read).length,
						icon: TriangleAlert,
						tone: "warning"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 grid gap-4 xl:grid-cols-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
					className: "xl:col-span-2",
					title: "Outstanding information requests",
					description: "Exactly what Beldium compliance still needs from you",
					bodyClassName: "p-0",
					actions: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/logistics/partner/requests",
						className: "text-xs font-medium text-[var(--link)] hover:underline",
						children: "Open request centre"
					}),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
						className: "divide-y divide-border",
						children: [open.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "px-5 py-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-display text-sm font-semibold text-[var(--brand)]",
											children: r.reason
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Pill, {
											tone: "warning",
											children: ["Due ", r.due]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "ml-auto text-xs text-muted-foreground",
											children: r.id
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1.5 text-sm text-muted-foreground",
									children: r.message
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "mt-2 space-y-1",
									children: r.items.map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "flex items-center gap-2 text-xs text-[var(--brand)]",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-3.5 w-3.5 text-[var(--warning)]" }),
											" ",
											i
										]
									}, i))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/logistics/partner/requests",
									className: "mt-3 inline-flex items-center gap-1.5 rounded-lg bg-[var(--brand)] px-3 py-2 text-xs font-medium text-white hover:bg-[var(--brand)]/90",
									children: ["Upload & reply ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-3.5 w-3.5" })]
								})
							]
						}, r.id)), open.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
							className: "px-5 py-10 text-center text-sm text-muted-foreground",
							children: "Nothing outstanding: you're all caught up."
						}) : null]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
						title: "Compliance health",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScoreBar, {
									label: "Fleet",
									value: company.scores.fleet
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScoreBar, {
									label: "Drivers",
									value: company.scores.drivers
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScoreBar, {
									label: "Insurance",
									value: company.scores.insurance
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScoreBar, {
									label: "Health & safety",
									value: company.scores.safety
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MineralScore, { company })
							]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
						title: "Company at a glance",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyValue, { items: [
							{
								label: "RC number",
								value: company.rcNumber
							},
							{
								label: "Head office",
								value: company.location
							},
							{
								label: "Fleet",
								value: `${company.fleetSize} vehicles`
							},
							{
								label: "Drivers",
								value: `${company.driverCount}`
							}
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 flex gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/logistics/partner/fleet",
								className: "inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-2 text-xs font-medium text-[var(--brand)] hover:border-[var(--link)]/50",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Truck, { className: "h-3.5 w-3.5" }), " Fleet"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/logistics/partner/drivers",
								className: "inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-2 text-xs font-medium text-[var(--brand)] hover:border-[var(--link)]/50",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "h-3.5 w-3.5" }), " Drivers"]
							})]
						})]
					})]
				})]
			})
		]
	});
}
//#endregion
export { PartnerDashboard as component };
