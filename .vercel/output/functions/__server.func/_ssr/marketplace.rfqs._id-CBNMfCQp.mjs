import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { S as useNavigate, Z as notFound, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { D as Send, Dn as ArrowLeft, R as Radio, Z as MessageSquareText, nt as Mail, pn as CheckCheck, xn as Bell } from "../_libs/lucide-react.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { a as fmtDateTime, c as useDemo, o as fmtTonnes, s as fmtUsd } from "./store-YsM4WZo5.mjs";
import { i as SectionCard, n as DemoNote, r as Metric, t as AppShell } from "./AppShell-DV89S7qu.mjs";
import { t as StatusBadge } from "./StatusBadge-D5eSpUIF.mjs";
import { t as Route } from "./marketplace.rfqs._id-CnADPgqu.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/marketplace.rfqs._id-CBNMfCQp.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function RfqDetail() {
	const { id } = Route.useParams();
	const navigate = useNavigate();
	const { state, autoAggregate, toggleAllocation, setAllocationTonnes, dispatchNotifications, acceptAggregation } = useDemo();
	const rfq = state.rfqs.find((r) => r.id === id);
	if (!rfq) throw notFound();
	const [channelFilter, setChannelFilter] = (0, import_react.useState)("all");
	const allocations = rfq.allocations.map((a) => ({
		...a,
		miner: state.miners.find((m) => m.id === a.minerId)
	}));
	const filled = allocations.reduce((s, a) => s + a.tonnes, 0);
	const accepted = allocations.filter((a) => a.state === "accepted");
	const acceptedTonnes = accepted.reduce((s, a) => s + a.tonnes, 0);
	const pct = Math.min(100, Math.round(filled / rfq.volumeTonnes * 100));
	const commitment = filled * rfq.targetPriceUsd;
	const notifications = rfq.notifications.filter((n) => channelFilter === "all" || n.channel === channelFilter);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		title: `${rfq.reference}: ${fmtTonnes(rfq.volumeTonnes)} ${rfq.commodity}`,
		subtitle: `${rfq.grade} · ${rfq.incoterm} ${rfq.destination} · ${rfq.deliveryWindow} · target $${rfq.targetPriceUsd}/t`,
		actions: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			variant: "outline",
			size: "sm",
			asChild: true,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/marketplace/rfqs",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "size-4" }), " RFQs"]
			})
		}),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-4 sm:grid-cols-2 xl:grid-cols-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
							label: "Target volume",
							value: fmtTonnes(rfq.volumeTonnes),
							hint: rfq.deliveryWindow
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
							label: "Aggregated",
							value: `${pct}%`,
							hint: `${fmtTonnes(filled)} from ${allocations.length} verified miners`,
							tone: pct >= 100 ? "success" : "warning"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
							label: "Indicative commitment",
							value: fmtUsd(commitment),
							hint: `at $${rfq.targetPriceUsd}/t`
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Metric, {
							label: "Status",
							value: rfq.status.replace(/_/g, " "),
							hint: `${rfq.notifications.length} notifications dispatched`
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionCard, {
					title: "Aggregation progress",
					description: "Verified miner capacity rolling up to the requested volume",
					actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "outline",
							size: "sm",
							onClick: () => autoAggregate(rfq.id),
							children: "Re-run matching"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							size: "sm",
							onClick: () => {
								dispatchNotifications(rfq.id);
								toast.success("Notifications dispatched", { description: "SMS, email and in-app messages queued to eligible verified miners." });
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "size-4" }), " Notify eligible miners"]
						})]
					}),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-end justify-between text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-medium",
									children: [
										fmtTonnes(filled),
										" aggregated of ",
										fmtTonnes(rfq.volumeTonnes)
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-muted-foreground",
									children: ["shortfall ", fmtTonnes(Math.max(0, rfq.volumeTonnes - filled))]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-2 flex h-3 w-full overflow-hidden rounded-full bg-muted",
								children: allocations.map((a, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									title: `${a.miner.name}: ${fmtTonnes(a.tonnes)}`,
									className: cn("h-full border-r border-card last:border-0", i % 3 === 0 ? "bg-primary" : i % 3 === 1 ? "bg-primary-soft" : "bg-info"),
									style: { width: `${a.tonnes / rfq.volumeTonnes * 100}%` }
								}, a.minerId))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-xs text-muted-foreground",
								children: "Only miners with verified compliance status are eligible for aggregation. Restricted and under-review producers are excluded automatically."
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "-mx-5 overflow-x-auto px-5",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
							className: "w-full min-w-[860px] text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "border-b border-border text-left text-xs tracking-wide text-muted-foreground uppercase",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2 pr-4 font-medium",
										children: "Miner"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2 pr-4 font-medium",
										children: "Origin"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2 pr-4 font-medium",
										children: "Grade"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2 pr-4 font-medium",
										children: "Capacity p.a."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2 pr-4 font-medium",
										children: "Allocated (t)"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2 pr-4 font-medium",
										children: "Price $/t"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2 pr-4 font-medium",
										children: "Compliance"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2 font-medium",
										children: "Allocation"
									})
								]
							}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", { children: [allocations.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "border-b border-border/70 last:border-0",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
										className: "py-3 pr-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-medium",
											children: a.miner.name
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "block text-xs text-muted-foreground",
											children: [
												"ESG ",
												a.miner.esgScore,
												"/100 · ",
												a.miner.logistics
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "py-3 pr-4",
										children: a.miner.country
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "py-3 pr-4",
										children: a.miner.grade
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "py-3 pr-4",
										children: fmtTonnes(a.miner.capacityTpa)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "py-3 pr-4",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											className: "h-8 w-28",
											value: String(a.tonnes),
											onChange: (e) => setAllocationTonnes(rfq.id, a.minerId, Number(e.target.value) || 0)
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
										className: "py-3 pr-4",
										children: ["$", a.priceUsdPerTonne]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "py-3 pr-4",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: a.miner.compliance })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "py-3",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											size: "sm",
											variant: a.state === "accepted" ? "default" : "outline",
											onClick: () => toggleAllocation(rfq.id, a.minerId),
											children: a.state === "accepted" ? "Accepted" : "Accept"
										})
									})
								]
							}, a.minerId)), allocations.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								colSpan: 8,
								className: "py-8 text-center text-sm text-muted-foreground",
								children: "No allocations yet: run matching to aggregate verified capacity."
							}) })] })]
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-6 xl:grid-cols-[1fr_380px]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
						title: "Miner notification log",
						description: "Distribution across SMS, email and in-app channels",
						actions: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap gap-1.5",
							children: [
								"all",
								"sms",
								"email",
								"in_app"
							].map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setChannelFilter(c),
								className: cn("rounded-full border px-3 py-1 text-xs font-medium transition", channelFilter === c ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground hover:border-primary/40"),
								children: c === "in_app" ? "In-app" : c.toUpperCase()
							}, c))
						}),
						children: notifications.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted-foreground",
							children: "No notifications dispatched yet. Use “Notify eligible miners” above."
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "space-y-3",
							children: notifications.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex gap-3 rounded-md border border-border p-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-md bg-secondary text-primary",
									children: n.channel === "sms" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquareText, { className: "size-4" }) : n.channel === "email" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "size-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "size-4" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center gap-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-sm font-medium",
												children: n.minerName
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: n.status === "delivered" ? "verified" : "pending" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-xs text-muted-foreground",
												children: [
													n.channel === "in_app" ? "In-app" : n.channel.toUpperCase(),
													" ·",
													" ",
													fmtDateTime(n.at)
												]
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-sm text-muted-foreground",
										children: n.preview
									})]
								})]
							}, n.id))
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionCard, {
						title: "Acceptance",
						description: "Confirm the aggregated supply pool",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
								className: "space-y-3 text-sm",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
										label: "Miners accepted",
										value: `${accepted.length} of ${allocations.length}`
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
										label: "Accepted volume",
										value: fmtTonnes(acceptedTonnes)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
										label: "Coverage of request",
										value: `${Math.round(acceptedTonnes / rfq.volumeTonnes * 100)}%`
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
										label: "Weighted price",
										value: `$${(accepted.reduce((s, a) => s + a.priceUsdPerTonne * a.tonnes, 0) / (acceptedTonnes || 1)).toFixed(2)}/t`
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-4 grid gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									disabled: allocations.length === 0,
									onClick: () => {
										acceptAggregation(rfq.id);
										toast.success("Aggregated supply accepted", { description: `${fmtTonnes(filled)} confirmed, buyer notified. Continue to transaction services.` });
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckCheck, { className: "size-4" }), " Accept aggregated supply"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "outline",
									disabled: rfq.status !== "accepted" && rfq.status !== "contracted",
									onClick: () => navigate({ to: "/marketplace/orders" }),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radio, { className: "size-4" }), " Transaction services setup"]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DemoNote, { children: "Acceptance notifies the requesting buyer/offtaker in-app, then unlocks the transaction services and finance workflow for the aggregated pool." })
						]
					})]
				})
			]
		})
	});
}
function Row({ label, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center justify-between gap-3 border-b border-border pb-2 last:border-0",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
			className: "text-muted-foreground",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
			className: "font-medium",
			children: value
		})]
	});
}
//#endregion
export { RfqDetail as component };
