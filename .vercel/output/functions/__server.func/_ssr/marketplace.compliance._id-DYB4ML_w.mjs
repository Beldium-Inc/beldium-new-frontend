import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { Z as notFound, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { Cn as Ban, Dn as ArrowLeft, Et as Flag, Y as MessageSquare, d as TriangleAlert, in as CircleCheck, w as ShieldAlert } from "../_libs/lucide-react.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Textarea } from "./textarea-kko37XEX.mjs";
import { i as TabsTrigger, n as TabsContent, r as TabsList, t as Tabs } from "./tabs-CCJRliUM.mjs";
import { a as fmtDateTime, c as useDemo, i as fmtDate, o as fmtTonnes, s as fmtUsd } from "./store-YsM4WZo5.mjs";
import { t as Route } from "./marketplace.compliance._id-CuRxFxvw.mjs";
import { i as SectionCard, n as DemoNote, t as AppShell } from "./AppShell-DV89S7qu.mjs";
import { t as StatusBadge } from "./StatusBadge-D5eSpUIF.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/marketplace.compliance._id-DYB4ML_w.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var ACTIONS = [
	{
		key: "verify",
		label: "Verify",
		icon: CircleCheck,
		variant: "default"
	},
	{
		key: "request_info",
		label: "Request information",
		icon: MessageSquare,
		variant: "outline"
	},
	{
		key: "flag",
		label: "Flag",
		icon: Flag,
		variant: "outline"
	},
	{
		key: "escalate",
		label: "Escalate",
		icon: ShieldAlert,
		variant: "outline"
	},
	{
		key: "reject",
		label: "Reject",
		icon: Ban,
		variant: "destructive"
	}
];
function ReviewDetail() {
	const { id } = Route.useParams();
	const { state, applyOperatorAction, updateLimits, addNonConformity, advanceNonConformity } = useDemo();
	const app = state.applications.find((a) => a.id === id);
	const isOperator = state.role === "operator";
	const [note, setNote] = (0, import_react.useState)("");
	const [ncTitle, setNcTitle] = (0, import_react.useState)("");
	const [ncSeverity, setNcSeverity] = (0, import_react.useState)("Major");
	const [single, setSingle] = (0, import_react.useState)("");
	const [monthly, setMonthly] = (0, import_react.useState)("");
	if (!app) throw notFound();
	const run = (action) => {
		applyOperatorAction(app.id, action, note);
		toast.success(`${action.replace(/_/g, " ")} recorded on ${app.id}`, { description: note || "Status updated and audit trail entry created." });
		setNote("");
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		title: app.entityName,
		subtitle: `${app.id} · ${app.type} applicant · ${app.jurisdiction}`,
		actions: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			variant: "outline",
			size: "sm",
			asChild: true,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/marketplace/compliance",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "size-4" }), " Queue"]
			})
		}),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-6 xl:grid-cols-[1fr_340px]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0 space-y-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "surface flex flex-wrap items-center gap-4 p-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs tracking-wide text-muted-foreground uppercase",
							children: "Current status"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-1",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: app.status })
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Divider, {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs tracking-wide text-muted-foreground uppercase",
							children: "Risk"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "font-display mt-1 text-lg font-semibold",
							children: [app.riskScore, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-sm font-normal text-muted-foreground",
								children: ["/100 · ", app.riskBand]
							})]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Divider, {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs tracking-wide text-muted-foreground uppercase",
							children: "Sanctions"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-1",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: app.sanctionsScreen })
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Divider, {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs tracking-wide text-muted-foreground uppercase",
							children: "PEP"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-1",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: app.pepScreen })
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Divider, {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs tracking-wide text-muted-foreground uppercase",
							children: "Submitted"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm font-medium",
							children: fmtDate(app.submittedAt)
						})] })
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
					defaultValue: "corporate",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsList, {
							className: "flex h-auto w-full flex-wrap justify-start gap-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
									value: "corporate",
									children: "Corporate"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
									value: "ownership",
									children: "Ownership"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
									value: "reps",
									children: "Authorised reps"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
									value: "profile",
									children: app.type === "OEM" ? "Demand profile" : "Business profile"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
									value: "documents",
									children: "Documents"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
									value: "risk",
									children: "Risk"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
									value: "limits",
									children: "Limits"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
									value: "nc",
									children: "Non-conformity"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
									value: "audit",
									children: "Audit trail"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
							value: "corporate",
							className: "mt-4",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
								title: "Corporate information",
								description: "As declared and verified against registry extracts",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
									className: "grid gap-4 sm:grid-cols-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
											label: "Registered name",
											value: app.entityName
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
											label: "Applicant type",
											value: app.type
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
											label: "Jurisdiction",
											value: app.jurisdiction
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
											label: "Country of operation",
											value: app.country
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
											label: "Registration number",
											value: app.registrationNo
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
											label: "VAT / tax number",
											value: app.vatNo
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
											label: "Incorporated",
											value: fmtDate(app.incorporated)
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
											label: "Website",
											value: app.website
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
											label: "Banking reference",
											value: app.profile.banking
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
											label: "Logistics arrangement",
											value: app.profile.logistics
										})
									]
								})
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
							value: "ownership",
							className: "mt-4",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionCard, {
								title: "Ownership & control",
								description: "Beneficial owners above 5%, with PEP flags",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Table, {
									head: [
										"Holder",
										"Type",
										"Country",
										"Holding",
										"PEP"
									],
									rows: app.ownership.map((o) => [
										o.name,
										o.type,
										o.country,
										`${o.pct}%`,
										o.pep ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: "review" }, o.name) : "No"
									])
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-3 text-xs text-muted-foreground",
									children: [
										"Aggregate declared holding: ",
										app.ownership.reduce((s, o) => s + o.pct, 0),
										"%"
									]
								})]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
							value: "reps",
							className: "mt-4",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
								title: "Authorised representatives",
								description: "Signatories permitted to bind the entity",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Table, {
									head: [
										"Name",
										"Role",
										"Email",
										"Phone",
										"ID verified"
									],
									rows: app.reps.map((r) => [
										r.name,
										r.role,
										r.email,
										r.phone,
										r.idVerified ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: "verified" }, r.email) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: "pending" }, r.email)
									])
								})
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
							value: "profile",
							className: "mt-4",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
								title: app.type === "OEM" ? "Demand profile" : "Business profile",
								description: app.profile.headline,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
									className: "grid gap-4 sm:grid-cols-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
											label: "Commodities",
											value: app.profile.commodities.join(", ")
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
											label: app.type === "Offtaker" ? "Annual offtake demand" : "Annual demand",
											value: fmtTonnes(app.profile.annualDemandTonnes ?? 0)
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
											label: "Target markets",
											value: app.profile.markets.join(", ")
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
											label: "Years trading",
											value: String(app.profile.yearsTrading)
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
											label: "Declared turnover",
											value: fmtUsd(app.profile.turnoverUsd)
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
											label: "Requested limit vs turnover",
											value: `${(app.limits.proposedMonthlyUsd / app.profile.turnoverUsd).toFixed(2)}x`
										})
									]
								})
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
							value: "documents",
							className: "mt-4",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
								title: "Documents",
								description: "KYC pack completeness and expiry tracking",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Table, {
									head: [
										"Document",
										"Category",
										"Uploaded",
										"Expires",
										"Status"
									],
									rows: app.documents.map((d) => [
										d.name,
										d.kind,
										fmtDate(d.uploadedAt),
										d.expires ? fmtDate(d.expires) : "-",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: d.status }, d.id)
									])
								})
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
							value: "risk",
							className: "mt-4",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionCard, {
								title: "Risk explanation",
								description: `Model v3.2: composite score ${app.riskScore}/100 (${app.riskBand} band)`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "space-y-4",
									children: app.riskFactors.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between gap-3 text-sm",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-medium",
												children: f.label
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-muted-foreground",
												children: [
													"+",
													f.weight,
													" pts"
												]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-muted",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "h-full rounded-full bg-primary",
												style: { width: `${Math.min(100, f.weight * 4)}%` }
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-1 text-xs text-muted-foreground",
											children: f.note
										})
									] }, f.label))
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DemoNote, { children: "Scores are illustrative. Bands: 0–29 Low, 30–59 Medium, 60+ High (enhanced due diligence and committee sign-off required)." })]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
							value: "limits",
							className: "mt-4",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionCard, {
								title: "Transaction limits",
								description: "Proposed by applicant, approved by the compliance desk",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
									className: "grid gap-4 sm:grid-cols-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
											label: "Proposed single transaction",
											value: fmtUsd(app.limits.proposedSingleTxnUsd)
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
											label: "Proposed monthly volume",
											value: fmtUsd(app.limits.proposedMonthlyUsd)
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
											label: "Approved single transaction",
											value: app.limits.approvedSingleTxnUsd ? fmtUsd(app.limits.approvedSingleTxnUsd) : "Not approved"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
											label: "Approved monthly volume",
											value: app.limits.approvedMonthlyUsd ? fmtUsd(app.limits.approvedMonthlyUsd) : "Not approved"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
											label: "Settlement tenor",
											value: `${app.limits.tenorDays} days`
										})
									]
								}), isOperator && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-5 grid gap-3 border-t border-border pt-4 sm:grid-cols-[1fr_1fr_auto] sm:items-end",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "text-sm",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "mb-1 block text-muted-foreground",
												children: "Approve single txn ($m)"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												value: single,
												onChange: (e) => setSingle(e.target.value),
												placeholder: "250"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "text-sm",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "mb-1 block text-muted-foreground",
												children: "Approve monthly ($m)"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												value: monthly,
												onChange: (e) => setMonthly(e.target.value),
												placeholder: "600"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											onClick: () => {
												const s = Number(single) * 1e6;
												const m = Number(monthly) * 1e6;
												if (!s || !m) {
													toast.error("Enter both limits in $ millions.");
													return;
												}
												updateLimits(app.id, s, m);
												setSingle("");
												setMonthly("");
												toast.success("Transaction limits updated");
											},
											children: "Apply limits"
										})
									]
								})]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
							value: "nc",
							className: "mt-4",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionCard, {
								title: "Non-conformity workflow",
								description: "Raise → remediation → closed",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
									className: "space-y-3",
									children: [app.nonConformities.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
										className: "text-sm text-muted-foreground",
										children: "No non-conformities recorded."
									}), app.nonConformities.map((nc) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "rounded-md border border-border p-4",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-wrap items-center gap-2",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-medium",
														children: nc.title
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: nc.status }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "ml-auto text-xs text-muted-foreground",
														children: [
															nc.id,
															" · ",
															nc.severity,
															" · raised ",
															fmtDate(nc.raisedAt)
														]
													})
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mt-2 text-sm text-muted-foreground",
												children: nc.note
											}),
											isOperator && nc.status !== "closed" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												variant: "outline",
												size: "sm",
												className: "mt-3",
												onClick: () => {
													advanceNonConformity(app.id, nc.id);
													toast.success(nc.status === "open" ? `${nc.id} moved to remediation` : `${nc.id} closed`);
												},
												children: nc.status === "open" ? "Move to remediation" : "Close non-conformity"
											})
										]
									}, nc.id))]
								}), isOperator && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-5 space-y-3 border-t border-border pt-4",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm font-medium",
											children: "Raise a non-conformity"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											value: ncTitle,
											onChange: (e) => setNcTitle(e.target.value),
											placeholder: "e.g. Certified UBO register outstanding"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap gap-2",
											children: [[
												"Minor",
												"Major",
												"Critical"
											].map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												size: "sm",
												variant: ncSeverity === s ? "default" : "outline",
												onClick: () => setNcSeverity(s),
												children: s
											}, s)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
												size: "sm",
												className: "ml-auto",
												onClick: () => {
													if (!ncTitle.trim()) {
														toast.error("Describe the non-conformity first.");
														return;
													}
													addNonConformity(app.id, ncTitle, ncSeverity, note || "Remediation evidence required from applicant.");
													setNcTitle("");
													toast.success(`${ncSeverity} non-conformity raised`);
												},
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "size-4" }), " Raise"]
											})]
										})
									]
								})]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
							value: "audit",
							className: "mt-4",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
								title: "Audit trail",
								description: "Immutable record of decisions and screening events",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
									className: "relative space-y-5 border-l border-border pl-5",
									children: app.audit.map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute -left-[5px] mt-1.5 size-2.5 rounded-full bg-primary" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm font-medium",
											children: e.action
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs text-muted-foreground",
											children: [
												fmtDateTime(e.at),
												" · ",
												e.actor
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-1 text-sm text-muted-foreground",
											children: e.detail
										})
									] }, e.id))
								})
							})
						})
					]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "space-y-6",
				children: [isOperator ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionCard, {
					title: "Decision",
					description: "Actions are recorded in the audit trail",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
							value: note,
							onChange: (e) => setNote(e.target.value),
							placeholder: "Reviewer note (optional), rationale, conditions, information requested…",
							rows: 4
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-3 grid gap-2",
							children: ACTIONS.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: a.variant,
								onClick: () => run(a.key),
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(a.icon, { className: "size-4" }),
									" ",
									a.label
								]
							}, a.key))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DemoNote, { children: "Verify auto-approves the proposed limits; Flag and Reject zero them. Escalate routes the file to the credit & compliance committee." })
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
					title: "What happens next",
					description: "Your onboarding progress",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
						className: "space-y-3 text-sm text-muted-foreground",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: ["Status: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: app.status })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [app.nonConformities.filter((n) => n.status !== "closed").length, " open item(s) requiring your action."] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
								"Approved trading limit:",
								" ",
								app.limits.approvedMonthlyUsd ? fmtUsd(app.limits.approvedMonthlyUsd) : "pending decision",
								" ",
								"per month."
							] })
						]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
					title: "Screening summary",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
						className: "space-y-3 text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Sanctions lists",
								value: app.sanctionsScreen === "clear" ? "No matches" : "Manual review required"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "PEP",
								value: app.pepScreen === "clear" ? "No matches" : "Potential match: see ownership"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Adverse media",
								value: app.riskBand === "High" ? "Findings present" : "No material findings"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Documents outstanding",
								value: String(app.documents.filter((d) => d.status !== "verified").length)
							})
						]
					})
				})]
			})]
		})
	});
}
function Divider() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "hidden h-10 w-px bg-border sm:block" });
}
function Field({ label, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
		className: "text-xs tracking-wide text-muted-foreground uppercase",
		children: label
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
		className: "mt-0.5 text-sm font-medium break-words",
		children: value
	})] });
}
function Table({ head, rows }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "-mx-5 overflow-x-auto px-5",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
			className: "w-full min-w-[620px] text-sm",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", {
				className: "border-b border-border text-left text-xs tracking-wide text-muted-foreground uppercase",
				children: head.map((h) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
					className: "py-2 pr-4 font-medium",
					children: h
				}, h))
			}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: rows.map((r, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", {
				className: "border-b border-border/70 last:border-0",
				children: r.map((c, j) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
					className: "py-3 pr-4 align-top",
					children: c
				}, j))
			}, i)) })]
		})
	});
}
//#endregion
export { ReviewDetail as component };
