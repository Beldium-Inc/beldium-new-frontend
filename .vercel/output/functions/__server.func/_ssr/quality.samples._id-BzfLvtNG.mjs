import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { C as useParams, S as useNavigate, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { C as ShieldCheck, Dn as ArrowLeft, u as Truck } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { i as useBuyerSpecList, l as useVerifiedLaboratories, r as useBeldium } from "./store-CTEtNGpf.mjs";
import { t as AppShell } from "./shell-DFL8kWJu.mjs";
import { a as SectionTitle, c as Surface, i as Pill, n as Field, r as PageHeader, s as StatusPill, t as EmptyState } from "./ui-DNnJ0tjK.mjs";
import { t as usePendingActions } from "./pending-actions-U4FGZO_Y.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/quality.samples._id-BzfLvtNG.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var methodOptions = [
	"ICP-MS (Sn, As, Pb)",
	"XRF (Ta2O5, Nb2O5)",
	"Fire assay (Au)",
	"Moisture gravimetric",
	"Gamma screen (U/Th)"
];
function SampleDetail() {
	const { id } = useParams({ from: "/quality/samples/$id" });
	const navigate = useNavigate();
	const { state, role, addCustody, createTestRequest, updateResult, submitQualityReview, issueCertificate, raiseNonConformity } = useBeldium();
	const buyerSpecs = useBuyerSpecList();
	const actions = usePendingActions();
	const sample = state.samples.find((s) => s.id === id);
	const [methods, setMethods] = import_react.useState([methodOptions[0]]);
	const [priority, setPriority] = import_react.useState("standard");
	const [reviewNote, setReviewNote] = import_react.useState("");
	const [laboratory, setLaboratory] = import_react.useState("");
	const isOperatorView = role === "operator";
	const laboratories = useVerifiedLaboratories(isOperatorView);
	if (!sample) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Surface, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { title: "Sample not found" }) });
	const spec = buyerSpecs.find((s) => s.id === sample.buyerSpecId);
	const isPartner = role === "partner";
	const isMiner = role === "miner";
	const isOperator = role === "operator";
	const cert = state.certificates.find((c) => c.sampleRef === sample.ref);
	const canRecordResults = isPartner || isOperator;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/quality/samples",
			className: "mb-4 inline-flex items-center gap-2 text-sm font-medium text-link hover:underline",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "size-4" }), " Back to samples"]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			eyebrow: sample.ref,
			title: `${sample.material} · lot ${sample.lot}`,
			description: `${sample.mineSite}, ${sample.origin} · ${sample.massKg} kg · registered ${sample.registeredAt}`,
			actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, { value: sample.status }), cert ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/quality/certificates/$id",
					params: { id: cert.id },
					className: "rounded-xl border border-border bg-card px-4 py-2 text-sm font-medium text-link",
					children: "View certificate"
				}) : null]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-6 xl:grid-cols-[1fr_360px]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Surface, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
						title: "Sample registration",
						hint: "Identity fixed at the moment of sealing"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
						className: "grid gap-5 px-6 py-5 sm:grid-cols-2 lg:grid-cols-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Sample ref",
								value: sample.ref
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Lot",
								value: sample.lot
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Producer",
								value: sample.minerOrg
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Quality partner",
								value: sample.partnerOrg
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Buyer",
								value: sample.buyerOrg
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Specification",
								value: spec?.name ?? "-"
							})
						]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Surface, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
						title: "Chain of custody",
						hint: "Each event is hashed; a broken seal invalidates downstream results",
						action: isMiner || isPartner ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: actions.isBusy(`custody:${sample.id}`),
								onClick: () => void actions.run(`custody:${sample.id}`, () => addCustody(sample.id, "Handover to transporter", "Regional depot", true), "Custody event recorded"),
								className: "inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-navy hover:border-link hover:text-link",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Truck, { className: "size-3.5" }), " Handover"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: actions.isBusy(`custody:${sample.id}`),
								onClick: () => void actions.run(`custody:${sample.id}`, () => addCustody(sample.id, "Received at laboratory", sample.partnerOrg, true), "Receipt recorded at laboratory"),
								className: "inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-navy hover:border-link hover:text-link",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "size-3.5" }), " Receive"]
							})]
						}) : null
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
						className: "space-y-5 px-6 py-5",
						children: sample.custody.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "relative border-l-2 border-pale pl-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute -left-[7px] top-1.5 size-3 rounded-full bg-link" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm font-semibold text-navy",
										children: c.action
									}), c.sealIntact ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
										tone: "success",
										children: "seal intact"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
										tone: "danger",
										children: "seal broken"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-muted-foreground",
									children: [
										c.location,
										" · ",
										c.actor,
										" · ",
										c.at
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-0.5 font-mono text-[11px] text-muted-foreground",
									children: c.hash
								})
							]
						}, c.id))
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Surface, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
						title: "Test request",
						hint: "Methods must fall inside the partner's accredited scope"
					}), sample.testRequest ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
						className: "grid gap-5 px-6 py-5 sm:grid-cols-2 lg:grid-cols-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Requested",
								value: sample.testRequest.requestedAt
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Priority",
								value: sample.testRequest.priority
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Turnaround",
								value: sample.testRequest.turnaround
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Methods",
								value: sample.testRequest.methods.join(", ")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Status",
								value: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, { value: sample.testRequest.status })
							})
						]
					}) : isMiner || isPartner || isOperator ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "px-6 py-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-medium tracking-wide text-muted-foreground uppercase",
								children: "Select methods"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-2 flex flex-wrap gap-2",
								children: methodOptions.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setMethods((prev) => prev.includes(m) ? prev.filter((x) => x !== m) : [...prev, m]),
									className: methods.includes(m) ? "rounded-full bg-navy px-3 py-1.5 text-xs font-semibold text-navy-foreground" : "rounded-full border border-border px-3 py-1.5 text-xs font-medium text-muted-foreground hover:border-link",
									children: m
								}, m))
							}),
							isOperatorView ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "mt-4 block space-y-1.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-medium tracking-wide text-muted-foreground uppercase",
										children: "Laboratory"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
										value: laboratory,
										onChange: (e) => setLaboratory(e.target.value),
										className: "w-full max-w-md rounded-xl border border-border bg-background px-3 py-2 text-sm outline-none focus:border-link",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "",
											children: "Choose a verified laboratory"
										}), (laboratories.data?.results ?? []).map((lab) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: lab.id,
											children: lab.name
										}, lab.id))]
									}),
									laboratories.isSuccess && laboratories.data.results.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block text-xs text-muted-foreground",
										children: "No verified laboratory is available to assign."
									}) : null
								]
							}) : null,
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-4 flex flex-wrap items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									value: priority,
									onChange: (e) => setPriority(e.target.value),
									className: "rounded-xl border border-border bg-background px-3 py-2 text-sm outline-none focus:border-link",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "standard",
										children: "Standard · 5 working days"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "expedited",
										children: "Expedited · 48 hours"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: actions.isBusy(`test-request:${sample.id}`),
									onClick: async () => {
										if (methods.length === 0) {
											toast.error("Select at least one method");
											return;
										}
										if (isOperatorView && !laboratory) {
											toast.error("Choose a laboratory first");
											return;
										}
										await actions.run(`test-request:${sample.id}`, () => createTestRequest(sample.id, {
											methods,
											priority,
											turnaround: priority === "expedited" ? "48 hours" : "5 working days",
											laboratory: isOperatorView ? laboratory : void 0
										}), "Test request submitted to the laboratory");
									},
									className: "rounded-xl bg-navy px-4 py-2.5 text-sm font-semibold text-navy-foreground hover:bg-navy/90 disabled:opacity-50",
									children: "Submit test request"
								})]
							})
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { title: "No test request raised yet" })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Surface, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
						title: "Results review",
						hint: "Each analyte is judged against the buyer specification with measurement uncertainty"
					}), sample.results.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
						title: "No results recorded",
						hint: "Results appear once testing begins."
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "overflow-x-auto",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
							className: "w-full min-w-[640px] text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "border-b border-border text-left text-[11px] tracking-wide text-muted-foreground uppercase",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-6 py-3 font-semibold",
										children: "Analyte"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-6 py-3 font-semibold",
										children: "Method"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-6 py-3 font-semibold",
										children: "Result"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-6 py-3 font-semibold",
										children: "Specification"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-6 py-3 font-semibold",
										children: "Verdict"
									}),
									canRecordResults ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-6 py-3 font-semibold",
										children: "Record"
									}) : null
								]
							}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
								className: "divide-y divide-border",
								children: sample.results.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResultRow, {
									result: r,
									editable: canRecordResults,
									saving: actions.isBusy(`result:${r.id}`),
									onSave: (input) => actions.run(`result:${r.id}`, () => updateResult(sample.id, r.id, input), `${r.analyte} recorded`)
								}, `${r.id}:${r.value}:${r.unit}:${r.uncertainty}`))
							})]
						})
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Surface, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
						title: "Quality review",
						hint: "Independent technical sign-off before certification"
					}), sample.qualityReview ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "px-6 py-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, { value: sample.qualityReview.verdict }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm text-navy",
								children: [
									sample.qualityReview.reviewer,
									" · ",
									sample.qualityReview.at
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-muted-foreground",
							children: sample.qualityReview.note
						})]
					}) : isOperator ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "px-6 py-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							rows: 3,
							value: reviewNote,
							onChange: (e) => setReviewNote(e.target.value),
							placeholder: "Technical justification for the overall verdict.",
							className: "w-full rounded-2xl border border-border bg-background p-3 text-sm outline-none focus:border-link"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-3 flex flex-wrap gap-2",
							children: [
								"pass",
								"conditional",
								"fail"
							].map((v) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: actions.isBusy(`review:${sample.id}`),
								onClick: async () => {
									if (await actions.run(`review:${sample.id}`, () => submitQualityReview(sample.id, v, reviewNote), `Quality review recorded: ${v}`)) setReviewNote("");
								},
								className: v === "pass" ? "rounded-xl bg-navy px-4 py-2.5 text-sm font-semibold text-navy-foreground" : v === "conditional" ? "rounded-xl border border-warning bg-warning/20 px-4 py-2.5 text-sm font-semibold text-warning-foreground" : "rounded-xl border border-danger bg-danger/15 px-4 py-2.5 text-sm font-semibold text-danger-foreground",
								children: ["Record ", v]
							}, v))
						})]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { title: "Awaiting laboratory quality review" })] })
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Surface, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
						title: "Buyer specification matching",
						hint: spec?.name ?? ""
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "divide-y divide-border",
						children: (spec?.limits ?? []).map((l) => {
							const res = sample.results.find((r) => r.analyte === l.analyte);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2 px-6 py-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-medium text-navy",
									children: l.analyte
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted-foreground",
									children: describeLimit(l)
								})] }), res ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, { value: res.verdict }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
									tone: "neutral",
									children: "no data"
								})]
							}, l.analyte);
						})
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Surface, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, { title: "Certification" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "px-6 py-5",
						children: [cert ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-semibold text-navy",
								children: cert.ref
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1 text-xs text-muted-foreground",
								children: [
									"Issued ",
									cert.issuedAt,
									" by ",
									cert.issuedBy
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-2",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, { value: cert.status })
							})
						] }) : isOperator && sample.qualityReview && sample.qualityReview.verdict !== "fail" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: actions.isBusy(`issue:${sample.id}`),
							onClick: async () => {
								const created = { id: null };
								if (await actions.run(`issue:${sample.id}`, async () => {
									created.id = await issueCertificate(sample.id);
									return created.id !== null;
								}, "Certificate issued") && created.id) navigate({
									to: "/quality/certificates/$id",
									params: { id: created.id }
								});
							},
							className: "w-full rounded-xl bg-navy px-4 py-2.5 text-sm font-semibold text-navy-foreground hover:bg-navy/90",
							children: "Issue certificate"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted-foreground",
							children: "A certificate can be issued once the laboratory records a passing or conditional quality review."
						}), isOperator ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: actions.isBusy(`nc:${sample.id}`),
							onClick: () => void actions.run(`nc:${sample.id}`, () => raiseNonConformity({
								title: `Deviation on ${sample.ref}`,
								against: sample.partnerOrg,
								severity: "major",
								detail: `Raised from sample dossier ${sample.ref} (${sample.material}, lot ${sample.lot}).`
							}), "Non-conformity raised against the partner"),
							className: "mt-3 w-full rounded-xl border border-danger bg-danger/10 px-4 py-2.5 text-sm font-semibold text-danger-foreground",
							children: "Raise non-conformity"
						}) : null]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Surface, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, { title: "Sample audit trail" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
						className: "space-y-4 px-6 py-5",
						children: [...sample.audit].reverse().map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "relative border-l border-border pl-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute -left-[5px] top-1.5 size-2.5 rounded-full bg-link" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-medium text-navy",
									children: e.action
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted-foreground",
									children: e.detail
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-0.5 text-[11px] text-muted-foreground",
									children: [
										e.actor,
										" · ",
										e.at
									]
								})
							]
						}, e.id))
					})] })
				]
			})]
		})
	] });
}
function describeLimit(l) {
	const bounds = [l.min ? `min ${l.min}` : "", l.max ? `max ${l.max}` : ""].filter(Boolean);
	const range = bounds.length > 0 ? bounds.join(" · ") + (l.unit ? ` ${l.unit}` : "") : "No limit set";
	return l.method ? `${range} · ${l.method}` : range;
}
function ResultRow({ result, editable, saving, onSave }) {
	const [value, setValue] = import_react.useState(result.value);
	const [unit, setUnit] = import_react.useState(result.unit);
	const [uncertainty, setUncertainty] = import_react.useState(result.uncertainty);
	const input = "w-20 rounded-lg border border-border bg-background px-2 py-1 text-xs outline-none focus:border-link";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
			className: "px-6 py-3 font-medium text-navy",
			children: result.analyte
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
			className: "px-6 py-3 text-muted-foreground",
			children: result.method
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
			className: "px-6 py-3 text-navy",
			children: [
				result.value || "—",
				" ",
				result.unit,
				" ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-xs text-muted-foreground",
					children: result.uncertainty
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
			className: "px-6 py-3 text-muted-foreground",
			children: result.spec
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
			className: "px-6 py-3",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, { value: result.verdict })
		}),
		editable ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
			className: "px-6 py-3",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-1.5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						"aria-label": `${result.analyte} measured value`,
						value,
						onChange: (e) => setValue(e.target.value),
						placeholder: "Value",
						className: input
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						"aria-label": `${result.analyte} unit`,
						value: unit,
						onChange: (e) => setUnit(e.target.value),
						placeholder: "Unit",
						className: input
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						"aria-label": `${result.analyte} uncertainty`,
						value: uncertainty,
						onChange: (e) => setUncertainty(e.target.value),
						placeholder: "±",
						className: input
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						disabled: !value.trim() || saving,
						onClick: () => void onSave({
							value: value.trim(),
							unit,
							uncertainty
						}),
						className: "rounded-lg border border-border px-2.5 py-1 text-xs font-medium text-navy hover:border-link hover:text-link disabled:opacity-50",
						children: "Save"
					})
				]
			})
		}) : null
	] });
}
var SplitComponent = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SampleDetail, {}) });
//#endregion
export { SplitComponent as component };
