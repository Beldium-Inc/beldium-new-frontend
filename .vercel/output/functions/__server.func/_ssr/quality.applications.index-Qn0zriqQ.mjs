import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as ApiError } from "./client-CU6z9Orn.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { At as FileText, O as Search } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { b as openProfessionalDocument } from "./quality-B6v6Ryh6.mjs";
import { a as useDecideQualityProfessionalApplication, c as useQualityProfessionalApplications, r as useBeldium } from "./store-CTEtNGpf.mjs";
import { t as AppShell } from "./shell-DFL8kWJu.mjs";
import { a as SectionTitle, c as Surface, i as Pill, n as Field, o as Stat, r as PageHeader, s as StatusPill, t as EmptyState } from "./ui-DNnJ0tjK.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/quality.applications.index-Qn0zriqQ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/**
* Individuals (officers, inspectors) who applied to work under a Q&C
* organisation. Operators decide them here; the organisation's own
* administrator answers the membership request separately.
*/
function ProfessionalApplications({ canDecide }) {
	const applications = useQualityProfessionalApplications();
	const [openId, setOpenId] = import_react.useState(null);
	const rows = applications.data?.results ?? [];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Surface, {
		className: "mt-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
			title: "Professional applications",
			hint: "Officers and inspectors applying to work under a Q&C organisation"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "divide-y divide-border",
			children: rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
				title: applications.isPending ? "Loading…" : "No professional applications",
				hint: applications.isError ? "The list could not be loaded." : void 0
			}) : rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => setOpenId(openId === row.id ? null : row.id),
				className: "grid w-full grid-cols-1 gap-2 px-6 py-4 text-left transition hover:bg-accent/50 lg:grid-cols-12 lg:items-center lg:gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lg:col-span-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-sm font-semibold text-navy",
							children: row.personal.full_legal_name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-muted-foreground",
							children: [
								row.personal.job_title,
								" · ",
								row.organisation_name || "No organisation"
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground lg:col-span-3",
						children: row.reference
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground lg:col-span-2",
						children: new Date(row.submitted_at).toLocaleDateString()
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "lg:col-span-2 lg:text-right",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, { value: row.status })
					})
				]
			}), openId === row.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Detail, {
				application: row,
				canDecide
			}) : null] }, row.id))
		})]
	});
}
function Detail({ application, canDecide }) {
	const decide = useDecideQualityProfessionalApplication();
	const [note, setNote] = import_react.useState("");
	const final = application.status === "approved" || application.status === "rejected";
	const run = async (status) => {
		try {
			await decide.mutateAsync({
				id: application.id,
				status,
				note: note.trim() || void 0
			});
			toast.success(`Application ${status.replaceAll("_", " ")}.`);
			setNote("");
		} catch (error) {
			toast.error(error instanceof ApiError ? error.message : "The decision could not be saved.");
		}
	};
	const lines = (items) => items.length ? items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "block",
		children: item
	}, item)) : "-";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "border-t border-border bg-accent/30 px-6 py-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
				className: "grid gap-5 sm:grid-cols-2 lg:grid-cols-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Email",
						value: application.applicant_email
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Date of birth",
						value: application.personal.date_of_birth
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "National ID (NIN)",
						value: application.personal.national_id
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Base city",
						value: application.personal.base_city || "-"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Capabilities",
						value: application.capability.capabilities.join(", ")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Minerals / materials",
						value: application.capability.minerals.join(", ")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Years of experience",
						value: application.experience.years_experience
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Previous employer",
						value: application.experience.previous_employer || "-"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Experience summary",
						value: application.experience.summary
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Qualifications",
						value: lines(application.qualifications.map((q) => [
							q.qualification,
							q.institution,
							q.year
						].filter(Boolean).join(" · ")))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Certifications",
						value: lines(application.certifications.map((c) => [
							c.name,
							c.certificate_number,
							c.expiry && `expires ${c.expiry}`
						].filter(Boolean).join(" · ")))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Signed by",
						value: application.declaration.signature
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-5 flex flex-wrap gap-2",
				children: application.documents.map((document) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => openProfessionalDocument(application.id, document.id).catch((error) => toast.error(error.message)),
					className: "inline-flex items-center gap-1.5 rounded-xl border border-border bg-background px-3 py-1.5 text-xs font-medium text-navy hover:border-link hover:text-link",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "size-3.5" }),
						" ",
						document.title
					]
				}, document.id))
			}),
			application.decision_note ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-4 text-xs text-muted-foreground",
				children: ["Decision note: ", application.decision_note]
			}) : null,
			canDecide && !final ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-5 flex flex-wrap items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					value: note,
					onChange: (e) => setNote(e.target.value),
					placeholder: "Note to the applicant (optional)",
					className: "min-w-64 flex-1 rounded-xl border border-border bg-background px-3 py-2 text-sm outline-none focus:border-link"
				}), [
					["approved", "Approve"],
					["info_requested", "Request information"],
					["rejected", "Reject"]
				].map(([status, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					disabled: decide.isPending,
					onClick: () => void run(status),
					className: status === "approved" ? "rounded-xl bg-navy px-3 py-2 text-xs font-semibold text-navy-foreground disabled:opacity-60" : "rounded-xl border border-border px-3 py-2 text-xs font-medium text-navy hover:border-link hover:text-link disabled:opacity-60",
					children: label
				}, status))]
			}) : null
		]
	});
}
var filters = [
	{
		key: "all",
		label: "All"
	},
	{
		key: "submitted",
		label: "New"
	},
	{
		key: "in_review",
		label: "In review"
	},
	{
		key: "info_requested",
		label: "Info requested"
	},
	{
		key: "approved",
		label: "Approved"
	},
	{
		key: "rejected",
		label: "Rejected"
	}
];
function ApplicationsPage() {
	const { state, role } = useBeldium();
	const [filter, setFilter] = import_react.useState("all");
	const [q, setQ] = import_react.useState("");
	const list = state.applications.filter((a) => (filter === "all" || a.status === filter) && (q.trim() === "" || `${a.ref} ${a.organisation.legalName} ${a.organisation.country}`.toLowerCase().includes(q.toLowerCase())));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			eyebrow: role === "regulator" ? "Oversight · read only" : "Verification",
			title: "Quality & Control Partner applications",
			description: "Each applicant must evidence a legal organisation, competent professionals, an accredited laboratory and a scope that covers the material they intend to certify."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-4 sm:grid-cols-2 xl:grid-cols-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "In queue",
					value: state.applications.filter((a) => a.status !== "approved" && a.status !== "rejected").length
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Awaiting applicant",
					value: state.applications.filter((a) => a.status === "info_requested").length,
					sub: "information requested"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Approved partners",
					value: state.applications.filter((a) => a.status === "approved").length,
					tone: "pale"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "High risk",
					value: state.applications.filter((a) => a.riskScore > 50).length,
					sub: "score above 50"
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Surface, {
			className: "mt-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
					title: "Application queue",
					hint: "Sorted by submission date",
					action: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "absolute top-2.5 left-3 size-4 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: q,
							onChange: (e) => setQ(e.target.value),
							placeholder: "Search organisation or reference",
							className: "w-64 rounded-xl border border-border bg-background py-2 pr-3 pl-9 text-sm outline-none focus:border-link"
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap gap-2 border-b border-border px-6 py-3",
					children: filters.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setFilter(f.key),
						className: filter === f.key ? "rounded-full bg-navy px-3 py-1.5 text-xs font-semibold text-navy-foreground" : "rounded-full border border-border px-3 py-1.5 text-xs font-medium text-muted-foreground hover:border-link hover:text-link",
						children: f.label
					}, f.key))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "hidden grid-cols-12 gap-3 border-b border-border px-6 py-3 text-[11px] font-semibold tracking-wide text-muted-foreground uppercase lg:grid",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "col-span-4",
							children: "Organisation"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "col-span-2",
							children: "Reference"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "col-span-2",
							children: "Accreditation"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "col-span-1",
							children: "Docs"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "col-span-1",
							children: "Risk"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "col-span-2 text-right",
							children: "Status"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "divide-y divide-border",
					children: list.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
						title: "No applications match",
						hint: "Adjust the filter or search term."
					}) : list.map((a) => {
						const verified = a.documents.filter((d) => d.status === "verified").length;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/quality/applications/$id",
							params: { id: a.id },
							className: "grid grid-cols-1 gap-2 px-6 py-4 transition hover:bg-accent/50 lg:grid-cols-12 lg:items-center lg:gap-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "lg:col-span-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-display text-sm font-semibold text-navy",
										children: a.organisation.legalName
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs text-muted-foreground",
										children: [
											a.organisation.city,
											", ",
											a.organisation.country,
											" · submitted ",
											a.submittedAt
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted-foreground lg:col-span-2",
									children: a.ref
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted-foreground lg:col-span-2",
									children: a.laboratory.accreditationBody
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-navy lg:col-span-1",
									children: [
										verified,
										"/",
										a.documents.length
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "lg:col-span-1",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
										tone: a.riskScore > 50 ? "danger" : a.riskScore > 25 ? "warning" : "success",
										children: a.riskScore
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "lg:col-span-2 lg:text-right",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, { value: a.status })
								})
							]
						}, a.id);
					})
				})
			]
		}),
		role === "operator" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProfessionalApplications, { canDecide: true }) : null
	] });
}
var SplitComponent = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ApplicationsPage, {}) });
//#endregion
export { SplitComponent as component };
