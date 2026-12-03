import { i as __toESM } from "../_runtime.mjs";
import { i as VERTICAL_BY_SLUG, n as COMPLIANCE_VERTICALS } from "./verticals-qj1aJwpj.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { r as useSession } from "./session-kMVJ3CWi.mjs";
import { a as apiFetchBlob, t as ApiError } from "./client-CU6z9Orn.mjs";
import { G as useDecideComplianceApplication, P as useApplicationsByOrganisationType, at as useReviewComplianceDocument, i as dedupeOrganisations, lt as useSetApplicationSector } from "./queries-DekPZGz_.mjs";
import { n as useAuth } from "./auth-Vm7pVrJ0.mjs";
import { S as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { t as BeldiumLogo } from "./beldium-logo-Ct9i_Opf.mjs";
import { Gt as Download, Nt as FileSearch, Wt as ExternalLink, at as LogOut, ln as ChevronRight, st as LoaderCircle, un as ChevronLeft } from "../_libs/lucide-react.mjs";
import { t as GetHelpLink } from "./get-help-link-xUKMCp66.mjs";
import { t as EvidenceExportLink } from "./evidence-shell-Be3sgPvh.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Textarea } from "./textarea-kko37XEX.mjs";
import { o as ORGANISATION_TYPE_LABELS } from "./types-CcAr6ZJC.mjs";
import { a as DialogHeader, i as DialogFooter, n as DialogContent, o as DialogTitle, r as DialogDescription, t as Dialog } from "./dialog-DIo89e4g.mjs";
import { t as Checkbox } from "./checkbox-kt6FvQcE.mjs";
import { g as useLogisticsCompanies, m as useLogisticsApplications } from "./logistics-queries-B4RY_B5Z.mjs";
import { i as useProtectedFile, n as formatBytes, r as formatDate, t as Preview } from "./file-preview-BHsLAdDS.mjs";
import { a as TableHeader, i as TableHead, n as TableBody, o as TableRow, r as TableCell, t as Table } from "./table-C0WYWEQX.mjs";
import { c as useDecideParticipantOrganisation, d as useRegulatorRequests, l as useDecideRegulatorRequest, u as useParticipantApplications } from "./onboarding-DwXqSZnv.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/staff.compliance-vetting-BnDRrVcm.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/**
* Open a protected file in a new browser tab. The download endpoints need the
* bearer token, so the file is fetched with it and shown from an object URL.
* The tab is opened synchronously, inside the click, so pop-up blockers allow
* it; `onOpened` fires only once the file actually arrived, which is what the
* vetting desk uses to unlock "Verify".
*/
function useOpenFile() {
	const [opening, setOpening] = (0, import_react.useState)(null);
	return {
		open: (0, import_react.useCallback)(async (key, url, onOpened) => {
			if (!url) {
				toast.error("No file was uploaded for this item.");
				return;
			}
			const tab = window.open("", "_blank");
			setOpening(key);
			try {
				const blob = await apiFetchBlob(url);
				const objectUrl = URL.createObjectURL(blob);
				if (tab) tab.location.href = objectUrl;
				else window.open(objectUrl, "_blank");
				setTimeout(() => URL.revokeObjectURL(objectUrl), 3e5);
				onOpened?.();
			} catch (err) {
				tab?.close();
				toast.error("Could not open this file", { description: err instanceof ApiError ? err.message : "Please try again." });
			} finally {
				setOpening(null);
			}
		}, []),
		opening
	};
}
function OpenFileButton({ label, url, fileKey, onOpened }) {
	const { open, opening } = useOpenFile();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
		size: "sm",
		variant: "outline",
		disabled: !url || opening !== null,
		onClick: () => void open(fileKey, url, onOpened),
		children: [opening ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-3.5 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "size-3.5" }), label]
	});
}
var yesNo = (v) => v === void 0 ? "-" : v ? "Yes" : "No";
var text = (v) => v === void 0 || v === null || v === "" ? "-" : String(v);
var list = (v) => v && v.length ? v.join(", ") : "-";
var title = (v) => v.replace(/_/g, " ").replace(/^\w/, (c) => c.toUpperCase());
function Field({ label, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "text-xs text-muted-foreground",
		children: label
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "break-words",
		children
	})] });
}
function Section({ heading, empty, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground",
		children: heading
	}), empty ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "text-sm text-muted-foreground",
		children: "Not provided yet."
	}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid grid-cols-2 gap-x-6 gap-y-2 sm:grid-cols-3",
		children
	})] });
}
function PersonnelCard({ person }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-md border border-border px-3 py-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-center justify-between gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "font-medium",
				children: [
					person.full_name,
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-xs font-normal text-muted-foreground",
						children: [
							"(",
							person.role,
							")"
						]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OpenFileButton, {
					label: "Open CV",
					url: person.cv_url,
					fileKey: `cv-${person.id}`
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OpenFileButton, {
					label: "Open certificate",
					url: person.certificate_url,
					fileKey: `cert-${person.id}`
				})]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-2 grid grid-cols-2 gap-x-6 gap-y-2 sm:grid-cols-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Discipline",
					children: text(person.discipline)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Qualification",
					children: text(person.qualification)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Years of experience",
					children: text(person.years_experience)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Registration number",
					children: text(person.registration_number)
				})
			]
		})]
	});
}
function Rows({ rows }) {
	if (!rows || rows.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "text-sm text-muted-foreground",
		children: "None added."
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "space-y-1",
		children: rows.map((row, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "break-words",
			children: Object.values(row).filter(Boolean).map(String).join(" · ")
		}, index))
	});
}
function RowsSection({ heading, rows }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground",
		children: heading
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Rows, { rows })] });
}
/** The Quality & Control organisation application, section by section. */
function QualityApplicationDetails({ profile: q }) {
	const org = q.organisation;
	const acc = q.accreditation;
	const sampling = q.sampling;
	const decl = q.declaration;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
				heading: "Organisation details",
				empty: !org,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Registered legal name",
						children: text(org?.legal_name)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Trading name",
						children: text(org?.trading_name)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Organisation type",
						children: text(org?.organisation_type)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "CAC / registration number",
						children: text(org?.registration_number)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "TIN",
						children: text(org?.tax_identifier)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Website",
						children: text(org?.website)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Registered address",
						children: text(org?.registered_address)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Country",
						children: text(org?.country)
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
				heading: "Services & testing capability",
				empty: !q.services,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Capabilities",
					children: list(q.services?.capabilities)
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Minerals / materials supported",
					children: list(q.services?.minerals)
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RowsSection, {
				heading: "Laboratories",
				rows: q.laboratories?.laboratories
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
				heading: "Accreditation & scope",
				empty: !acc,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Accreditation body",
						children: text(acc?.accreditation_body)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Accreditation number",
						children: text(acc?.accreditation_number)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Accreditation expiry",
						children: text(acc?.accreditation_expiry)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Standard",
						children: text(acc?.standard)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Accredited scope",
						children: text(acc?.accredited_scope)
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
				heading: "Testing methods",
				empty: !q["testing-methods"],
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Methods",
					children: list(q["testing-methods"]?.testing_methods)
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RowsSection, {
				heading: "Equipment register",
				rows: q.equipment?.equipment
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RowsSection, {
				heading: "Key personnel",
				rows: q.personnel?.personnel
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
				heading: "Sampling & inspection capability",
				empty: !sampling,
				children: sampling?.offers_sampling === false ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Offers field sampling",
					children: "No, tests delivered samples only"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Geographic coverage",
						children: list(sampling?.geographic_coverage)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Field sampling teams",
						children: text(sampling?.field_sampling_teams)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Tamper-evident sealing",
						children: text(sampling?.tamper_evident_sealing)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Sampling procedure summary",
						children: text(sampling?.sampling_procedure_summary)
					})
				] })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
				heading: "Declaration",
				empty: !decl,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Information is true and complete",
						children: yesNo(decl?.information_true)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Consents to verification",
						children: yesNo(decl?.consent_to_verification)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Understands upload is not verification",
						children: yesNo(decl?.understands_verification)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Signed by",
						children: text(decl?.signature)
					})
				]
			})
		]
	});
}
/** Every onboarding section an applicant filled in, read-only, for the desk. */
function ApplicationDetails({ application: a }) {
	const org = a.organisation_profile;
	const rep = a.representative;
	const svc = a.services;
	const pro = a.professional_capability;
	const insp = a.inspection_capability;
	const conflict = a.conflict_declaration;
	const decl = a.declaration;
	const isEmpty = (o) => Object.keys(o).length === 0;
	if (a.quality_profile && !isEmpty(a.quality_profile)) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QualityApplicationDetails, { profile: a.quality_profile });
	const counts = [
		["Compliance professionals", pro.compliance_professionals],
		["Mining engineers", pro.mining_engineers],
		["Geologists", pro.geologists],
		["Environmental specialists", pro.environmental_specialists],
		["HSE specialists", pro.hse_specialists],
		["Legal / regulatory specialists", pro.legal_regulatory_specialists],
		["Field inspectors", pro.field_inspectors],
		["Other technical personnel", pro.other_technical_personnel]
	];
	const confirmations = [
		["Information is accurate", decl.accuracy_confirmed],
		["Documents are genuine", decl.documents_genuine],
		["Agrees to comply with Beldium requirements", decl.compliance_agreed],
		["Will disclose material changes", decl.disclose_changes],
		["Signatory is authorised", decl.authorised],
		["Final confirmation", decl.confirmed]
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
				heading: "Organisation",
				empty: isEmpty(org),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Registered legal name",
						children: text(org.name)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Organisation type",
						children: text(org.organisation_type && title(org.organisation_type))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Registration number",
						children: text(org.registration_number)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Tax identifier",
						children: text(org.tax_identifier)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Year established",
						children: text(org.year_established)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Website",
						children: text(org.website)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Registered address",
						children: text(org.registered_address)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Operating address",
						children: text(org.operating_address)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Country",
						children: text(org.country)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Field, {
						label: "State / LGA",
						children: [
							text(org.state),
							" / ",
							text(org.lga)
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
				heading: "Representative",
				empty: isEmpty(rep),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Full name",
						children: text(rep.full_name)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Position",
						children: text(rep.position)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Official email",
						children: text(rep.official_email)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Official phone",
						children: text(rep.official_phone)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Authorised to represent",
						children: yesNo(rep.authorised)
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
				heading: "Compliance services",
				empty: isEmpty(svc),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Services offered",
						children: list(svc.selected_services)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Geographic coverage",
						children: text(svc.geographic_coverage && title(svc.geographic_coverage))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "States covered",
						children: list(svc.states_covered)
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
				heading: "Professional capability",
				empty: isEmpty(pro),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Years of mining experience",
					children: text(pro.years_mining_experience)
				}), counts.map(([label, value]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label,
					children: text(value)
				}, label))]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
				heading: "Inspection capability",
				empty: isEmpty(insp),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Conducts physical inspections",
						children: yesNo(insp.conducts_physical_inspections)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Active inspectors",
						children: text(insp.active_inspectors)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Max inspections per month",
						children: text(insp.maximum_inspections_per_month)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Average turnaround",
						children: text(insp.average_turnaround_time)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Typical mobilisation time",
						children: text(insp.typical_mobilisation_time)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Evidence standards",
						children: list(insp.inspection_evidence_standards)
					}),
					insp.equipment && Object.keys(insp.equipment).length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Equipment / evidence capture",
						children: Object.entries(insp.equipment).map(([name, value]) => `${name}: ${typeof value === "boolean" ? yesNo(value) : String(value)}`).join(", ")
					}) : null
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
				heading: "Conflict declaration",
				empty: isEmpty(conflict),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Owns mining assets",
						children: yesNo(conflict.owns_assets)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Serves mining companies",
						children: yesNo(conflict.serves_mining_companies)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Trades minerals",
						children: yesNo(conflict.trades_minerals)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Relationships disclosed",
						children: text(conflict.relationships)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Agreed to disclosure terms",
						children: yesNo(conflict.agreed)
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
				heading: "Declarations",
				empty: isEmpty(decl),
				children: [
					confirmations.map(([label, value]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label,
						children: yesNo(value)
					}, label)),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Signatory name",
						children: text(decl.signatory_name)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Signatory position",
						children: text(decl.signatory_position)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Declaration date",
						children: text(decl.declaration_date)
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground",
				children: [
					"Personnel (",
					a.personnel.length,
					")"
				]
			}), a.personnel.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted-foreground",
				children: "No personnel added yet."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-2",
				children: a.personnel.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PersonnelCard, { person: p }, p.id))
			})] })
		]
	});
}
function sectorName$1(slug) {
	return VERTICAL_BY_SLUG[slug]?.name ?? slug;
}
function errorText(error, fallback) {
	return error instanceof ApiError ? error.message : fallback;
}
function Shell({ title, description, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mb-6 overflow-hidden rounded-2xl border border-border bg-card",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "border-b border-border px-5 py-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-base font-semibold",
				children: title
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-muted-foreground",
				children: description
			})]
		}), children]
	});
}
/**
* Regulator access requests (BE-O5, D9). The operator checks the official
* email or the agency letter, then approves some or all of the sectors asked
* for, or rejects with a reason.
*/
function RegulatorAccessQueue({ sector }) {
	const requests = useRegulatorRequests("pending");
	const decide = useDecideRegulatorRequest();
	const [open, setOpen] = (0, import_react.useState)(null);
	const [sectors, setSectors] = (0, import_react.useState)([]);
	const [reason, setReason] = (0, import_react.useState)("");
	const rows = (requests.data?.results ?? []).filter((r) => !sector || r.requested_sectors.includes(sector));
	const start = (r) => {
		setOpen(r);
		setSectors(r.requested_sectors);
		setReason("");
	};
	const run = (input, done) => decide.mutateAsync(input).then(() => {
		toast.success(done);
		setOpen(null);
	}).catch((error) => toast.error(errorText(error, "The decision could not be saved.")));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, {
		title: "Regulator access requests",
		description: "Government agencies asking for read-only access. Check the official email or letter, then approve the sectors they may see.",
		children: [requests.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "p-6 text-sm text-muted-foreground",
			children: "Loading requests…"
		}) : requests.error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "p-6 text-sm text-destructive",
			children: errorText(requests.error, "Could not load requests.")
		}) : rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "p-10 text-center text-sm text-muted-foreground",
			children: "No regulator request is waiting."
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "overflow-x-auto",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Agency" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Requester" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Official email" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Sectors asked for" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Letter" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Asked" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
					className: "text-right",
					children: "Action"
				})
			] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: rows.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
					className: "font-medium",
					children: [r.agency_name, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-muted-foreground",
						children: [
							r.office,
							", ",
							r.state
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [r.requester_name || r.requester_email, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-muted-foreground",
					children: r.requester_title
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: r.official_email }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: r.requested_sectors.map(sectorName$1).join(", ") }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: r.has_authority_letter ? r.authority_letter_name : "None" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: r.created_at.slice(0, 10) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					className: "text-right",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "sm",
						onClick: () => start(r),
						children: "Review"
					})
				})
			] }, r.id)) })] })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
			open: open !== null,
			onOpenChange: (v) => !v && setOpen(null),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: open?.agency_name }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogDescription, { children: [
					open?.official_email,
					". ",
					open?.mandate || "No mandate note."
				] })] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-medium",
						children: "Sectors to approve"
					}), open?.requested_sectors.map((slug) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "flex items-center gap-2 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
							checked: sectors.includes(slug),
							onCheckedChange: (v) => setSectors((s) => v === true ? [...s, slug] : s.filter((x) => x !== slug))
						}), sectorName$1(slug)]
					}, slug))]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-medium",
						children: "Reason (needed to reject)"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
						rows: 2,
						value: reason,
						onChange: (e) => setReason(e.target.value)
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "outline",
					disabled: decide.isPending || !reason.trim() || !open,
					onClick: () => open && void run({
						id: open.id,
						decision: "reject",
						reason
					}, "Request rejected"),
					children: "Reject"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					disabled: decide.isPending || sectors.length === 0 || !open,
					onClick: () => open && void run({
						id: open.id,
						decision: "approve",
						sectors
					}, "Access approved"),
					children: [
						"Approve ",
						sectors.length,
						" sector",
						sectors.length === 1 ? "" : "s"
					]
				})] })
			] })
		})]
	});
}
/**
* Submitted applications from a sector's own companies (BE-O3): processors,
* warehouse operators, exporters and buyers. Verified or rejected here.
*/
function ParticipantQueue({ sector }) {
	const applications = useParticipantApplications();
	const decide = useDecideParticipantOrganisation();
	const rows = (applications.data?.results ?? []).filter((a) => a.status === "submitted" && a.organisation.verification_status === "under_review" && (!sector || a.sector === sector));
	const run = (organisationId, decision) => {
		const reason = decision === "rejected" ? window.prompt("Reason for rejecting") ?? "" : "";
		if (decision === "rejected" && !reason.trim()) return;
		decide.mutateAsync({
			organisationId,
			decision,
			reason
		}).then(() => toast.success(decision === "verified" ? "Company verified" : "Company rejected")).catch((error) => toast.error(errorText(error, "The decision could not be saved.")));
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, {
		title: "Company applications",
		description: "Processing companies, warehouse operators, exporters and buyers that have submitted their application.",
		children: applications.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "p-6 text-sm text-muted-foreground",
			children: "Loading applications…"
		}) : applications.error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "p-6 text-sm text-destructive",
			children: errorText(applications.error, "Could not load applications.")
		}) : rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "p-10 text-center text-sm text-muted-foreground",
			children: "No company application is waiting."
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "overflow-x-auto",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Reference" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Company" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Type" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Sector" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Documents" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Submitted" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
					className: "text-right",
					children: "Action"
				})
			] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: rows.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					className: "font-mono text-xs",
					children: a.organisation.beldium_id
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					className: "font-medium",
					children: a.organisation.name
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [ORGANISATION_TYPE_LABELS[a.organisation.organisation_type], a.participant_subtype ? ` (${a.participant_subtype})` : ""] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: sectorName$1(a.sector) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: a.documents.length }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: a.submitted_at?.slice(0, 10) ?? "-" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
					className: "space-x-2 text-right",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "sm",
						variant: "outline",
						disabled: decide.isPending,
						onClick: () => run(a.organisation.id, "rejected"),
						children: "Reject"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "sm",
						disabled: decide.isPending,
						onClick: () => run(a.organisation.id, "verified"),
						children: "Verify"
					})]
				})
			] }, a.id)) })] })
		})
	});
}
/**
* What the reviewer should confirm against the file, with the applicant's own
* answers alongside so they can be compared without leaving the viewer.
*/
function checklistFor(document, application) {
	const org = application.organisation_profile;
	const name = org.name ? `"${org.name}"` : "the applicant organisation";
	const items = [`The file is legible, complete, and is genuinely a ${document.title}`, `It is issued to ${name}`];
	switch (document.document_type) {
		case "certificate_of_incorporation":
		case "cac_status_report":
			items.push(`The registration number matches ${org.registration_number ?? "the one declared"}`);
			items.push(`The registered address matches the one declared`);
			break;
		case "tin_evidence":
			items.push(`The tax identifier matches ${org.tax_identifier ?? "the one declared"}`);
			break;
		case "key_personnel_cvs": items.push("The CVs cover the personnel listed on the application");
	}
	items.push("It is current: not expired, revoked or superseded");
	return items;
}
function Detail({ label, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "text-xs text-muted-foreground",
		children: label
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "break-words text-sm",
		children
	})] });
}
var STATUS_TEXT = {
	requested: "Requested",
	submitted: "Under Review",
	verified: "Verified",
	rejected: "Rejected"
};
var STATUS_TONE = {
	requested: "bg-muted text-muted-foreground",
	submitted: "bg-amber-100 text-amber-800",
	verified: "bg-emerald-100 text-emerald-800",
	rejected: "bg-red-100 text-red-800"
};
function DocumentStatusBadge({ status }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium", STATUS_TONE[status]),
		children: STATUS_TEXT[status] ?? status
	});
}
/**
* Full-screen reader for an applicant's documents: the file rendered inline,
* its metadata, a checklist of what to confirm against the application, and
* Verify / Reject. Verify stays locked until the file has loaded and every
* checklist item is ticked; Reject needs a reason, which the applicant sees.
*/
function DocumentViewer({ application, documentId, onNavigate, onClose }) {
	const documents = application.documents;
	const index = documents.findIndex((d) => d.id === documentId);
	const document = index >= 0 ? documents[index] : null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open: document !== null,
		onOpenChange: (open) => !open && onClose(),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, {
			className: "flex h-[92vh] max-w-[min(96vw,1400px)] flex-col gap-0 overflow-hidden p-0",
			children: document ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ViewerBody, {
				application,
				document,
				position: `${index + 1} of ${documents.length}`,
				onPrevious: index > 0 ? () => onNavigate(documents[index - 1].id) : void 0,
				onNext: index < documents.length - 1 ? () => onNavigate(documents[index + 1].id) : void 0
			}, document.id) : null
		})
	});
}
function ViewerBody({ application, document, position, onPrevious, onNext }) {
	const { file, error } = useProtectedFile(document.file_url, document.original_name);
	const review = useReviewComplianceDocument(application.id);
	const checklist = (0, import_react.useMemo)(() => checklistFor(document, application), [document, application]);
	const [checked, setChecked] = (0, import_react.useState)(() => checklist.map(() => false));
	const [notes, setNotes] = (0, import_react.useState)("");
	const [rejecting, setRejecting] = (0, import_react.useState)(false);
	const org = application.organisation_profile;
	const reviewable = document.status === "submitted";
	const allChecked = checked.every(Boolean);
	const canVerify = reviewable && file !== null && allChecked && !review.isPending;
	const act = async (status) => {
		try {
			await review.mutateAsync({
				documentId: document.id,
				status,
				notes: notes.trim() || void 0
			});
			toast.success(`${document.title} marked ${status}`);
			setRejecting(false);
			onNext?.();
		} catch (err) {
			toast.error("Could not review this document", { description: err instanceof ApiError ? err.message : "Please try again." });
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, {
		className: "border-b border-border px-5 py-3 pr-12",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-center gap-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
					className: "text-base",
					children: document.title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DocumentStatusBadge, { status: document.status }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-xs text-muted-foreground",
					children: position
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "ml-auto flex items-center gap-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						size: "sm",
						variant: "ghost",
						disabled: !onPrevious,
						onClick: onPrevious,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "size-4" }), " Previous"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						size: "sm",
						variant: "ghost",
						disabled: !onNext,
						onClick: onNext,
						children: ["Next ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "size-4" })]
					})]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogDescription, {
			className: "text-xs",
			children: [
				org.name ?? "Unnamed organisation",
				" · ",
				application.reference ?? application.id
			]
		})]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid min-h-0 flex-1 grid-cols-1 lg:grid-cols-[1fr_360px]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "min-h-[50vh] border-b border-border lg:min-h-0 lg:border-b-0 lg:border-r",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Preview, {
				file,
				error,
				hasUrl: Boolean(document.file_url),
				name: document.original_name
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
			className: "space-y-5 overflow-y-auto p-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "space-y-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-semibold uppercase tracking-wide text-muted-foreground",
							children: "File details"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Detail, {
							label: "File name",
							children: document.original_name || "-"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Detail, {
							label: "Document type",
							children: document.document_type
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Detail, {
									label: "Format",
									children: file?.type || "-"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Detail, {
									label: "Size",
									children: file ? formatBytes(file.size) : "-"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Detail, {
									label: "Uploaded",
									children: formatDate(document.created_at)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Detail, {
									label: "Last updated",
									children: formatDate(document.updated_at)
								})
							]
						}),
						document.reviewed_at ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Detail, {
							label: "Reviewed",
							children: formatDate(document.reviewed_at)
						}) : null,
						document.request_message ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Detail, {
							label: "Request sent to applicant",
							children: document.request_message
						}) : null,
						document.review_notes ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Detail, {
							label: "Review notes",
							children: document.review_notes
						}) : null,
						file ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-2 pt-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								variant: "outline",
								asChild: true,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: file.url,
									target: "_blank",
									rel: "noreferrer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "size-3.5" }), " New tab"]
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								variant: "outline",
								asChild: true,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: file.url,
									download: document.original_name || document.document_type,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "size-3.5" }), " Download"]
								})
							})]
						}) : null
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "space-y-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-semibold uppercase tracking-wide text-muted-foreground",
							children: "Declared by applicant"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Detail, {
									label: "Legal name",
									children: org.name ?? "-"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Detail, {
									label: "Registration no.",
									children: org.registration_number ?? "-"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Detail, {
									label: "Tax identifier",
									children: org.tax_identifier ?? "-"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Detail, {
									label: "Year established",
									children: org.year_established ?? "-"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Detail, {
							label: "Registered address",
							children: org.registered_address ?? "-"
						})
					]
				}),
				reviewable ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-semibold uppercase tracking-wide text-muted-foreground",
							children: "Verify contents"
						}),
						checklist.map((item, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex cursor-pointer items-start gap-2 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
								className: "mt-0.5",
								checked: checked[i] ?? false,
								disabled: !file,
								onCheckedChange: (v) => setChecked((current) => current.map((c, j) => j === i ? v === true : c))
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item })]
						}, item)),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
							value: notes,
							onChange: (e) => setNotes(e.target.value),
							rows: 3,
							placeholder: rejecting ? "Why is this document being rejected? The applicant will see this." : "Review notes (optional)"
						}),
						rejecting ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "outline",
								className: "flex-1",
								onClick: () => setRejecting(false),
								children: "Cancel"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "destructive",
								className: "flex-1",
								disabled: !notes.trim() || review.isPending,
								onClick: () => void act("rejected"),
								children: "Confirm reject"
							})]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								className: "flex-1",
								disabled: !canVerify,
								title: !file ? "Wait for the document to load" : !allChecked ? "Tick every check first" : void 0,
								onClick: () => void act("verified"),
								children: [review.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }) : null, "Verify document"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "outline",
								className: "flex-1",
								disabled: review.isPending,
								onClick: () => setRejecting(true),
								children: "Reject"
							})]
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground",
					children: document.status === "requested" ? "Waiting on the applicant to upload this document." : `This document has already been ${document.status}.`
				})
			]
		})]
	})] });
}
var PARTNER_TYPES = [
	"compliance_partner",
	"inspection_body",
	"laboratory",
	"regulator",
	"logistics_company"
];
var statusLabel = {
	draft: "Draft",
	under_review: "Under Review",
	action_required: "Info Requested",
	conditionally_approved: "Conditionally Approved",
	verified: "Verified",
	rejected: "Rejected"
};
var statusTone = {
	draft: "bg-muted text-muted-foreground",
	under_review: "bg-amber-100 text-amber-800",
	action_required: "bg-orange-100 text-orange-800",
	conditionally_approved: "bg-blue-100 text-blue-800",
	verified: "bg-emerald-100 text-emerald-800",
	rejected: "bg-red-100 text-red-800"
};
var REVIEWABLE_STATUSES = [
	"under_review",
	"action_required",
	"conditionally_approved"
];
function Badge({ label, tone }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium", tone),
		children: label
	});
}
function DocumentRow({ document, onOpen }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-wrap items-center justify-between gap-3 rounded-md border border-border px-3 py-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			className: "text-left text-sm hover:underline",
			onClick: onOpen,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-medium",
					children: document.title
				}),
				" ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "text-xs text-muted-foreground",
					children: [
						"(",
						document.original_name || document.document_type,
						")"
					]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DocumentStatusBadge, { status: document.status }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				size: "sm",
				variant: document.status === "submitted" ? "default" : "outline",
				onClick: onOpen,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileSearch, { className: "size-3.5" }), document.status === "submitted" ? "Open & review" : "Open"]
			})]
		})]
	});
}
var UNFILED = "unfiled";
var sectorName = (slug) => COMPLIANCE_VERTICALS.find((v) => v.slug === slug)?.name.replace(/ Compliance$/, "") ?? "Not recorded";
function ApplicationRow({ application }) {
	const [expanded, setExpanded] = (0, import_react.useState)(false);
	const [rejecting, setRejecting] = (0, import_react.useState)(false);
	const [reason, setReason] = (0, import_react.useState)("");
	const decide = useDecideComplianceApplication();
	const setSector = useSetApplicationSector();
	const [openDocumentId, setOpenDocumentId] = (0, import_react.useState)(null);
	const canReview = REVIEWABLE_STATUSES.includes(application.status);
	const documentsPending = application.documents.filter((d) => d.status !== "verified").length;
	const readyToVerify = application.progress.percent === 100 && documentsPending === 0;
	const orgType = application.organisation_type ?? application.organisation_profile.organisation_type;
	const run = async (status, notes) => {
		try {
			await decide.mutateAsync({
				id: application.id,
				status,
				notes
			});
			toast.success(status === "verified" ? "Compliance partner verified" : "Application rejected", { description: status === "verified" ? `This organisation can now see and claim ${application.sector ? sectorName(application.sector).toLowerCase() : "sector"} applications.` : "The applicant can see the reason and resubmit." });
			setRejecting(false);
			setReason("");
		} catch (err) {
			toast.error("Could not record the decision", { description: err instanceof ApiError ? err.message : "Please try again." });
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
				className: "font-mono text-xs font-medium",
				children: application.reference ?? "-"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
				className: "text-sm font-medium",
				children: application.organisation_profile.name ?? "-"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
				className: "text-sm text-muted-foreground capitalize",
				children: orgType?.replace("_", " ") ?? "-"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
				className: "text-sm text-muted-foreground",
				children: sectorName(application.sector)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
				label: statusLabel[application.status],
				tone: statusTone[application.status]
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
				className: "text-sm text-muted-foreground",
				children: [application.progress.percent, "%"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
				className: "text-sm text-muted-foreground",
				children: application.submitted_at ? new Date(application.submitted_at).toLocaleDateString() : "Not submitted"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
				className: "text-right",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-end gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "sm",
						variant: "outline",
						onClick: () => setExpanded((v) => !v),
						children: expanded ? "Hide details" : "Review details"
					}), canReview ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "sm",
						disabled: !readyToVerify || decide.isPending,
						title: !readyToVerify ? "Complete every section and verify every document first" : void 0,
						onClick: () => void run("verified"),
						children: "Verify"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "sm",
						variant: "outline",
						disabled: decide.isPending,
						onClick: () => setRejecting(true),
						children: "Reject"
					})] }) : null]
				})
			})
		] }),
		expanded ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
			colSpan: 8,
			className: "bg-muted/30",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-3 py-3 text-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "flex flex-wrap items-center gap-2 text-xs text-muted-foreground",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-semibold uppercase tracking-wide",
								children: "Sector"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: application.sector ?? "",
								disabled: setSector.isPending,
								onChange: (e) => {
									if (!e.target.value) return;
									setSector.mutate({
										id: application.id,
										sector: e.target.value
									}, {
										onSuccess: () => toast.success(`Filed under ${sectorName(e.target.value)}`),
										onError: (err) => toast.error("Could not change the sector", { description: err instanceof ApiError ? err.message : "Please try again." })
									});
								},
								className: "rounded-md border border-border bg-background px-2 py-1 text-sm text-foreground",
								children: [application.sector ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "",
									children: "Not recorded: choose one"
								}), COMPLIANCE_VERTICALS.map((v) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: v.slug,
									children: sectorName(v.slug)
								}, v.slug))]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "The sector this organisation applied to work in." })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ApplicationDetails, { application }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground",
							children: [
								"Documents (",
								application.documents.length,
								")"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mb-2 text-xs text-muted-foreground",
							children: "Open each document to read it and check its contents against what the applicant declared."
						}),
						application.documents.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted-foreground",
							children: "No documents submitted yet."
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-2",
							children: application.documents.map((doc) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DocumentRow, {
								document: doc,
								onOpen: () => setOpenDocumentId(doc.id)
							}, doc.id))
						})
					] }),
					application.progress.outstanding_sections.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-muted-foreground",
						children: ["Outstanding sections: ", application.progress.outstanding_sections.join(", ")]
					}) : null
				]
			})
		}) }) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DocumentViewer, {
			application,
			documentId: openDocumentId,
			onNavigate: setOpenDocumentId,
			onClose: () => setOpenDocumentId(null)
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
			open: rejecting,
			onOpenChange: setRejecting,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Reject this application?" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: "The applicant will see this reason and can revise and resubmit." })] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
					value: reason,
					onChange: (e) => setReason(e.target.value),
					placeholder: "Why is this being rejected?",
					rows: 4
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "outline",
					onClick: () => setRejecting(false),
					children: "Cancel"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "destructive",
					disabled: !reason.trim() || decide.isPending,
					onClick: () => void run("rejected", reason),
					children: "Reject application"
				})] })
			] })
		})
	] });
}
function DedupePanel() {
	const [report, setReport] = (0, import_react.useState)(null);
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [applying, setApplying] = (0, import_react.useState)(false);
	const preview = async () => {
		setLoading(true);
		try {
			setReport(await dedupeOrganisations(false));
		} catch (err) {
			toast.error("Could not check for duplicates", { description: err instanceof ApiError ? err.message : "Please try again." });
		} finally {
			setLoading(false);
		}
	};
	const apply = async () => {
		setApplying(true);
		try {
			const result = await dedupeOrganisations(true);
			setReport(result);
			toast.success(`Removed ${result.organisations_removed} duplicate organisation(s).`);
		} catch (err) {
			toast.error("Could not remove duplicates", { description: err instanceof ApiError ? err.message : "Please try again." });
		} finally {
			setApplying(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mb-8 overflow-hidden rounded-2xl border border-border bg-card",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-center justify-between gap-3 border-b border-border p-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-lg font-semibold",
				children: "Duplicate organisations"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-muted-foreground",
				children: "Onboarding used to let the same company end up as several separate organisation records. New duplicates are blocked now; this cleans up ones already in the database. For each group sharing a name and type, one organisation is kept (a verified one if there's exactly one, otherwise the oldest) and the rest are removed along with any mine sites or mining applications only they held."
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "outline",
				onClick: () => void preview(),
				disabled: loading,
				children: loading ? "Checking…" : "Check for duplicates"
			})]
		}), report ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "p-5",
			children: report.groups.length === 0 && report.skipped_ambiguous.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted-foreground",
				children: "No duplicates found."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				report.groups.map((group) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-4 rounded-lg border border-border p-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm font-medium",
							children: [
								group.name,
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-muted-foreground",
									children: [
										"(",
										group.organisation_type.replace("_", " "),
										")"
									]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 text-xs text-muted-foreground",
							children: ["Keeping ", group.keeper_beldium_id ?? group.keeper_id]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-2 space-y-1",
							children: group.removed.map((org) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "text-xs text-muted-foreground",
								children: [
									report.applied ? "Removed" : "Would remove",
									" ",
									org.beldium_id ?? org.id,
									":",
									" ",
									org.verification_status,
									", ",
									org.site_count,
									" site(s),",
									" ",
									org.mining_application_count,
									" mining application(s), members:",
									" ",
									org.member_emails.join(", ") || "none"
								]
							}, org.id))
						})
					]
				}, `${group.name}-${group.organisation_type}`)),
				report.skipped_ambiguous.map((skipped) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-4 rounded-lg border border-amber-300 bg-amber-50 p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm font-medium text-amber-900",
						children: [
							skipped.name,
							" (",
							skipped.organisation_type.replace("_", " "),
							"), skipped"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 text-xs text-amber-800",
						children: [skipped.reason, ". Resolve this one manually."]
					})]
				}, `${skipped.name}-${skipped.organisation_type}`)),
				!report.applied && report.organisations_removed > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "destructive",
					onClick: () => void apply(),
					disabled: applying,
					children: applying ? "Removing…" : `Remove ${report.organisations_removed} duplicate(s)`
				}) : null
			] })
		}) : null]
	});
}
var LOGISTICS_STATUS_LABEL = {
	draft: "Draft",
	submitted: "Submitted",
	under_review: "Under Review",
	awaiting_information: "Info Requested",
	conditionally_approved: "Conditionally Approved",
	approved: "Approved",
	rejected: "Rejected"
};
var LOGISTICS_STATUS_TONE = {
	draft: statusTone.draft,
	submitted: statusTone.under_review,
	under_review: statusTone.under_review,
	awaiting_information: statusTone.action_required,
	conditionally_approved: statusTone.conditionally_approved,
	approved: statusTone.verified,
	rejected: statusTone.rejected
};
var LOGISTICS_WAITING = [
	"submitted",
	"under_review",
	"awaiting_information"
];
/**
* Haulage companies applying for logistics compliance. These are not partner
* applications: they live in the logistics API and are reviewed on the logistics
* desk, so each row hands over to that desk rather than deciding here.
*/
function LogisticsCompanyQueue() {
	const applications = useLogisticsApplications();
	const companies = useLogisticsCompanies();
	const { signIn: startSession } = useSession();
	const navigate = useNavigate();
	const rows = (applications.data?.results ?? []).filter((a) => a.status !== "draft");
	const companyFor = (id) => companies.data?.results.find((c) => c.id === id);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mb-6 overflow-hidden rounded-2xl border border-border bg-card",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "border-b border-border px-5 py-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-base font-semibold",
				children: "Logistics company applications"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-muted-foreground",
				children: "Haulage companies that have submitted their application. Review and decide them on the logistics desk."
			})]
		}), applications.isPending || companies.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "p-6 text-sm text-muted-foreground",
			children: "Loading applications…"
		}) : applications.error || companies.error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "p-6 text-sm text-destructive",
			children: applications.error instanceof ApiError ? applications.error.message : "Could not load logistics applications."
		}) : rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "p-10 text-center text-sm text-muted-foreground",
			children: "No logistics company applications have been submitted yet."
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "overflow-x-auto",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Reference" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Company" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Status" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Reviewer" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Documents" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Submitted" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
					className: "text-right",
					children: "Action"
				})
			] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: rows.map((application) => {
				const company = companyFor(application.company);
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						className: "font-mono text-xs",
						children: company?.reference ?? "-"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						className: "font-medium",
						children: company?.name ?? "-"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
						label: LOGISTICS_STATUS_LABEL[application.status],
						tone: LOGISTICS_STATUS_TONE[application.status]
					}) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: application.reviewer_name || "Unassigned" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: application.progress.documents_submitted }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: application.submitted_at?.slice(0, 10) ?? "-" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						className: "text-right",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "sm",
							disabled: !company,
							onClick: () => {
								if (!company) return;
								startSession("logistics", "operator");
								navigate({
									to: "/logistics/operator/applications/$companyId",
									params: { companyId: company.reference },
									search: { tab: "overview" }
								});
							},
							children: "Open review"
						})
					})
				] }, application.id);
			}) })] })
		})]
	});
}
function Page() {
	const { user, status, signOut } = useAuth();
	const navigate = useNavigate();
	const { data, isPending, error } = useApplicationsByOrganisationType(PARTNER_TYPES);
	const logisticsApplications = useLogisticsApplications();
	const [tab, setTab] = (0, import_react.useState)("all");
	(0, import_react.useEffect)(() => {
		if (status === "unauthenticated") navigate({ to: "/signin" });
	}, [status, navigate]);
	if (status === "loading") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center text-sm text-muted-foreground",
		children: "Loading…"
	});
	if (status === "unauthenticated") return null;
	if (!user?.is_staff) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-muted/40 px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-sm rounded-2xl border border-border bg-card p-8 text-center shadow-sm",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-lg font-semibold",
				children: "Staff access only"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-muted-foreground",
				children: "This page is for Beldium's own compliance desk. Your account doesn't have staff access."
			})]
		})
	});
	const all = data?.results ?? [];
	const inTab = (app, key) => key === "all" || (key === UNFILED ? !app.sector : app.sector === key);
	const tabs = [
		{
			key: "all",
			label: "All sectors"
		},
		...COMPLIANCE_VERTICALS.map((v) => ({
			key: v.slug,
			label: sectorName(v.slug)
		})),
		...all.some((a) => !a.sector) ? [{
			key: UNFILED,
			label: "Sector not recorded"
		}] : []
	];
	const applications = all.filter((a) => inTab(a, tab));
	const logisticsWaiting = (logisticsApplications.data?.results ?? []).filter((a) => LOGISTICS_WAITING.includes(a.status)).length;
	const waiting = (key) => all.filter((a) => inTab(a, key) && REVIEWABLE_STATUSES.includes(a.status)).length + (key === "all" || key === "logistics" ? logisticsWaiting : 0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-muted/40",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "flex items-center justify-between border-b border-border bg-surface px-6 py-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BeldiumLogo, { className: "size-9 rounded-2xl" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-display text-sm font-semibold",
					children: "Beldium Staff"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[11px] uppercase tracking-wide text-muted-foreground",
					children: "Compliance Partner Vetting"
				})] })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "hidden text-sm text-muted-foreground sm:block",
						children: user.email
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EvidenceExportLink, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GetHelpLink, { compact: true }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "outline",
						size: "sm",
						onClick: () => void signOut().then(() => navigate({ to: "/signin" })),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "size-4" }), " Log out"]
					})
				]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			className: "mx-auto max-w-6xl px-4 py-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DedupePanel, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "font-display text-2xl font-semibold",
						children: "Compliance partner applications"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-muted-foreground",
						children: "One tab per sector. Vet organisations applying to become a compliance partner or inspection body before they join the partner pool and gain visibility into mining applications. This is separate from the compliance dashboard so only Beldium's own desk can act here. Keep access limited to one or two staff accounts."
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mb-4 flex flex-wrap gap-2",
					role: "tablist",
					"aria-label": "Sector",
					children: tabs.map((t) => {
						const count = waiting(t.key);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							role: "tab",
							"aria-selected": tab === t.key,
							onClick: () => setTab(t.key),
							className: cn("inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors", tab === t.key ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-muted-foreground hover:text-foreground"),
							children: [t.label, count > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: cn("rounded-full px-1.5 text-xs", tab === t.key ? "bg-primary-foreground/20" : "bg-amber-100 text-amber-800"),
								title: `${count} awaiting review`,
								children: count
							}) : null]
						}, t.key);
					})
				}),
				tab === "all" || tab === "logistics" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogisticsCompanyQueue, {}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RegulatorAccessQueue, { sector: tab === "all" ? void 0 : tab }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ParticipantQueue, { sector: tab === "all" ? void 0 : tab }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "overflow-hidden rounded-2xl border border-border bg-card",
					children: isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "p-6 text-sm text-muted-foreground",
						children: "Loading applications…"
					}) : error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "p-6 text-sm text-destructive",
						children: error instanceof ApiError ? error.message : "Could not load applications."
					}) : applications.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "p-10 text-center text-sm text-muted-foreground",
						children: tab === "all" ? "No compliance-partner applications yet." : tab === UNFILED ? "Every application is filed under a sector." : `No ${sectorName(tab).toLowerCase()} compliance-partner applications yet.`
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "overflow-x-auto",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Reference" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Organisation" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Type" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Sector" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Status" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Progress" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Submitted" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
								className: "text-right",
								children: "Action"
							})
						] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: applications.map((app) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ApplicationRow, { application: app }, app.id)) })] })
					})
				})
			]
		})]
	});
}
//#endregion
export { Page as component };
