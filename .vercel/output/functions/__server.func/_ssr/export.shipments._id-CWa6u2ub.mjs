import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { a as useCreateShipmentChecklistItem, c as useRespondToShipmentNonConformity, i as useCloseShipmentNonConformity, l as useSetShipmentChecklistState, n as EXPORT_DOMAIN_LABELS, o as useDecideShipment, s as useRaiseShipmentNonConformity, t as EXPORT_DOMAIN_KEYS, u as useStore } from "./store-uSGHYJwz.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { $t as CircleX, d as TriangleAlert, in as CircleCheck, rn as CircleDashed } from "../_libs/lucide-react.mjs";
import { t as AppShell } from "./AppShell-CRLYGzcs.mjs";
import { a as Panel, i as FieldGrid, n as DisclaimerNote, o as Pill, t as ApplicationStatusPill } from "./ui-kit-CtS9WLHF.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Route } from "./export.shipments._id-Q934PjV9.mjs";
import { t as Textarea } from "./textarea-kko37XEX.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/export.shipments._id-CWa6u2ub.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var STATUS_FLOW = [
	"planned",
	"ready",
	"cleared",
	"shipped"
];
var CHECKLIST_STATES = [
	"pass",
	"open",
	"fail"
];
function ShipmentDetail() {
	const { id } = Route.useParams();
	const { state, user, updateShipmentStatus } = useStore();
	const shipment = state.shipments.find((s) => s.id === id);
	const createChecklistItem = useCreateShipmentChecklistItem();
	const setChecklistState = useSetShipmentChecklistState();
	const raiseNc = useRaiseShipmentNonConformity();
	const respondNc = useRespondToShipmentNonConformity();
	const closeNc = useCloseShipmentNonConformity();
	const decide = useDecideShipment();
	const [ncTitle, setNcTitle] = import_react.useState("");
	const [ncDetail, setNcDetail] = import_react.useState("");
	const [ncSeverity, setNcSeverity] = import_react.useState("major");
	const [ncDomain, setNcDomain] = import_react.useState("shipment");
	const [checklistLabel, setChecklistLabel] = import_react.useState("");
	const [checklistDomain, setChecklistDomain] = import_react.useState("shipment");
	const [rationale, setRationale] = import_react.useState("");
	const [conditions, setConditions] = import_react.useState("");
	if (!shipment) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		title: "Shipment not found",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			asChild: true,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/export/shipments",
				children: "Back to shipments"
			})
		}) })
	});
	const isOperator = user?.role === "operator";
	const exporter = state.exporters.find((e) => e.id === shipment.exporter);
	const product = state.products.find((p) => p.id === shipment.product);
	const buyer = state.buyers.find((b) => b.id === shipment.buyer);
	const application = state.applications.find((a) => a.exporter === shipment.exporter);
	const nextStatus = STATUS_FLOW[STATUS_FLOW.indexOf(shipment.status) + 1];
	const checklist = shipment.checklist ?? [];
	const nonConformities = shipment.non_conformities ?? [];
	const blocking = checklist.filter((c) => c.state === "fail");
	const openNc = nonConformities.filter((n) => n.status !== "closed");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		title: shipment.reference,
		subtitle: `${product?.name ?? ""} · ${exporter?.name ?? ""}`,
		actions: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
			tone: "neutral",
			children: shipment.status
		}),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-4 xl:grid-cols-[1.55fr_0.45fr]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
						title: "Product",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldGrid, { fields: [
							{
								label: "Product",
								value: product?.name ?? "-"
							},
							{
								label: "HS code",
								value: product?.hs_code ?? "-"
							},
							{
								label: "Quantity",
								value: `${shipment.quantity} ${shipment.unit}`
							},
							{
								label: "Estimated value",
								value: `${shipment.currency} ${Number(shipment.estimated_value).toLocaleString()}`
							}
						] })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
						title: "Buyer & destination",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldGrid, { fields: [
							{
								label: "Buyer",
								value: buyer?.name ?? "-"
							},
							{
								label: "Buyer country",
								value: buyer?.country ?? "-"
							},
							{
								label: "Destination country",
								value: shipment.destination_country
							},
							{
								label: "Port of loading",
								value: shipment.port_of_loading
							},
							{
								label: "Port of discharge",
								value: shipment.port_of_discharge
							},
							{
								label: "Expected ship date",
								value: shipment.expected_ship_date
							}
						] })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
						title: "Exporter admission status",
						children: [application ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-medium",
								children: exporter?.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-muted-foreground",
								children: [
									"Compliance score ",
									application.risk.compliance_score,
									" ·",
									" ",
									application.risk.risk_band,
									" risk"
								]
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ApplicationStatusPill, { status: application.status })]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted-foreground",
							children: "No admission application on file for this exporter."
						}), exporter && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "outline",
							size: "sm",
							className: "mt-3",
							asChild: true,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/export/exporters/$id",
								params: { id: exporter.id },
								children: "Open exporter file"
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
						title: "Readiness checklist",
						description: shipment.readiness != null ? `${shipment.readiness}% of checks passed.` : "No checklist items yet.",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3",
							children: [checklist.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start gap-2.5",
								children: [c.state === "pass" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "mt-0.5 size-4 shrink-0 text-success" }) : c.state === "fail" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "mt-0.5 size-4 shrink-0 text-destructive" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleDashed, { className: "mt-0.5 size-4 shrink-0 text-warning" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 flex-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs font-medium",
											children: [
												c.label,
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-muted-foreground",
													children: ["· ", EXPORT_DOMAIN_LABELS[c.domain]]
												})
											]
										}),
										c.detail && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] text-muted-foreground",
											children: c.detail
										}),
										isOperator && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "mt-1 flex gap-1.5",
											children: CHECKLIST_STATES.map((st) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												onClick: () => setChecklistState.mutate({
													shipmentId: shipment.id,
													itemId: c.id,
													state: st
												}, { onSuccess: () => toast.success(`${c.label} marked ${st}`) }),
												className: cn("rounded border px-1.5 py-0.5 text-[10px] font-medium uppercase", c.state === st ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground"),
												children: st
											}, st))
										})
									]
								})]
							}, c.id)), checklist.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted-foreground",
								children: "No checklist items recorded yet."
							})]
						}), isOperator && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 space-y-2 rounded-lg border border-dashed border-border p-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-medium",
								children: "Add a checklist item"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
										className: "h-9 rounded-md border border-input bg-card px-2 text-xs",
										value: checklistDomain,
										onChange: (e) => setChecklistDomain(e.target.value),
										children: EXPORT_DOMAIN_KEYS.map((k) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: k,
											children: EXPORT_DOMAIN_LABELS[k]
										}, k))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										className: "h-9 flex-1",
										placeholder: "Check label",
										value: checklistLabel,
										onChange: (e) => setChecklistLabel(e.target.value)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "sm",
										disabled: !checklistLabel.trim(),
										onClick: () => {
											createChecklistItem.mutate({
												shipmentId: shipment.id,
												domain: checklistDomain,
												label: checklistLabel
											}, { onSuccess: () => {
												setChecklistLabel("");
												toast.success("Checklist item added");
											} });
										},
										children: "Add"
									})
								]
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
						title: "Non-conformities",
						description: "Findings raised against this consignment and the exporter's responses.",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3",
							children: [nonConformities.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-lg border border-border p-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center gap-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm font-medium",
												children: n.title
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
												tone: n.severity === "critical" ? "danger" : n.severity === "major" ? "warning" : "neutral",
												children: n.severity
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
												tone: n.status === "closed" ? "success" : "info",
												children: n.status
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[11px] text-muted-foreground",
												children: EXPORT_DOMAIN_LABELS[n.domain]
											})
										]
									}),
									n.detail && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1.5 text-xs leading-relaxed text-muted-foreground",
										children: n.detail
									}),
									n.response && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-2 rounded-md bg-secondary px-3 py-2 text-xs text-muted-foreground",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-medium text-foreground",
												children: "Exporter response:"
											}),
											" ",
											n.response
										]
									}),
									isOperator && n.status !== "closed" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "sm",
										variant: "outline",
										className: "mt-3",
										onClick: () => {
											closeNc.mutate({
												shipmentId: shipment.id,
												ncId: n.id
											}, { onSuccess: () => toast.success(`Finding closed`) });
										},
										children: "Close finding"
									}),
									user?.role === "exporter" && n.status === "open" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "sm",
										variant: "outline",
										className: "mt-3",
										onClick: () => {
											respondNc.mutate({
												shipmentId: shipment.id,
												ncId: n.id,
												response: "Exporter acknowledged the finding and is preparing evidence."
											}, { onSuccess: () => toast.success("Response submitted to Beldium") });
										},
										children: "Respond to finding"
									})
								]
							}, n.id)), nonConformities.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted-foreground",
								children: "No non-conformities recorded."
							})]
						}), isOperator && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 space-y-3 rounded-lg border border-dashed border-border p-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-medium",
									children: "Raise a new non-conformity"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
										className: "h-9 rounded-md border border-input bg-card px-2 text-xs",
										value: ncDomain,
										onChange: (e) => setNcDomain(e.target.value),
										children: EXPORT_DOMAIN_KEYS.map((k) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: k,
											children: EXPORT_DOMAIN_LABELS[k]
										}, k))
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										className: "h-9 flex-1",
										placeholder: "Finding title",
										value: ncTitle,
										onChange: (e) => setNcTitle(e.target.value)
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
									rows: 2,
									placeholder: "What is wrong, and what must the exporter do?",
									value: ncDetail,
									onChange: (e) => setNcDetail(e.target.value)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-2",
									children: [[
										"minor",
										"major",
										"critical"
									].map((sev) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										onClick: () => setNcSeverity(sev),
										className: cn("rounded-full border px-3 py-1 text-xs font-medium", ncSeverity === sev ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground"),
										children: sev
									}, sev)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "sm",
										className: "ml-auto",
										disabled: !ncTitle.trim(),
										onClick: () => {
											raiseNc.mutate({
												shipmentId: shipment.id,
												domain: ncDomain,
												title: ncTitle,
												detail: ncDetail,
												severity: ncSeverity
											}, { onSuccess: () => {
												setNcTitle("");
												setNcDetail("");
												toast.success("Non-conformity raised");
											} });
										},
										children: "Raise finding"
									})]
								})
							]
						})]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [user?.role === "operator" && nextStatus && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
					title: "Advance shipment",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-muted-foreground",
						children: [
							"Mark this shipment as",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-medium text-foreground",
								children: nextStatus
							}),
							"."
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						className: "mt-3 w-full",
						onClick: () => {
							updateShipmentStatus(shipment.id, nextStatus);
							toast.success(`Shipment marked ${nextStatus}`);
						},
						children: ["Mark as ", nextStatus]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
					title: "Compliance decision",
					children: [shipment.decision_outcome ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
								tone: shipment.decision_outcome === "declined" ? "danger" : shipment.decision_outcome === "cleared" ? "success" : "warning",
								children: shipment.decision_outcome.replace(/_/g, " ")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs leading-relaxed",
								children: shipment.decision_rationale
							}),
							shipment.decision_conditions && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "rounded-md bg-warning-soft px-3 py-2 text-xs text-warning",
								children: ["Condition: ", shipment.decision_conditions]
							})
						]
					}) : isOperator ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-3",
						children: [
							(blocking.length > 0 || openNc.length > 0) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "flex items-start gap-2 rounded-md bg-danger-soft px-3 py-2 text-xs text-destructive",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "mt-0.5 size-3.5 shrink-0" }),
									blocking.length,
									" blocking check(s) and ",
									openNc.length,
									" open non-conformity(ies) must be resolved before clearance."
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
								rows: 3,
								placeholder: "Decision rationale",
								value: rationale,
								onChange: (e) => setRationale(e.target.value)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
								rows: 2,
								placeholder: "Conditions (optional)",
								value: conditions,
								onChange: (e) => setConditions(e.target.value)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										disabled: !rationale.trim() || blocking.length > 0 || openNc.length > 0,
										onClick: () => {
											decide.mutate({
												shipmentId: shipment.id,
												outcome: "cleared",
												rationale
											}, { onSuccess: () => toast.success("Compliance record issued") });
										},
										children: "Clear consignment"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										variant: "outline",
										disabled: !rationale.trim() || !conditions.trim(),
										onClick: () => {
											decide.mutate({
												shipmentId: shipment.id,
												outcome: "conditionally_cleared",
												rationale,
												conditions
											}, { onSuccess: () => toast.success("Conditional compliance record issued") });
										},
										children: "Clear with conditions"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										variant: "outline",
										disabled: !rationale.trim(),
										className: "text-destructive",
										onClick: () => {
											decide.mutate({
												shipmentId: shipment.id,
												outcome: "declined",
												rationale
											}, { onSuccess: () => toast.error("Consignment declined") });
										},
										children: "Decline"
									})
								]
							})
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: "No decision has been issued yet. Beldium will publish the outcome here once the review closes."
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DisclaimerNote, { className: "mt-4" })]
				})]
			})]
		})
	});
}
//#endregion
export { ShipmentDetail as component };
