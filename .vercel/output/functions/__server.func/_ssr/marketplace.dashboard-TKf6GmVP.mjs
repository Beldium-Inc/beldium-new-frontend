import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { B as Plus, Tn as ArrowUpRight } from "../_libs/lucide-react.mjs";
import { c as useDemo, i as fmtDate, n as ROLE_LABEL, o as fmtTonnes, s as fmtUsd } from "./store-YsM4WZo5.mjs";
import { i as SectionCard, r as Metric, t as AppShell } from "./AppShell-DV89S7qu.mjs";
import { t as StatusBadge } from "./StatusBadge-D5eSpUIF.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/marketplace.dashboard-TKf6GmVP.js
var import_jsx_runtime = require_jsx_runtime();
function Dashboard() {
	const { state } = useDemo();
	const role = state.role;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		title: `${ROLE_LABEL[role]} dashboard`,
		subtitle: role === "operator" ? "Partner onboarding, screening and non-conformity oversight" : "Demand, supply coverage and transaction readiness",
		actions: role === "operator" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			asChild: true,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/marketplace/compliance",
				children: "Open application queue"
			})
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			asChild: true,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/marketplace/rfqs",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }), " New RFQ"]
			})
		}),
		children: role === "operator" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OperatorDashboard, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PartnerDashboard, {})
	});
}
function OperatorDashboard() {
	const { state } = useDemo();
	const apps = state.applications;
	const count = (s) => apps.filter((a) => a.status === s).length;
	const openNc = apps.flatMap((a) => a.nonConformities.filter((n) => n.status !== "closed").map((n) => ({
		...n,
		app: a
	})));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-4 sm:grid-cols-2 xl:grid-cols-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
					label: "Awaiting triage",
					value: String(count("pending")),
					hint: "New applications"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
					label: "Under review",
					value: String(count("under_review") + count("info_requested") + count("escalated")),
					hint: "In progress with the desk"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
					label: "Verified partners",
					value: String(count("verified")),
					tone: "success",
					hint: "Trading enabled"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
					label: "Open non-conformities",
					value: String(openNc.length),
					tone: openNc.some((n) => n.severity === "Critical") ? "danger" : "warning",
					hint: openNc.some((n) => n.severity === "Critical") ? "Includes 1 critical" : "Remediation tracked"
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-6 xl:grid-cols-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
				className: "xl:col-span-2",
				title: "Application queue",
				description: "Newest first: highest risk band highlighted",
				actions: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "outline",
					size: "sm",
					asChild: true,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/marketplace/compliance",
						children: "Full queue"
					})
				}),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "divide-y divide-border",
					children: apps.slice(0, 5).map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex flex-wrap items-center gap-3 py-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/marketplace/compliance/$id",
									params: { id: a.id },
									className: "font-medium hover:underline",
									children: a.entityName
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-muted-foreground",
									children: [
										a.id,
										" · ",
										a.type,
										" · ",
										a.country,
										" · submitted ",
										fmtDate(a.submittedAt)
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-xs text-muted-foreground",
								children: [
									"Risk ",
									a.riskScore,
									"/100 · ",
									a.riskBand
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: a.status })
						]
					}, a.id))
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
				title: "Non-conformity workflow",
				description: "Open and remediating items",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "space-y-3",
					children: [openNc.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
						className: "text-sm text-muted-foreground",
						children: "No open non-conformities."
					}), openNc.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "rounded-md border border-border p-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-sm font-medium",
									children: n.title
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: n.status })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1 text-xs text-muted-foreground",
								children: [
									n.id,
									" · ",
									n.severity,
									" · ",
									n.app.entityName
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/marketplace/compliance/$id",
								params: { id: n.app.id },
								className: "mt-2 inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline",
								children: ["Open review ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "size-3" })]
							})
						]
					}, n.id))]
				})
			})]
		})]
	});
}
function PartnerDashboard() {
	const { state } = useDemo();
	const role = state.role;
	const rfqs = state.rfqs;
	const activeRfq = rfqs.find((r) => r.status !== "contracted") ?? rfqs[0];
	const contracted = state.orders.reduce((s, o) => s + o.tonnes, 0);
	const ownApp = state.applications.find((a) => role === "offtaker" ? a.id === "APP-2041" : role === "buyer" ? a.id === "APP-2026" : a.id === "APP-2029");
	const demandTarget = role === "oem" ? 9e5 : role === "offtaker" ? 12e5 : 34e4;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-4 sm:grid-cols-2 xl:grid-cols-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
					label: role === "oem" ? "Plant demand (annual)" : "Programme demand (annual)",
					value: fmtTonnes(demandTarget),
					hint: role === "oem" ? "18 GWh cell capacity" : "Manganese ore equivalent"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
					label: "Contracted cover",
					value: `${Math.round(contracted / demandTarget * 100)}%`,
					hint: `${fmtTonnes(contracted)} secured`,
					tone: "success"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
					label: "Open RFQs",
					value: String(rfqs.filter((r) => r.status !== "contracted").length),
					hint: "Matching or awaiting acceptance"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
					label: "Compliance standing",
					value: ownApp ? ownApp.status.replace(/_/g, " ") : "-",
					hint: ownApp ? `${ownApp.id} · risk ${ownApp.riskScore}/100` : void 0,
					tone: ownApp?.status === "verified" ? "success" : "warning"
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-6 xl:grid-cols-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
				className: "xl:col-span-2",
				title: "Active RFQ pipeline",
				description: "Aggregation and acceptance status",
				actions: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					size: "sm",
					asChild: true,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/marketplace/rfqs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }), " Create RFQ"]
					})
				}),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "divide-y divide-border",
					children: rfqs.map((r) => {
						const filled = r.allocations.reduce((s, a) => s + a.tonnes, 0);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "py-3",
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
											className: "ml-auto text-xs text-muted-foreground",
											children: [
												fmtTonnes(filled),
												" of ",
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
										" · target $",
										r.targetPriceUsd,
										"/t"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-2 h-1.5 w-full overflow-hidden rounded-full bg-muted",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "h-full rounded-full bg-primary",
										style: { width: `${Math.min(100, filled / r.volumeTonnes * 100)}%` }
									})
								})
							]
						}, r.id);
					})
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
					title: "Finance readiness",
					description: "Current programme funding gap",
					children: activeRfq ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-3 text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
								label: "Total offtake commitment",
								value: fmtUsd(activeRfq.finance?.totalCommitmentUsd ?? 6e8)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
								label: "Buyer contribution",
								value: fmtUsd(activeRfq.finance?.buyerContributionUsd ?? 1e8)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
								label: "Financing required",
								value: fmtUsd(activeRfq.finance?.requiredUsd ?? 5e8),
								strong: true
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "outline",
								className: "w-full",
								asChild: true,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/marketplace/finance",
									children: "Open finance workspace"
								})
							})
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted-foreground",
						children: "No active programme."
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
					title: "Recent notifications",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "space-y-3",
						children: state.notifications.filter((n) => n.audience === role || n.audience === "all").slice(0, 4).map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-medium",
								children: n.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground",
								children: n.body
							})]
						}, n.id))
					})
				})]
			})]
		})]
	});
}
function Row({ label, value, strong }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center justify-between gap-3 border-b border-border pb-2 last:border-0",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-muted-foreground",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: strong ? "font-display text-base font-semibold" : "font-medium",
			children: value
		})]
	});
}
//#endregion
export { Dashboard as component };
