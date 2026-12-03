import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { C as useParams, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { $t as CircleX, At as FileText, Dn as ArrowLeft, E as Settings2, Et as Flag, Ht as Eye, Y as MessageSquare, Zt as ClipboardCheck, _t as History, d as TriangleAlert, in as CircleCheck, mt as Info, t as X, w as ShieldAlert, xt as Gauge } from "../_libs/lucide-react.mjs";
import { _ as useAppState, a as Panel, c as RegisterState, d as ScoreBar, g as statusTone, h as sectionLabel, m as processingTypeLabel, o as PanelHeader, r as PROCESSING_TYPES, s as Pill, u as SECTIONS, v as useApplicationDetail } from "./store-CaqYDyqU.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/processing.applications._id-CYKEtUkD.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var REVIEW_LABEL = {
	pending: "Pending review",
	verified: "Verified",
	rejected: "Rejected",
	info_requested: "Information requested",
	flagged: "Flagged for inspection"
};
function ApplicationReview() {
	const { id } = useParams({ from: "/processing/applications/$id" });
	const { setReview, nonConformities, addNonConformity, closeNonConformity, requestInspection, reviewDocument, addRiskCause, removeRiskCause, decide, audit, capabilities } = useAppState();
	const { application: app, isLoading, error } = useApplicationDetail(id);
	const [tab, setTab] = import_react.useState("corporate");
	const [modal, setModal] = import_react.useState(null);
	const [toast, setToast] = import_react.useState(null);
	const notify = (m) => {
		setToast(m);
		setTimeout(() => setToast(null), 3200);
	};
	if (!app) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
		className: "p-10 text-center",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RegisterState, {
			isLoading,
			error,
			empty: {
				title: "Application not found",
				body: "This reference is not in the queue, or you do not have access to it."
			}
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/processing/applications",
			className: "mt-2 inline-block text-xs text-primary hover:underline",
			children: "Back to queue"
		})]
	});
	const readOnly = !capabilities?.can_decide;
	const verifiedCount = app.review.sectionsVerified;
	const appNCs = nonConformities.filter((n) => n.applicationId === app.id);
	const typeMeta = PROCESSING_TYPES.find((p) => p.key === app.processingType);
	const section = app.sections[tab];
	const state = section.reviewState;
	const act = (s) => {
		setReview(app.id, tab, s).then(() => notify(`${sectionLabel(tab)}: ${REVIEW_LABEL[s]}`)).catch((cause) => notify(cause.message));
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		toast ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "fixed top-20 right-6 z-50 rounded-2xl border border-border bg-card px-4 py-3 text-sm shadow-[0_18px_50px_-20px_rgba(16,30,61,0.5)]",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "flex items-center gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-4 text-success-foreground" }),
					" ",
					toast
				]
			})
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/processing/applications",
			className: "inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "size-3.5" }), " Back to review queue"]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
			className: "overflow-hidden",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-start gap-4 border-b border-border bg-accent/40 px-5 py-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 flex-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
										className: "text-xl font-semibold",
										children: app.company
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
										tone: statusTone(app.stage),
										children: app.stage
									}),
									app.decision ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
										tone: statusTone(app.decision),
										children: app.decision
									}) : null
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1 text-xs text-muted-foreground",
								children: [
									app.id,
									" · ",
									app.rcNumber,
									" · TIN ",
									app.tin,
									" · submitted ",
									app.submitted
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-3 grid gap-x-8 gap-y-2 text-xs sm:grid-cols-2 lg:grid-cols-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Meta, {
										k: "Processing type",
										v: processingTypeLabel(app.processingType)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Meta, {
										k: "Facility",
										v: app.facility
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Meta, {
										k: "Location",
										v: `${app.lga} LGA, ${app.state} State`
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Meta, {
										k: "Installed capacity",
										v: app.capacity
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Meta, {
										k: "Workforce",
										v: `${app.workforce} staff`
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Meta, {
										k: "Primary contact",
										v: app.contact
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Meta, {
										k: "Email",
										v: app.email
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Meta, {
										k: "Phone",
										v: app.phone
									})
								]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "w-full max-w-xs space-y-3 rounded-2xl border border-border bg-card p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-medium text-muted-foreground",
									children: "Composite risk score"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
									tone: app.riskScore >= 55 ? "danger" : app.riskScore >= 30 ? "warning" : "success",
									children: app.riskBand.toUpperCase()
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-4xl font-semibold",
								children: app.riskScore
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScoreBar, {
								value: app.riskScore,
								tone: app.riskScore >= 55 ? "danger" : app.riskScore >= 30 ? "warning" : "success"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => setModal({ kind: "risk" }),
								className: "flex w-full items-center justify-center gap-1.5 rounded-xl border border-border px-3 py-2 text-xs font-medium hover:bg-accent",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gauge, { className: "size-3.5" }), " View cause breakdown"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 gap-2 pt-1 text-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl bg-muted px-2 py-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-sm font-semibold",
										children: [
											verifiedCount,
											"/",
											SECTIONS.length
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[10px] text-muted-foreground",
										children: "Sections verified"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl bg-muted px-2 py-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm font-semibold",
										children: appNCs.filter((n) => n.status !== "Closed").length
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[10px] text-muted-foreground",
										children: "Open NCs"
									})]
								})]
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-start gap-3 border-b border-border bg-secondary/40 px-5 py-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "mt-0.5 size-4 shrink-0 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "font-medium",
							children: ["Conditional requirements applied for ", typeMeta.label.toLowerCase()]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 flex flex-wrap gap-1.5",
							children: typeMeta.extra.map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
								tone: "info",
								children: e
							}, e))
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex gap-1 overflow-x-auto border-b border-border px-3 py-2",
					children: SECTIONS.map((s) => {
						const st = app.sections[s.key].reviewState;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => setTab(s.key),
							className: cn("flex shrink-0 items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium transition-colors", tab === s.key ? "bg-primary text-primary-foreground" : "hover:bg-accent"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: cn("size-1.5 rounded-full", st === "verified" ? "bg-success" : st === "rejected" ? "bg-destructive" : st === "info_requested" ? "bg-warning" : st === "flagged" ? "bg-secondary" : "bg-muted-foreground/40") }), s.short]
						}, s.key);
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-6 p-5 lg:grid-cols-[1.35fr_1fr]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-sm font-semibold",
								children: sectionLabel(tab)
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
								tone: state === "verified" ? "success" : state === "rejected" ? "danger" : state === "info_requested" ? "warning" : state === "flagged" ? "info" : "neutral",
								children: REVIEW_LABEL[state]
							})]
						}),
						section.notes ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-3 rounded-xl border border-warning/50 bg-warning/15 px-3 py-2 text-xs text-warning-foreground",
							children: ["Reviewer note: ", section.notes]
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
							className: "mt-4 divide-y divide-border rounded-2xl border border-border",
							children: section.fields.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2 px-4 py-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
										className: "min-w-52 text-xs text-muted-foreground",
										children: f.label
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
										className: "text-xs font-medium",
										children: f.value
									}),
									f.flag ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
										tone: f.flag === "ok" ? "success" : f.flag === "warn" ? "warning" : "danger",
										className: "ml-auto",
										children: f.flag === "ok" ? "Checked" : f.flag === "warn" ? "Attention" : "Deficiency"
									}) : null
								]
							}, f.label))
						}),
						tab === "equipment" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EquipmentVerification, {}) : null,
						tab === "inspection" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InspectionPanel, { appId: app.id }) : null
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelHeader, {
							title: "Supporting documents",
							subtitle: "Click to preview",
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "size-4" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "divide-y divide-border",
							children: section.docs.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => setModal({
									kind: "doc",
									doc: d
								}),
								className: "flex w-full items-center gap-3 px-4 py-3 text-left hover:bg-accent/60",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "flex size-8 items-center justify-center rounded-lg bg-muted",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "size-4 text-primary" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "min-w-0 flex-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "block truncate text-xs font-medium",
											children: d.name
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "block text-[11px] text-muted-foreground",
											children: [
												d.ref,
												" · ",
												d.issuer
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
										tone: d.status === "valid" ? "success" : d.status === "expiring" ? "warning" : "danger",
										children: d.status
									})
								]
							}, d.id))
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
							className: "p-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-semibold",
									children: "Reviewer actions"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-[11px] text-muted-foreground",
									children: readOnly ? "Oversight role: actions are disabled. Compliance decisions are taken by the Beldium compliance partner." : "Actions are recorded to the audit trail against your operator identity."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-3 grid grid-cols-2 gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActionBtn, {
											disabled: readOnly,
											tone: "success",
											icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-3.5" }),
											label: "Verify section",
											onClick: () => act("verified")
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActionBtn, {
											disabled: readOnly,
											tone: "danger",
											icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "size-3.5" }),
											label: "Reject section",
											onClick: () => act("rejected")
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActionBtn, {
											disabled: readOnly,
											tone: "warning",
											icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { className: "size-3.5" }),
											label: "Request information",
											onClick: () => setModal({
												kind: "info",
												section: tab
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActionBtn, {
											disabled: readOnly,
											tone: "info",
											icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flag, { className: "size-3.5" }),
											label: "Flag for inspection",
											onClick: () => {
												act("flagged");
												requestInspection(app.id).then(() => notify("Inspection requested")).catch((cause) => notify(cause.message));
											}
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActionBtn, {
											disabled: readOnly,
											tone: "neutral",
											icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "size-3.5" }),
											label: "Raise non-conformity",
											className: "col-span-2",
											onClick: () => setModal({
												kind: "nc",
												section: tab
											})
										})
									]
								})
							]
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-3 border-t border-border bg-accent/40 px-5 py-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-semibold",
							children: "Application decision"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-[11px] text-muted-foreground",
							children: [
								verifiedCount,
								" of ",
								SECTIONS.length,
								" sections verified ·",
								" ",
								appNCs.filter((n) => n.status !== "Closed").length,
								" open non-conformity(ies)"
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						disabled: readOnly,
						onClick: () => setModal({ kind: "decision" }),
						className: "rounded-xl bg-primary px-4 py-2 text-sm font-medium text-primary-foreground disabled:opacity-40",
						children: app.decision ? "Revise decision" : "Reach decision"
					})]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-6 xl:grid-cols-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelHeader, {
				title: "Non-conformities on this application",
				subtitle: "Corrective actions and evidence",
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "size-4" })
			}), appNCs.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "px-5 py-8 text-center text-xs text-muted-foreground",
				children: "No non-conformities raised."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "divide-y divide-border",
				children: appNCs.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-5 py-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-semibold",
									children: n.id
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
									tone: statusTone(n.severity),
									children: n.severity
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
									tone: statusTone(n.status),
									children: n.status
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "ml-auto text-[11px] text-muted-foreground",
									children: ["due ", n.due]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-xs font-medium",
							children: n.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-0.5 text-[11px] text-muted-foreground",
							children: [
								sectionLabel(n.section),
								" · ",
								n.detail
							]
						}),
						n.evidence ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							disabled: readOnly,
							onClick: () => setModal({
								kind: "evidence",
								ncId: n.id
							}),
							className: "mt-2 inline-flex items-center gap-1.5 rounded-lg border border-border px-2.5 py-1.5 text-[11px] font-medium hover:bg-accent disabled:opacity-40",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "size-3" }), " Review corrective-action evidence"]
						}) : null
					]
				}, n.id))
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelHeader, {
				title: "Audit timeline",
				subtitle: "Immutable record of review activity",
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(History, { className: "size-4" })
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "max-h-96 space-y-0 overflow-y-auto px-5 py-4",
				children: audit.slice(0, 12).map((e, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative flex gap-3 pb-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col items-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "mt-1 size-2 rounded-full bg-primary" }), i < 11 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-px flex-1 bg-border" }) : null]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 flex-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-medium",
									children: e.action
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10px] text-muted-foreground",
									children: e.at
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-muted-foreground",
								children: e.target
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-muted-foreground",
								children: e.detail
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-0.5 text-[10px] text-muted-foreground",
								children: [
									e.actor,
									" · ",
									e.role
								]
							})
						]
					})]
				}, e.id))
			})] })]
		}),
		modal?.kind === "risk" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Modal, {
			title: "Risk score cause breakdown",
			onClose: () => setModal(null),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs text-muted-foreground",
					children: [
						"Composite score ",
						app.riskScore,
						" / 100. Weightings derive from process class, documentary gaps, incident history and inspection record."
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 space-y-3",
					children: [app.riskCauses.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-border p-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-medium",
									children: c.cause
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
										tone: c.weight < 0 ? "success" : c.weight >= 15 ? "danger" : "warning",
										children: c.weight > 0 ? `+${c.weight}` : c.weight
									}), !readOnly ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										title: "Withdraw this cause",
										onClick: () => void removeRiskCause(app.id, c.id).catch((cause) => notify(cause.message)),
										className: "rounded-lg p-1 text-muted-foreground hover:bg-accent hover:text-foreground",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-3.5" })
									}) : null]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-[11px] text-muted-foreground",
								children: c.detail
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-2",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScoreBar, {
									value: Math.abs(c.weight) * 4,
									tone: c.weight < 0 ? "success" : c.weight >= 15 ? "danger" : "warning"
								})
							})
						]
					}, c.id)), app.riskCauses.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "py-4 text-center text-xs text-muted-foreground",
						children: "No causes recorded, so the score is zero. Add what drives the risk on this application."
					}) : null]
				}),
				!readOnly ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RiskCauseForm, { onAdd: (input) => addRiskCause(app.id, input).catch((cause) => {
					notify(cause.message);
					throw cause;
				}) }) : null
			]
		}) : null,
		modal?.kind === "doc" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Modal, {
			title: modal.doc.name,
			onClose: () => setModal(null),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 sm:grid-cols-[1fr_200px]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex h-72 flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-muted/50 text-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "size-8 text-muted-foreground" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-xs font-medium",
							children: "Document preview"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 max-w-56 text-[11px] text-muted-foreground",
							children: modal.doc.status === "missing" ? "No file has been uploaded against this requirement." : "Rendered preview of the submitted PDF (demo placeholder)."
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2 text-[11px]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KV, {
							k: "Reference",
							v: modal.doc.ref
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KV, {
							k: "Issuer",
							v: modal.doc.issuer
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KV, {
							k: "Issued",
							v: modal.doc.issued
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KV, {
							k: "Expires",
							v: modal.doc.expires ?? "No expiry"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "pt-1",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
								tone: modal.doc.status === "valid" ? "success" : modal.doc.status === "expiring" ? "warning" : "danger",
								children: modal.doc.status
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							disabled: readOnly || !modal.doc.url,
							onClick: () => {
								const doc = modal.doc;
								reviewDocument(doc.id, true).then(() => notify(`${doc.name} marked verified`)).catch((cause) => notify(cause.message));
								setModal(null);
							},
							className: "mt-2 w-full rounded-xl bg-primary px-3 py-2 text-[11px] font-medium text-primary-foreground disabled:opacity-40",
							children: "Accept document"
						})
					]
				})]
			})
		}) : null,
		modal?.kind === "info" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRequestModal, {
			section: modal.section,
			onClose: () => setModal(null),
			onSubmit: (text) => {
				setReview(app.id, modal.section, "info_requested", text).then(() => notify("Information request sent to applicant")).catch((cause) => notify(cause.message));
				setModal(null);
			}
		}) : null,
		modal?.kind === "nc" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NCModal, {
			section: modal.section,
			onClose: () => setModal(null),
			onSubmit: (title, detail, severity, due) => {
				addNonConformity({
					applicationId: app.id,
					company: app.company,
					section: modal.section,
					severity,
					title,
					detail,
					due
				}).then((reference) => notify(`${reference} raised`)).catch((cause) => notify(cause.message));
				setModal(null);
			}
		}) : null,
		modal?.kind === "evidence" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EvidenceModal, {
			nc: nonConformities.find((n) => n.id === modal.ncId),
			onClose: () => setModal(null),
			onDecide: (accept) => {
				const reference = modal.ncId;
				closeNonConformity(reference, accept, accept ? "Evidence accepted; non-conformity closed." : "Evidence insufficient; the finding stays open.").then(() => notify(accept ? `${reference} closed` : `${reference} kept open`)).catch((cause) => notify(cause.message));
				setModal(null);
			}
		}) : null,
		modal?.kind === "decision" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DecisionModal, {
			onClose: () => setModal(null),
			onSubmit: (d, note) => {
				decide(app.id, d, note).then(() => notify(`Decision recorded: ${d}`)).catch((cause) => notify(cause.message));
				setModal(null);
			}
		}) : null
	] });
}
function Meta({ k, v }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "text-[10px] tracking-wide text-muted-foreground uppercase",
		children: k
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "font-medium",
		children: v
	})] });
}
function KV({ k, v }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex justify-between gap-2 border-b border-border pb-1",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-muted-foreground",
			children: k
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-right font-medium",
			children: v
		})]
	});
}
function ActionBtn({ label, icon, onClick, tone, disabled, className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		disabled,
		onClick,
		className: cn("flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-[11px] font-medium transition-opacity hover:opacity-85 disabled:opacity-35", {
			success: "border-success bg-success/50 text-success-foreground",
			danger: "border-destructive/50 bg-destructive/15 text-destructive-foreground",
			warning: "border-warning/60 bg-warning/20 text-warning-foreground",
			info: "border-secondary bg-secondary text-secondary-foreground",
			neutral: "border-border bg-muted text-foreground"
		}[tone], className),
		children: [icon, label]
	});
}
function Modal({ title, children, onClose }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center p-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "absolute inset-0 bg-primary/45 backdrop-blur-sm",
			onClick: onClose
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-border bg-card p-6 shadow-[0_30px_80px_-30px_rgba(16,30,61,0.7)]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-4 flex items-start justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "text-base font-semibold",
					children: title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: onClose,
					className: "rounded-lg p-1 hover:bg-accent",
					"aria-label": "Close",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
				})]
			}), children]
		})]
	});
}
function InfoRequestModal({ section, onClose, onSubmit }) {
	const [text, setText] = import_react.useState("");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Modal, {
		title: `Request information: ${sectionLabel(section)}`,
		onClose,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-muted-foreground",
				children: "The applicant receives a itemised request and the section moves to “Information requested”."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
				value: text,
				onChange: (e) => setText(e.target.value),
				rows: 5,
				placeholder: "Describe precisely what must be supplied, e.g. 110% bund capacity calculation for the acid reagent store, signed by the EMP consultant.",
				className: "mt-3 w-full rounded-2xl border border-border bg-muted/40 p-3 text-xs outline-none focus:border-ring"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 flex justify-end gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: onClose,
					className: "rounded-xl border border-border px-4 py-2 text-xs",
					children: "Cancel"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					disabled: !text.trim(),
					onClick: () => onSubmit(text),
					className: "rounded-xl bg-primary px-4 py-2 text-xs font-medium text-primary-foreground disabled:opacity-40",
					children: "Send request"
				})]
			})
		]
	});
}
function NCModal({ section, onClose, onSubmit }) {
	const [title, setTitle] = import_react.useState("");
	const [detail, setDetail] = import_react.useState("");
	const [severity, setSeverity] = import_react.useState("Major");
	const [due, setDue] = import_react.useState("2026-09-15");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Modal, {
		title: `Raise non-conformity: ${sectionLabel(section)}`,
		onClose,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Finding title",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: title,
						onChange: (e) => setTitle(e.target.value),
						className: "w-full rounded-xl border border-border bg-muted/40 px-3 py-2 text-xs outline-none focus:border-ring",
						placeholder: "e.g. Effluent containment bund capacity not demonstrated"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Detail and regulatory basis",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						value: detail,
						onChange: (e) => setDetail(e.target.value),
						rows: 4,
						className: "w-full rounded-2xl border border-border bg-muted/40 p-3 text-xs outline-none focus:border-ring",
						placeholder: "Reference the requirement not met and the evidence gap observed."
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-3 sm:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Severity",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex gap-1.5",
							children: [
								"Minor",
								"Major",
								"Critical"
							].map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setSeverity(s),
								className: cn("flex-1 rounded-xl border px-2 py-2 text-[11px] font-medium", severity === s ? "border-primary bg-primary text-primary-foreground" : "border-border hover:bg-accent"),
								children: s
							}, s))
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Corrective action due",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "date",
							value: due,
							onChange: (e) => setDue(e.target.value),
							className: "w-full rounded-xl border border-border bg-muted/40 px-3 py-2 text-xs outline-none focus:border-ring"
						})
					})]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 flex justify-end gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				onClick: onClose,
				className: "rounded-xl border border-border px-4 py-2 text-xs",
				children: "Cancel"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				disabled: !title.trim(),
				onClick: () => onSubmit(title, detail, severity, due),
				className: "rounded-xl bg-primary px-4 py-2 text-xs font-medium text-primary-foreground disabled:opacity-40",
				children: "Raise non-conformity"
			})]
		})]
	});
}
function EvidenceModal({ nc, onClose, onDecide }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Modal, {
		title: `Corrective-action evidence, ${nc.id}`,
		onClose,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-medium",
				children: nc.title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 rounded-2xl border border-border p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "flex size-9 items-center justify-center rounded-xl bg-muted",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "size-4 text-primary" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-medium",
							children: nc.evidence?.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-[11px] text-muted-foreground",
							children: ["Submitted ", nc.evidence?.submitted]
						})] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-[11px] text-muted-foreground",
						children: nc.evidence?.note
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-3 grid grid-cols-3 gap-2",
						children: [
							"Photo 1",
							"Photo 2",
							"Manifest"
						].map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex h-20 items-center justify-center rounded-xl border border-dashed border-border bg-muted/50 text-[10px] text-muted-foreground",
							children: p
						}, p))
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 flex justify-end gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: () => onDecide(false),
					className: "rounded-xl border border-destructive/50 bg-destructive/15 px-4 py-2 text-xs font-medium text-destructive-foreground",
					children: "Evidence insufficient"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: () => onDecide(true),
					className: "rounded-xl bg-primary px-4 py-2 text-xs font-medium text-primary-foreground",
					children: "Accept and close NC"
				})]
			})
		]
	});
}
var DECISIONS = [
	{
		key: "Approved",
		blurb: "All sections verified, no open critical findings. Processor added to the register."
	},
	{
		key: "Conditional Approval",
		blurb: "Approved subject to closure of outstanding non-conformities within the stated period."
	},
	{
		key: "More Info Required",
		blurb: "Application returned to applicant pending specific additional evidence."
	},
	{
		key: "Rejected",
		blurb: "Application fails one or more mandatory requirements."
	}
];
function DecisionModal({ onClose, onSubmit }) {
	const [choice, setChoice] = import_react.useState("Conditional Approval");
	const [note, setNote] = import_react.useState("");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Modal, {
		title: "Reach a compliance decision",
		onClose,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-2",
				children: DECISIONS.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					onClick: () => setChoice(d.key),
					className: cn("w-full rounded-2xl border p-3 text-left", choice === d.key ? "border-primary bg-accent" : "border-border hover:bg-accent/60"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: cn("size-3 rounded-full border", choice === d.key ? "border-primary bg-primary" : "border-border") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-semibold",
							children: d.key
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 pl-5 text-[11px] text-muted-foreground",
						children: d.blurb
					})]
				}, d.key))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Decision rationale",
				className: "mt-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
					value: note,
					onChange: (e) => setNote(e.target.value),
					rows: 3,
					className: "w-full rounded-2xl border border-border bg-muted/40 p-3 text-xs outline-none focus:border-ring",
					placeholder: "Summarise the basis for the decision and any conditions attached."
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 flex justify-end gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: onClose,
					className: "rounded-xl border border-border px-4 py-2 text-xs",
					children: "Cancel"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: () => onSubmit(choice, note),
					className: "rounded-xl bg-primary px-4 py-2 text-xs font-medium text-primary-foreground",
					children: "Record decision"
				})]
			})
		]
	});
}
function Field({ label, children, className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mb-1.5 text-[11px] font-medium text-muted-foreground",
			children: label
		}), children]
	});
}
var EQUIPMENT = [
	{
		tag: "LT-01",
		item: "Leach tank train (3 × 25 m³)",
		serial: "LT-NG-22841",
		cert: "Integrity test 2025-08",
		status: "Verified"
	},
	{
		tag: "SX-02",
		item: "Solvent extraction mixer-settler",
		serial: "SX-4471",
		cert: "OEM commissioning report",
		status: "Verified"
	},
	{
		tag: "PV-03",
		item: "Pressure vessel, reagent dosing",
		serial: "PV-9920",
		cert: "PVI-2025-08 (expiring)",
		status: "Attention"
	},
	{
		tag: "WB-04",
		item: "Weighbridge 60t",
		serial: "WB-2201",
		cert: "WB-CAL-2026-19",
		status: "Verified"
	},
	{
		tag: "XRF-05",
		item: "Benchtop XRF analyser",
		serial: "XRF-7781",
		cert: "XRF-CAL-2026-2",
		status: "Verified"
	}
];
function EquipmentVerification() {
	const [checked, setChecked] = import_react.useState(["LT-01", "SX-02"]);
	const toggle = (t) => setChecked((p) => p.includes(t) ? p.filter((x) => x !== t) : [...p, t]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
		className: "mt-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelHeader, {
			title: "Equipment verification checklist",
			subtitle: `${checked.length} of ${EQUIPMENT.length} assets physically verified`,
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Settings2, { className: "size-4" })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "divide-y divide-border",
			children: EQUIPMENT.map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "flex cursor-pointer items-center gap-3 px-4 py-3 hover:bg-accent/50",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "checkbox",
						checked: checked.includes(e.tag),
						onChange: () => toggle(e.tag),
						className: "size-4 accent-[oklch(0.243_0.062_266)]"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "min-w-0 flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "block text-xs font-medium",
							children: [
								e.tag,
								" · ",
								e.item
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "block text-[11px] text-muted-foreground",
							children: [
								"Serial ",
								e.serial,
								" · ",
								e.cert
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
						tone: e.status === "Verified" ? "success" : "warning",
						children: e.status
					})
				]
			}, e.tag))
		})]
	});
}
function InspectionPanel({ appId }) {
	const { inspections } = useAppState();
	const rows = inspections.filter((i) => i.applicationId === appId);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
		className: "mt-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelHeader, {
			title: "Inspection record",
			subtitle: "Site visits linked to this application",
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipboardCheck, { className: "size-4" })
		}), rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "px-5 py-6 text-center text-xs text-muted-foreground",
			children: "No inspection raised. Use “Flag for inspection” to place this applicant in the queue."
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "divide-y divide-border",
			children: rows.map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center gap-2 px-4 py-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0 flex-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs font-medium",
						children: [
							i.id,
							" · ",
							i.type
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-[11px] text-muted-foreground",
						children: [
							i.scheduled,
							" · Inspector: ",
							i.inspector
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
					tone: statusTone(i.status),
					children: i.status
				})]
			}, i.id))
		})]
	});
}
/**
* Adding a weighted cause to an application's risk score. The score is the sum
* of its causes, so the desk can always see what a number is made of rather
* than being handed an opaque total.
*/
function RiskCauseForm({ onAdd }) {
	const [cause, setCause] = import_react.useState("");
	const [weight, setWeight] = import_react.useState("10");
	const [detail, setDetail] = import_react.useState("");
	const [busy, setBusy] = import_react.useState(false);
	const parsed = Number.parseInt(weight, 10);
	const valid = cause.trim() !== "" && Number.isInteger(parsed) && parsed >= 1 && parsed <= 100;
	const add = () => {
		setBusy(true);
		onAdd({
			cause: cause.trim(),
			weight: parsed,
			detail: detail.trim()
		}).then(() => {
			setCause("");
			setDetail("");
			setWeight("10");
		}).catch(() => {}).finally(() => setBusy(false));
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-4 space-y-2 rounded-xl border border-dashed border-border p-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-[11px] font-medium text-muted-foreground",
				children: "Add a cause"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					value: cause,
					onChange: (event) => setCause(event.target.value),
					placeholder: "Expiring NESREA registration",
					className: "min-w-0 flex-1 rounded-lg border border-border bg-background px-2.5 py-1.5 text-xs outline-none focus:border-ring"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					value: weight,
					onChange: (event) => setWeight(event.target.value),
					inputMode: "numeric",
					title: "Weight, 1 to 100",
					className: "w-16 rounded-lg border border-border bg-background px-2.5 py-1.5 text-xs outline-none focus:border-ring"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				value: detail,
				onChange: (event) => setDetail(event.target.value),
				placeholder: "Why this raises the score",
				className: "w-full rounded-lg border border-border bg-background px-2.5 py-1.5 text-xs outline-none focus:border-ring"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex justify-end",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: add,
					disabled: busy || !valid,
					className: "rounded-lg bg-primary px-3 py-1.5 text-[11px] font-medium text-primary-foreground disabled:opacity-40",
					children: busy ? "Adding…" : "Add cause"
				})
			})
		]
	});
}
//#endregion
export { ApplicationReview as component };
