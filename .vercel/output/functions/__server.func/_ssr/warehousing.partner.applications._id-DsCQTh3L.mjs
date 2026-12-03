import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { $t as CircleX, in as CircleCheck } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Textarea } from "./textarea-kko37XEX.mjs";
import { t as Progress } from "./progress-DOIEKRJF.mjs";
import { t as Route } from "./warehousing.partner.applications._id-BB_ECKyW.mjs";
import { o as useDemo, r as WAREHOUSING_DOMAIN_LABELS } from "./store-BuE0O-XR.mjs";
import { n as labelStatus, t as AppShell } from "./app-shell-cUK8DRlo.mjs";
import { a as toneForStatus, i as StatusPill, n as Panel, t as Field } from "./compliance-ui-Dowmjn2B.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/warehousing.partner.applications._id-DsCQTh3L.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ApplicationDetail() {
	const { id } = Route.useParams();
	const { state, reviewSection, decide, reviewDocument, createApplication, roleId } = useDemo();
	const w = state.warehouses.find((x) => x.id === id);
	const application = state.applications.find((a) => a.warehouse === id);
	const [note, setNote] = (0, import_react.useState)("");
	if (!w) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		role: "partner",
		title: "Warehouse not found",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
			title: "Not found",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				asChild: true,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/warehousing/partner/applications",
					children: "Back to applications"
				})
			})
		})
	});
	const documents = state.documents.filter((d) => d.application === application?.id);
	const setSectionVerdict = (key, status) => {
		if (!application) return;
		const score = status === "passed" ? 100 : status === "attention" ? 60 : 0;
		reviewSection(application.id, key, {
			status,
			score,
			notes: note || "Reviewed by partner."
		});
		toast.success(`${WAREHOUSING_DOMAIN_LABELS[key]}: ${status}`);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		role: "partner",
		title: w.name,
		subtitle: `${w.reference} · ${w.registration_number}`,
		actions: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, {
			tone: toneForStatus(application?.status ?? "not_started"),
			children: labelStatus(application?.status ?? "not_started")
		}),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-6 xl:grid-cols-[1.6fr_0.7fr]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-6",
				children: [
					!application && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
						title: "No admission application yet",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted-foreground",
							children: "This warehouse has not started an admission application."
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							className: "mt-3",
							onClick: () => void createApplication(w.id),
							children: "Start application"
						})]
					}),
					application && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
						title: "Domain review",
						description: "Score each domain from the evidence submitted.",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Progress, { value: application.progress.percent }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1 text-xs text-muted-foreground",
								children: [
									application.progress.complete,
									"/",
									application.progress.total,
									" domains complete"
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-3",
							children: application.sections.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-border/70 p-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm font-medium text-foreground",
										children: WAREHOUSING_DOMAIN_LABELS[s.key]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs text-muted-foreground",
										children: [
											"Score ",
											s.score,
											" · ",
											s.review_notes || "No notes yet"
										]
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, {
										tone: toneForStatus(s.status),
										children: s.status
									})]
								}), roleId === "partner" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-3 flex flex-wrap gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											size: "sm",
											variant: "outline",
											onClick: () => setSectionVerdict(s.key, "passed"),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-3.5" }), " Pass"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											size: "sm",
											variant: "outline",
											onClick: () => setSectionVerdict(s.key, "attention"),
											children: "Attention"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											size: "sm",
											variant: "outline",
											className: "text-destructive",
											onClick: () => setSectionVerdict(s.key, "failed"),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "size-3.5" }), " Fail"]
										})
									]
								})]
							}, s.key))
						})]
					}),
					application && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
						title: "Evidence",
						description: "Documents uploaded against this application.",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [documents.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border/70 p-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-medium text-foreground",
									children: d.title
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-muted-foreground",
									children: [
										WAREHOUSING_DOMAIN_LABELS[d.domain],
										" · ",
										d.issuer || "-",
										" · expires",
										" ",
										d.expires_on ?? "-"
									]
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, {
										tone: toneForStatus(d.status),
										children: d.status
									}), roleId === "partner" && d.status === "pending" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											size: "sm",
											variant: "outline",
											onClick: () => reviewDocument(d.id, "verified", "Verified by partner."),
											children: "Verify"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											size: "sm",
											variant: "outline",
											className: "text-destructive",
											onClick: () => reviewDocument(d.id, "rejected", "Rejected by partner."),
											children: "Reject"
										})]
									})]
								})]
							}, d.id)), documents.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "py-6 text-center text-sm text-muted-foreground",
								children: "No evidence uploaded."
							})]
						})
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
						title: "Warehouse profile",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Contact",
									value: w.contact_name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Email",
									value: w.contact_email
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Phone",
									value: w.contact_phone
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Services",
									value: w.services.join(", ") || "-"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Storage categories",
									value: w.storage_categories.join(", ") || "-"
								})
							]
						})
					}),
					application && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
						title: "Compliance score",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-heading text-3xl font-semibold text-primary",
							children: application.risk.compliance_score
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 text-xs text-muted-foreground",
							children: ["Risk band: ", application.risk.risk_band]
						})]
					}),
					application && roleId === "partner" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
						title: "Decision",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
							placeholder: "Rationale",
							value: note,
							onChange: (e) => setNote(e.target.value),
							rows: 3
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 grid gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									onClick: () => {
										decide(application.id, {
											status: "approved",
											rationale: note || "Approved."
										});
										toast.success("Application approved");
									},
									children: "Approve"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "outline",
									onClick: () => {
										decide(application.id, {
											status: "conditionally_approved",
											rationale: note || "Conditionally approved."
										});
										toast.success("Conditionally approved");
									},
									children: "Conditionally approve"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "outline",
									className: "text-destructive",
									onClick: () => {
										decide(application.id, {
											status: "rejected",
											rationale: note || "Rejected."
										});
										toast.error("Application rejected");
									},
									children: "Reject"
								})
							]
						})]
					})
				]
			})]
		})
	});
}
//#endregion
export { ApplicationDetail as component };
