import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { n as EXPORT_DOMAIN_LABELS, u as useStore } from "./store-uSGHYJwz.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { $t as CircleX, in as CircleCheck } from "../_libs/lucide-react.mjs";
import { t as AppShell } from "./AppShell-CRLYGzcs.mjs";
import { a as Panel, n as DisclaimerNote, o as Pill, r as DocStatusPill, s as ScoreBar, t as ApplicationStatusPill } from "./ui-kit-CtS9WLHF.mjs";
import { t as Route } from "./export.exporters._id-BUP1l10o.mjs";
import { n as toast } from "../_libs/sonner.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/export.exporters._id-D5pUd1xs.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ExporterDetail() {
	const { id } = Route.useParams();
	const { state, user, reviewSection, decide, reviewDocument, createApplication } = useStore();
	const e = state.exporters.find((x) => x.id === id);
	const application = state.applications.find((a) => a.exporter === id);
	const [note, setNote] = import_react.useState("");
	if (!e) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		title: "Exporter not found",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			asChild: true,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/export/exporters",
				children: "Back to exporters"
			})
		}) })
	});
	const shipments = state.shipments.filter((s) => s.exporter === e.id);
	const documents = state.documents.filter((d) => d.application === application?.id);
	const setSectionVerdict = (key, status) => {
		if (!application) return;
		const score = status === "passed" ? 100 : status === "attention" ? 60 : 0;
		reviewSection(application.id, key, {
			status,
			score,
			notes: note || "Reviewed by operator."
		});
		toast.success(`${EXPORT_DOMAIN_LABELS[key]}: ${status}`);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		title: e.name,
		subtitle: `${e.reference} · ${e.registration_number}`,
		actions: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ApplicationStatusPill, { status: application?.status ?? "not_started" }),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-4 lg:grid-cols-[1.5fr_0.5fr]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [
					!application && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
						title: "No admission application yet",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted-foreground",
							children: "This exporter has not started an admission application."
						}), user?.role === "operator" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							className: "mt-3",
							onClick: () => void createApplication(e.id),
							children: "Start application"
						})]
					}),
					application && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
						title: "Domain review",
						bodyClassName: "p-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "divide-y divide-border",
							children: application.sections.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-3 px-5 py-3.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-medium",
									children: EXPORT_DOMAIN_LABELS[s.key]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-muted-foreground",
									children: [
										"Score ",
										s.score,
										" · ",
										s.review_notes || "No notes yet"
									]
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
										tone: s.status === "passed" ? "success" : s.status === "failed" ? "danger" : s.status === "attention" ? "warning" : "neutral",
										children: s.status
									}), user?.role === "operator" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex gap-1",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												size: "sm",
												variant: "outline",
												onClick: () => setSectionVerdict(s.key, "passed"),
												children: "Pass"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												size: "sm",
												variant: "outline",
												onClick: () => setSectionVerdict(s.key, "attention"),
												children: "Attention"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												size: "sm",
												variant: "outline",
												className: "text-destructive",
												onClick: () => setSectionVerdict(s.key, "failed"),
												children: "Fail"
											})
										]
									})]
								})]
							}, s.key))
						})
					}),
					application && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
						title: "Evidence",
						bodyClassName: "p-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "divide-y divide-border",
							children: [documents.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-3 px-5 py-3.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-medium",
									children: d.title
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-muted-foreground",
									children: [
										EXPORT_DOMAIN_LABELS[d.domain],
										" · ",
										d.issuer || "-",
										" · expires",
										" ",
										d.expires_on ?? "-"
									]
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DocStatusPill, { status: d.status }), user?.role === "operator" && d.status === "pending" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											size: "sm",
											variant: "outline",
											onClick: () => reviewDocument(d.id, "verified", "Verified by operator."),
											children: "Verify"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											size: "sm",
											variant: "outline",
											className: "text-destructive",
											onClick: () => reviewDocument(d.id, "rejected", "Rejected by operator."),
											children: "Reject"
										})]
									})]
								})]
							}, d.id)), documents.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "px-5 py-8 text-center text-sm text-muted-foreground",
								children: "No evidence uploaded."
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
						title: "Shipment history",
						bodyClassName: "p-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "divide-y divide-border",
							children: [shipments.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/export/shipments/$id",
								params: { id: s.id },
								className: "flex items-center justify-between gap-3 px-5 py-3.5 hover:bg-secondary/60",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-medium",
									children: s.reference
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-muted-foreground",
									children: [
										s.quantity,
										" ",
										s.unit,
										" · ETD ",
										s.expected_ship_date
									]
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
									tone: "neutral",
									children: s.status
								})]
							}, s.id)), shipments.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "px-5 py-8 text-center text-sm text-muted-foreground",
								children: "No shipments on file."
							})]
						})
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [
					application && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
						title: "Compliance score",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-display text-3xl font-semibold",
								children: application.risk.compliance_score
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScoreBar, { value: application.risk.compliance_score }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-3 text-xs text-muted-foreground",
								children: ["Risk band: ", application.risk.risk_band]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
						title: "Contact",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-medium",
								children: e.contact_name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground",
								children: e.contact_email
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground",
								children: e.contact_phone
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-3 text-xs text-muted-foreground",
								children: ["Destinations: ", e.destinations.join(", ") || "-"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-muted-foreground",
								children: ["Products: ", e.product_categories.join(", ") || "-"]
							})
						]
					}),
					user?.role === "operator" && application && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
						title: "Decision",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								className: "w-full rounded-lg border border-border bg-background p-2 text-xs",
								rows: 3,
								placeholder: "Rationale",
								value: note,
								onChange: (ev) => setNote(ev.target.value)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-2 grid gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										onClick: () => {
											decide(application.id, {
												status: "approved",
												rationale: note || "Approved."
											});
											toast.success("Application approved");
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-4" }), " Approve"]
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
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										variant: "outline",
										className: "text-destructive",
										onClick: () => {
											decide(application.id, {
												status: "rejected",
												rationale: note || "Rejected."
											});
											toast.error("Application rejected");
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "size-4" }), " Reject"]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DisclaimerNote, { className: "mt-4" })
						]
					})
				]
			})]
		})
	});
}
//#endregion
export { ExporterDetail as component };
