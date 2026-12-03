import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { b as Link, g as Outlet, p as useRouterState } from "../_libs/@tanstack/react-router+[...].mjs";
import { Ht as Eye, St as Funnel, X as MessageSquareWarning, a as UserPlus, nn as CirclePlay } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { r as useApp } from "./store-CYv43-VL.mjs";
import { c as Pill, d as RiskBadge, m as StatusBadge, o as PageHeader, s as Panel, t as AppShell } from "./AppShell-Bs0XCgDv.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/logistics.operator.applications-Ba8MXP1B.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var describeError = (err) => err instanceof Error ? err.message : "Please try again.";
function ApplicationsRoute() {
	if (useRouterState({ select: (s) => s.location.pathname !== "/logistics/operator/applications" && s.location.pathname !== "/logistics/operator/applications/" })) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ApplicationsList, {});
}
function ApplicationsList() {
	const { companies, claimApplication, startReview } = useApp();
	const [query, setQuery] = import_react.useState("");
	const [status, setStatus] = import_react.useState("All");
	const [risk, setRisk] = import_react.useState("All");
	const rows = companies.filter((c) => (status === "All" || c.status === status) && (risk === "All" || c.risk === risk) && (c.name.toLowerCase().includes(query.toLowerCase()) || c.id.toLowerCase().includes(query.toLowerCase()) || c.location.toLowerCase().includes(query.toLowerCase())));
	const statuses = ["All", ...Array.from(new Set(companies.map((c) => c.status)))];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, {
		role: "operator",
		breadcrumbs: [{
			label: "Compliance Operations",
			to: "/logistics/operator"
		}, { label: "Applications" }],
		search: {
			value: query,
			onChange: setQuery,
			placeholder: "Search company, ID or location…"
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
				title: "Applications",
				description: "Every onboarding and re-verification case in the Beldium register.",
				actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Pill, {
					tone: "info",
					children: [
						rows.length,
						" of ",
						companies.length,
						" shown"
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				bodyClassName: "p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Funnel, { className: "h-3.5 w-3.5" }), " Filters"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							value: status,
							onChange: (e) => setStatus(e.target.value),
							className: "rounded-lg border border-input bg-white px-3 py-1.5 text-xs text-[var(--brand)] outline-none focus:border-[var(--link)]",
							children: statuses.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: s }, s))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							value: risk,
							onChange: (e) => setRisk(e.target.value),
							className: "rounded-lg border border-input bg-white px-3 py-1.5 text-xs text-[var(--brand)] outline-none focus:border-[var(--link)]",
							children: [
								"All",
								"Low",
								"Medium",
								"High"
							].map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", { children: [s, " risk"] }, s))
						}),
						(status !== "All" || risk !== "All" || query) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => {
								setStatus("All");
								setRisk("All");
								setQuery("");
							},
							className: "text-xs font-medium text-[var(--link)] hover:underline",
							children: "Clear"
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				className: "mt-4",
				bodyClassName: "p-0",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "overflow-x-auto",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "w-full min-w-[1080px] text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							className: "border-b border-border bg-muted/60 text-left text-[11px] tracking-wide text-muted-foreground uppercase",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-5 py-3 font-semibold",
									children: "Company"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-3 py-3 font-semibold",
									children: "ID"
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
									children: "Status"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-3 py-3 font-semibold",
									children: "Risk"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-3 py-3 font-semibold",
									children: "Submitted"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-3 py-3 font-semibold",
									children: "Reviewer"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-3 py-3 font-semibold",
									children: "Activity"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-5 py-3 text-right font-semibold",
									children: "Actions"
								})
							]
						}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", {
							className: "divide-y divide-border",
							children: [rows.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "hover:bg-muted/40",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
										className: "px-5 py-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
											to: "/logistics/operator/applications/$companyId",
											params: { companyId: c.id },
											search: { tab: "overview" },
											className: "font-medium text-[var(--brand)] hover:text-[var(--link)]",
											children: c.name
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-muted-foreground",
											children: c.services[0]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-3 py-3 text-xs text-muted-foreground",
										children: c.id
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
										className: "px-3 py-3 text-xs",
										children: [
											c.location,
											", ",
											c.state
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
										className: "px-3 py-3 text-xs",
										children: [
											c.fleetSize,
											" veh · ",
											c.driverCount,
											" drv"
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-3 py-3",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: c.status })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-3 py-3",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RiskBadge, {
											risk: c.risk,
											score: c.riskScore
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-3 py-3 text-xs text-muted-foreground",
										children: c.submitted
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-3 py-3 text-xs",
										children: c.claim === "mine" ? "You" : c.reviewer
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-3 py-3 text-xs text-muted-foreground",
										children: c.lastActivity
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-5 py-3",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-end gap-1",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
													to: "/logistics/operator/applications/$companyId",
													params: { companyId: c.id },
													search: { tab: "overview" },
													title: "View company",
													className: "rounded-md border border-border p-1.5 text-[var(--brand)] hover:border-[var(--link)]/50 hover:text-[var(--link)]",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "h-3.5 w-3.5" })
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													title: c.claim === "mine" ? "You hold this application" : c.claim === "other" ? `Claimed by ${c.reviewer}` : "Claim this application",
													disabled: c.claim !== "none" || c.status === "Not Submitted",
													onClick: () => {
														claimApplication(c.id).then(() => toast.success(`You claimed ${c.name}`)).catch((err) => toast.error("Could not claim this application", { description: describeError(err) }));
													},
													className: "rounded-md border border-border p-1.5 text-[var(--brand)] hover:border-[var(--link)]/50 hover:text-[var(--link)] disabled:cursor-not-allowed disabled:opacity-40",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, { className: "h-3.5 w-3.5" })
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
													to: "/logistics/operator/applications/$companyId",
													params: { companyId: c.id },
													search: { tab: "requests" },
													title: "Request information",
													className: "rounded-md border border-border p-1.5 text-[var(--brand)] hover:border-[var(--link)]/50 hover:text-[var(--link)]",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquareWarning, { className: "h-3.5 w-3.5" })
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													title: c.status === "Not Submitted" ? "The company has not submitted its application yet" : c.claim === "other" ? `Claimed by ${c.reviewer}` : "Claim and start the review",
													disabled: c.claim === "other" || c.status === "Not Submitted",
													onClick: () => {
														startReview(c.id).then(() => toast.success(`Review started for ${c.name}`)).catch((err) => toast.error("The review could not be started", { description: describeError(err) }));
													},
													className: "inline-flex items-center gap-1 rounded-md bg-[var(--brand)] px-2 py-1.5 text-[11px] font-medium text-white hover:bg-[var(--brand)]/90 disabled:cursor-not-allowed disabled:opacity-40",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CirclePlay, { className: "h-3.5 w-3.5" }), " Review"]
												})
											]
										})
									})
								]
							}, c.id)), rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								colSpan: 10,
								className: "px-5 py-10 text-center text-sm text-muted-foreground",
								children: "No applications match the current filters."
							}) }) : null]
						})]
					})
				})
			})
		]
	});
}
//#endregion
export { ApplicationsRoute as component };
