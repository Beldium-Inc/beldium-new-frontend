import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { C as useParams, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { $t as CircleX, Dn as ArrowLeft, Tt as FlaskConical, c as UserCheck, d as TriangleAlert, in as CircleCheck, vn as Building2, w as ShieldAlert } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { y as openApplicationDocument } from "./quality-B6v6Ryh6.mjs";
import { r as useBeldium } from "./store-CTEtNGpf.mjs";
import { t as AppShell } from "./shell-DFL8kWJu.mjs";
import { a as SectionTitle, c as Surface, i as Pill, n as Field, r as PageHeader, s as StatusPill, t as EmptyState } from "./ui-DNnJ0tjK.mjs";
import { t as usePendingActions } from "./pending-actions-U4FGZO_Y.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/quality.applications._id-DiljZ131.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var tabs = [
	{
		key: "organisation",
		label: "Organisation",
		icon: Building2
	},
	{
		key: "capability",
		label: "Professional capability",
		icon: UserCheck
	},
	{
		key: "laboratory",
		label: "Laboratory & scope",
		icon: FlaskConical
	},
	{
		key: "documents",
		label: "Documents",
		icon: CircleCheck
	},
	{
		key: "risk",
		label: "Risk & decision",
		icon: ShieldAlert
	}
];
function ApplicationDetail() {
	const { id } = useParams({ from: "/quality/applications/$id" });
	const { state, role, can, uploadDocument, setDocStatus, resolveFlag, decideApplication, assignApplication, raiseNonConformity } = useBeldium();
	const [tab, setTab] = import_react.useState("organisation");
	const [note, setNote] = import_react.useState("");
	const actions = usePendingActions();
	const app = state.applications.find((a) => a.id === id);
	const canDecide = can.decide;
	if (!app) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Surface, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
		title: "Application not found",
		hint: "It may have been removed from the queue."
	}) });
	const docsByCategory = (cat) => app.documents.filter((d) => d.category === cat);
	const decide = async (status) => {
		if (await actions.run(`decide:${app.id}`, () => decideApplication(app.id, status, note), status === "approved" ? `${app.organisation.legalName} listed as a Quality & Control Partner` : status === "rejected" ? "Application rejected and applicant notified" : "Information request sent to applicant")) setNote("");
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/quality/applications",
			className: "mb-4 inline-flex items-center gap-2 text-sm font-medium text-link hover:underline",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "size-4" }), " Back to queue"]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			eyebrow: app.ref,
			title: app.organisation.legalName,
			description: `${app.laboratory.facility} · ${app.organisation.city}, ${app.organisation.country} · submitted ${app.submittedAt}`,
			actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Pill, {
						tone: app.riskScore > 50 ? "danger" : app.riskScore > 25 ? "warning" : "success",
						children: ["risk score ", app.riskScore]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, { value: app.status }),
					canDecide && app.status === "submitted" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						disabled: actions.isBusy(`assign:${app.id}`),
						onClick: () => void actions.run(`assign:${app.id}`, () => assignApplication(app.id), "Application assigned to you"),
						className: "rounded-xl bg-navy px-4 py-2 text-sm font-semibold text-navy-foreground hover:bg-navy/90",
						children: "Take review"
					}) : null
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-6 xl:grid-cols-[1fr_340px]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mb-4 flex flex-wrap gap-2",
					children: tabs.map((t) => {
						const Icon = t.icon;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setTab(t.key),
							className: tab === t.key ? "inline-flex items-center gap-2 rounded-full bg-navy px-4 py-2 text-xs font-semibold text-navy-foreground" : "inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-xs font-medium text-muted-foreground hover:border-link hover:text-link",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-3.5" }), t.label]
						}, t.key);
					})
				}),
				tab === "organisation" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Surface, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
						title: "Organisation profile",
						hint: "Legal identity checked against registry data"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
						className: "grid gap-5 px-6 py-5 sm:grid-cols-2 lg:grid-cols-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Legal name",
								value: app.organisation.legalName
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Trading name",
								value: app.organisation.tradingName
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Registration no.",
								value: app.organisation.registrationNo
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Incorporated",
								value: app.organisation.incorporated
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Jurisdiction",
								value: `${app.organisation.city}, ${app.organisation.country}`
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Website",
								value: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-link",
									children: app.organisation.website
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Primary contact",
								value: app.organisation.contact.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Email",
								value: app.organisation.contact.email
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Phone",
								value: app.organisation.contact.phone
							}),
							app.onboarding ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Organisation type",
									value: app.onboarding.organisationType
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "TIN",
									value: app.onboarding.taxIdentifier
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Registered address",
									value: app.onboarding.registeredAddress
								})
							] }) : null
						]
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Surface, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
						title: "Beneficial ownership",
						hint: "Screened against PEP and sanctions lists"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "divide-y divide-border",
						children: app.organisation.beneficialOwners.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between px-6 py-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-medium text-navy",
								children: o.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-muted-foreground",
								children: [o.share, "% holding"]
							})] }), o.pep ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
								tone: "warning",
								children: "PEP match"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
								tone: "success",
								children: "clear"
							})]
						}, o.name))
					})] })]
				}) : null,
				tab === "capability" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-6",
					children: [
						app.onboarding ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Surface, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
							title: "Services & sampling capability",
							hint: "As declared in the onboarding application"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
							className: "grid gap-5 px-6 py-5 sm:grid-cols-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Capabilities",
									value: app.onboarding.capabilities.join(", ")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Minerals / materials supported",
									value: app.onboarding.minerals.join(", ")
								}),
								app.onboarding.offersSampling ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Geographic coverage",
										value: app.onboarding.coverage.join(", ")
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Field sampling teams",
										value: app.onboarding.samplingTeams ?? "-"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Tamper-evident sealing",
										value: app.onboarding.sealing
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Sampling procedure summary",
										value: app.onboarding.samplingProcedure || "-"
									})
								] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Field sampling",
									value: "Not offered: tests delivered samples only"
								})
							]
						})] }) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Surface, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
							title: "Lead assessor",
							hint: "Professional competence for material assessment"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
							className: "grid gap-5 px-6 py-5 sm:grid-cols-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Name",
									value: app.capability.leadAssessor
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Credential",
									value: app.capability.credential
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Experience",
									value: `${app.capability.yearsExperience} years`
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Registry",
									value: `${app.capability.registry} (${app.capability.registryId})`
								})
							]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Surface, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
							title: "Technical staff competency",
							hint: "Signed-off competency per declared method"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "divide-y divide-border",
							children: app.capability.staff.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-2 px-6 py-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-medium text-navy",
									children: s.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-muted-foreground",
									children: [
										s.role,
										" · ",
										s.competency
									]
								})] }), s.verified ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Pill, {
									tone: "success",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-3" }), " verified"]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Pill, {
									tone: "danger",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "size-3" }), " sign-off missing"]
								})]
							}, s.name))
						})] })
					]
				}) : null,
				tab === "laboratory" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-6",
					children: [
						app.onboarding ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Surface, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
							title: "Laboratories & equipment",
							hint: "As declared in the onboarding application"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
							className: "grid gap-5 px-6 py-5 sm:grid-cols-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Laboratories",
									value: app.onboarding.laboratories.length ? app.onboarding.laboratories.map((lab) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block",
										children: [
											lab.name,
											lab.location,
											lab.registration_number
										].filter(Boolean).join(" · ")
									}, lab.name + lab.registration_number)) : "-"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Equipment register",
									value: app.onboarding.equipment.length ? app.onboarding.equipment.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block",
										children: [
											item.name,
											item.serial_number,
											item.calibration_date && `calibrated ${item.calibration_date}`
										].filter(Boolean).join(" · ")
									}, item.name + item.serial_number)) : "-"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Accredited scope (as stated)",
									value: app.onboarding.accreditedScope || "-"
								})
							]
						})] }) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Surface, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
							title: "Facility accreditation",
							hint: "Checked against the accreditation body register"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
							className: "grid gap-5 px-6 py-5 sm:grid-cols-2 lg:grid-cols-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Facility",
									value: app.laboratory.facility
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Standard",
									value: app.laboratory.accreditation
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Body",
									value: app.laboratory.accreditationBody
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Certificate no.",
									value: app.laboratory.certificateNo
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Valid until",
									value: app.laboratory.validUntil
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Last surveillance",
									value: app.laboratory.lastSurveillance
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Proficiency testing",
									value: app.laboratory.proficiencyTesting
								})
							]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Surface, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
							title: "Accredited scope",
							hint: "Only accredited method/matrix pairs may back a Beldium certificate"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "overflow-x-auto",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
								className: "w-full min-w-[560px] text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
									className: "border-b border-border text-left text-[11px] tracking-wide text-muted-foreground uppercase",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "px-6 py-3 font-semibold",
											children: "Method"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "px-6 py-3 font-semibold",
											children: "Matrix"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "px-6 py-3 font-semibold",
											children: "Analyte"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "px-6 py-3 font-semibold",
											children: "LOQ"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "px-6 py-3 font-semibold",
											children: "Status"
										})
									]
								}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
									className: "divide-y divide-border",
									children: app.laboratory.scope.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-6 py-3 font-medium text-navy",
											children: s.method
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-6 py-3 text-muted-foreground",
											children: s.matrix
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-6 py-3 text-muted-foreground",
											children: s.analyte
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-6 py-3 text-muted-foreground",
											children: s.loq
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-6 py-3",
											children: s.accredited ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
												tone: "success",
												children: "in scope"
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
												tone: "danger",
												children: "outside annex"
											})
										})
									] }, s.method + s.matrix))
								})]
							})
						})] })
					]
				}) : null,
				tab === "documents" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-6",
					children: [
						["organisation", "Organisation documents"],
						["professional", "Professional capability documents"],
						["laboratory", "Laboratory & accreditation documents"],
						["conditional", "Conditional documents"]
					].map(([cat, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Surface, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
						title: label,
						hint: cat === "conditional" ? "Required only because of the declared scope or jurisdiction" : void 0
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "divide-y divide-border",
						children: docsByCategory(cat).length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { title: "No documents in this category" }) : docsByCategory(cat).map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-start justify-between gap-3 px-6 py-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm font-medium text-navy",
										children: d.name
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs text-muted-foreground",
										children: [
											d.reference,
											" · issued by ",
											d.issuer,
											" on ",
											d.issued,
											d.expires ? ` · expires ${d.expires}` : " · no expiry"
										]
									}),
									d.conditionalOn ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-1 text-xs text-link",
										children: ["Triggered by: ", d.conditionalOn]
									}) : null,
									d.note ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-xs text-warning-foreground",
										children: d.note
									}) : null
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, { value: d.status }),
									d.hasFile ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => openApplicationDocument(app.id, d.id).catch((error) => toast.error(error instanceof Error ? error.message : "Could not open the file")),
										className: "rounded-lg border border-border px-2.5 py-1.5 text-xs font-medium text-navy hover:border-link hover:text-link",
										children: "View file"
									}) : null,
									role === "partner" || role === "operator" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "cursor-pointer rounded-lg border border-border px-2.5 py-1.5 text-xs font-medium text-navy hover:border-link hover:text-link",
										children: [d.hasFile ? "Replace" : "Upload", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "file",
											className: "sr-only",
											accept: ".pdf,.doc,.docx,.jpg,.jpeg,.png,.xls,.xlsx,.zip",
											onChange: async (e) => {
												const file = e.target.files?.[0];
												e.target.value = "";
												if (!file) return;
												if (file.size > 10485760) {
													toast.error("File too large; the maximum size is 10 MB.");
													return;
												}
												if (await uploadDocument(app.id, d.id, file)) toast.success(`${d.name} uploaded`);
											}
										})]
									}) : null,
									canDecide ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: actions.isBusy(`doc:${d.id}`),
										onClick: () => void actions.run(`doc:${d.id}`, () => setDocStatus(app.id, d.id, "verified"), `${d.name} verified`),
										className: "rounded-lg border border-border px-2.5 py-1.5 text-xs font-medium text-navy hover:border-link hover:text-link",
										children: "Verify"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: actions.isBusy(`doc:${d.id}`),
										onClick: () => void actions.run(`doc:${d.id}`, () => setDocStatus(app.id, d.id, "flagged"), "Document flagged for follow-up"),
										className: "rounded-lg border border-border px-2.5 py-1.5 text-xs font-medium text-danger-foreground hover:border-danger",
										children: "Flag"
									})] }) : null
								]
							})]
						}, d.id))
					})] }, cat))
				}) : null,
				tab === "risk" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Surface, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
						title: "Risk flags",
						hint: "Automated screening adjudicated by the operator"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "divide-y divide-border",
						children: app.riskFlags.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
							title: "No risk flags raised",
							hint: "Screening returned a clean profile."
						}) : app.riskFlags.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-start justify-between gap-3 px-6 py-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "mt-0.5 size-4 shrink-0 text-warning-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-medium text-navy",
									children: f.title
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-0.5 text-xs text-muted-foreground",
									children: f.detail
								})] })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, { value: f.severity }), f.resolved ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
									tone: "success",
									children: "cleared"
								}) : canDecide ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: actions.isBusy(`flag:${f.id}`),
									onClick: () => void actions.run(`flag:${f.id}`, () => resolveFlag(app.id, f.id), "Flag cleared, risk score reduced"),
									className: "rounded-lg border border-border px-2.5 py-1.5 text-xs font-medium text-navy hover:border-link hover:text-link",
									children: "Clear"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: actions.isBusy(`ncr:${f.id}`),
									onClick: () => void actions.run(`ncr:${f.id}`, () => raiseNonConformity({
										title: f.title,
										against: app.organisation.legalName,
										severity: f.severity === "high" ? "major" : "minor",
										detail: f.detail
									}), "Non-conformity raised"),
									className: "rounded-lg border border-border px-2.5 py-1.5 text-xs font-medium text-navy hover:border-link hover:text-link",
									children: "Raise NCR"
								})] }) : null]
							})]
						}, f.id))
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Surface, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
							title: "Decision",
							hint: "Recorded permanently in the audit trail"
						}),
						canDecide ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "px-6 py-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-xs font-medium tracking-wide text-muted-foreground uppercase",
									children: "Decision rationale"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
									value: note,
									onChange: (e) => setNote(e.target.value),
									rows: 4,
									placeholder: "Summarise the evidence relied upon, outstanding conditions and the scope granted.",
									className: "mt-2 w-full rounded-2xl border border-border bg-background p-3 text-sm outline-none focus:border-link"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-4 flex flex-wrap gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											disabled: actions.isBusy(`decide:${app.id}`),
											onClick: () => void decide("approved"),
											className: "rounded-xl bg-navy px-4 py-2.5 text-sm font-semibold text-navy-foreground hover:bg-navy/90",
											children: "Approve & list partner"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											disabled: actions.isBusy(`decide:${app.id}`),
											onClick: () => void decide("info_requested"),
											className: "rounded-xl border border-warning bg-warning/20 px-4 py-2.5 text-sm font-semibold text-warning-foreground",
											children: "Request information"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											disabled: actions.isBusy(`decide:${app.id}`),
											onClick: () => void decide("rejected"),
											className: "rounded-xl border border-danger bg-danger/15 px-4 py-2.5 text-sm font-semibold text-danger-foreground",
											children: "Reject"
										})
									]
								})
							]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "px-6 py-5 text-sm text-muted-foreground",
							children: [
								"Decisions are reserved for compliance operators. Current status:",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, { value: app.status })
							]
						}),
						app.decisionNote ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mx-6 mb-6 rounded-2xl bg-pale/60 p-4 text-sm text-navy",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-semibold tracking-wide uppercase",
								children: "Last recorded rationale"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1",
								children: app.decisionNote
							})]
						}) : null
					] })]
				}) : null
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Surface, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, { title: "Verification progress" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-3 px-6 py-5",
					children: [
						["Organisation", "organisation"],
						["Professional", "professional"],
						["Laboratory", "laboratory"],
						["Conditional", "conditional"]
					].map(([label, cat]) => {
						const docs = docsByCategory(cat);
						const done = docs.filter((d) => d.status === "verified").length;
						const pct = docs.length ? Math.round(done / docs.length * 100) : 100;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-between text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-medium text-navy",
								children: label
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-muted-foreground",
								children: [
									done,
									"/",
									docs.length
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-1.5 h-2 rounded-full bg-muted",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-2 rounded-full bg-link transition-all",
								style: { width: `${pct}%` }
							})
						})] }, cat);
					})
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Surface, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
					title: "Audit trail",
					hint: "Append-only decision record"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
					className: "space-y-4 px-6 py-5",
					children: [...app.audit].reverse().map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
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
				})] })]
			})]
		})
	] });
}
var SplitComponent = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ApplicationDetail, {}) });
//#endregion
export { SplitComponent as component };
