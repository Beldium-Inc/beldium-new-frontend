import { i as __toESM } from "../_runtime.mjs";
import { i as VERTICAL_BY_SLUG, n as COMPLIANCE_VERTICALS } from "./verticals-qj1aJwpj.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { r as useSession } from "./session-kMVJ3CWi.mjs";
import { t as ApiError } from "./client-CU6z9Orn.mjs";
import { a as useQueryClient } from "../_libs/tanstack__react-query.mjs";
import { $ as useOrganisationDirectory, B as useCreateJoinRequest, D as updateOrganisation, H as useCreatePersonnel, J as useHasTokens, O as uploadDocument, Q as useMyOrganisations, R as useCreateComplianceApplication, T as saveSection, U as useCurrentUser, V as useCreateOrganisation, ct as useSaveSection, k as uploadErrorMessage, q as useDocumentRequirements, r as createOrganisation, u as invalidateApplication, ut as useSubmitApplication, w as saveQualitySection, y as queryKeys } from "./queries-DekPZGz_.mjs";
import { n as useAuth } from "./auth-Vm7pVrJ0.mjs";
import { S as useNavigate, x as Navigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { B as Plus, O as Search, P as RotateCcw, an as CircleAlert, fn as Check, l as Upload, m as Trash2, st as LoaderCircle } from "../_libs/lucide-react.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { t as Textarea } from "./textarea-kko37XEX.mjs";
import { n as DOCUMENT_STATUS_LABELS, o as ORGANISATION_TYPE_LABELS, s as fullName } from "./types-CcAr6ZJC.mjs";
import { i as ProgressHeader, n as InfoRow, o as StepBar, r as OptionCard, t as AuthShell } from "./ui-DI3yY_7P.mjs";
import { t as Checkbox } from "./checkbox-kt6FvQcE.mjs";
import { F as useSubmitLogisticsApplication, I as useUpdateCompany, L as useUpdateDriver, M as useSaveLogisticsApplicationSection, R as useUpdateVehicle, T as useLogisticsVehicles, a as useCreateApplication, g as useLogisticsCompanies, l as useCreateVehicle, m as useLogisticsApplications, o as useCreateCompany, s as useCreateDriver, v as useLogisticsDocuments, y as useLogisticsDrivers, z as useUploadLogisticsApplicationDocument } from "./logistics-queries-B4RY_B5Z.mjs";
import { i as useOnboarding } from "./store-CUZIKR3c.mjs";
import { t as logisticsDocumentCatalogue } from "./logistics-Cwdegqg-.mjs";
import { a as nigerianStates, c as regulatorCopyFor, d as regulatorInstitutionTypes, f as regulatoryRoleOptions, i as mineralOptions, l as regulatorDeclarationItems, n as authorisationLevels, o as orgApplicationCopyFor, s as professionalCopyFor, t as allNigerianStates, u as regulatorDocumentCatalogue } from "./data-CUA4ob17.mjs";
import { t as useApplicationContext } from "./application-f5_3Wnhk.mjs";
import { t as Route } from "./onboarding.application-CEz-ZrMB.mjs";
import { a as saveParticipantSection, i as registerParticipant, o as submitParticipantApplication, r as listParticipantApplications, s as uploadParticipantDocument, t as createRegulatorRequest } from "./onboarding-DwXqSZnv.mjs";
import { E as submitQualityProfessionalApplication } from "./quality-B6v6Ryh6.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/onboarding.application-qoQxlKsT.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var FieldErrorContext = (0, import_react.createContext)({
	errors: {},
	clear: () => {}
});
function FieldErrorProvider({ errors, clear, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldErrorContext.Provider, {
		value: {
			errors,
			clear
		},
		children
	});
}
/**
* The message for one field, and a change handler that clears it.
*
* Section payloads go up wrapped as `{ data: {...} }`, so DRF reports their
* failures as `data.<field>`, while flat endpoints like personnel report
* `<field>`. Both are accepted so a field does not need to know which kind of
* endpoint it will be sent to.
*/
function useFieldError(name) {
	const { errors, clear } = (0, import_react.useContext)(FieldErrorContext);
	if (!name) return {
		error: void 0,
		onEdit: () => {}
	};
	return {
		error: errors[`data.${name}`] ?? errors[name],
		onEdit: () => clear(name)
	};
}
/** Red ring and border, matching the destructive treatment used elsewhere. */
var ERROR_RING = "border-destructive ring-1 ring-destructive/40 focus-visible:ring-destructive";
function FieldMessage({ error }) {
	if (!error) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		role: "alert",
		className: "text-xs text-destructive",
		children: error
	});
}
function SelectField({ label, value, onChange, options, className, name }) {
	const id = label.toLowerCase().replace(/[^a-z]+/g, "-");
	const { error, onEdit } = useFieldError(name);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cn("space-y-1.5", className),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
				htmlFor: id,
				children: label
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
				id,
				value,
				"aria-invalid": Boolean(error),
				onChange: (e) => {
					onEdit();
					onChange(e.target.value);
				},
				className: cn("h-9 w-full rounded-md border border-input bg-background px-3 text-sm", error && ERROR_RING),
				children: options.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: o }, o))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldMessage, { error })
		]
	});
}
function TextField({ label, value, onChange, placeholder, type = "text", className, name }) {
	const id = label.toLowerCase().replace(/[^a-z]+/g, "-");
	const { error, onEdit } = useFieldError(name);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cn("space-y-1.5", className),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
				htmlFor: id,
				children: label
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
				id,
				type,
				value,
				placeholder,
				"aria-invalid": Boolean(error),
				className: cn(error && ERROR_RING),
				onChange: (e) => {
					onEdit();
					onChange(e.target.value);
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldMessage, { error })
		]
	});
}
/**
* Normalizes toward E.164 (+2348012345678, matching every phone regex and
* placeholder across this codebase) on blur. The API rejects anything else
* with DRF's raw "This value does not match the required pattern." — this
* fixes the common cases (leading 0, missing +) instead of making the user
* decode that error and retype the number themselves.
*/
function formatPhoneNumber(raw, countryCode = "234") {
	const trimmed = raw.trim();
	if (!trimmed) return trimmed;
	if (trimmed.startsWith("+")) return "+" + trimmed.slice(1).replace(/\D/g, "");
	const digits = trimmed.replace(/\D/g, "");
	if (!digits) return trimmed;
	if (digits.startsWith("00")) return "+" + digits.slice(2);
	if (digits.startsWith("0")) return `+${countryCode}${digits.slice(1)}`;
	if (digits.startsWith(countryCode)) return `+${digits}`;
	return `+${countryCode}${digits}`;
}
function PhoneField({ label, value, onChange, placeholder = "+2348030000000", className, name }) {
	const id = label.toLowerCase().replace(/[^a-z]+/g, "-");
	const { error, onEdit } = useFieldError(name);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cn("space-y-1.5", className),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
				htmlFor: id,
				children: label
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
				id,
				type: "tel",
				inputMode: "tel",
				value,
				placeholder,
				"aria-invalid": Boolean(error),
				className: cn(error && ERROR_RING),
				onChange: (e) => {
					onEdit();
					onChange(e.target.value.replace(/[^\d+\s-]/g, ""));
				},
				onBlur: () => {
					const formatted = formatPhoneNumber(value);
					if (formatted !== value) onChange(formatted);
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldMessage, { error })
		]
	});
}
function AreaField({ label, value, onChange, placeholder, rows = 3, className, name }) {
	const id = label.toLowerCase().replace(/[^a-z]+/g, "-");
	const { error, onEdit } = useFieldError(name);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cn("space-y-1.5", className),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
				htmlFor: id,
				children: label
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
				id,
				rows,
				value,
				placeholder,
				"aria-invalid": Boolean(error),
				className: cn(error && ERROR_RING),
				onChange: (e) => {
					onEdit();
					onChange(e.target.value);
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldMessage, { error })
		]
	});
}
function ChipToggleGroup({ label, options, selected, onToggle, hint }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm font-medium",
			children: label
		}),
		hint && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 text-xs text-muted-foreground",
			children: hint
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-3 flex flex-wrap gap-2",
			children: options.map((o) => {
				const on = selected.includes(o);
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-pressed": on,
					onClick: () => onToggle(o),
					className: cn("rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors", on ? "border-brand bg-brand text-brand-foreground" : "border-border bg-surface text-muted-foreground hover:border-brand/40"),
					children: o
				}, o);
			})
		})
	] });
}
function YesNoField({ label, value, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-wrap items-center justify-between gap-3 rounded-[14px] border border-border bg-surface px-4 py-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-sm",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "flex gap-2",
			children: [{
				label: "Yes",
				v: true
			}, {
				label: "No",
				v: false
			}].map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => onChange(o.v),
				className: cn("rounded-full border px-4 py-1.5 text-xs font-medium transition-colors", value === o.v ? "border-brand bg-brand text-brand-foreground" : "border-border text-muted-foreground hover:border-brand/40"),
				children: o.label
			}, o.label))
		})]
	});
}
function SectionCard({ title, children, action }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-[18px] border border-border p-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-center justify-between gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-display text-sm font-semibold",
				children: title
			}), action]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-3",
			children
		})]
	});
}
/** Shown first in a select that has no sensible default. */
var SELECT_PLACEHOLDER = "Select…";
/**
* The organisation types a Q&C applicant picks from, and the platform-wide
* organisation type each one is registered as. The platform type decides which
* Quality & Control desk the organisation lands on.
*/
var qualityOrganisationTypes = [
	{
		label: "Laboratory",
		registersAs: "laboratory"
	},
	{
		label: "Assay Organisation",
		registersAs: "laboratory"
	},
	{
		label: "Inspection Organisation",
		registersAs: "inspection_body"
	},
	{
		label: "Quality Assurance Organisation",
		registersAs: "compliance_partner"
	},
	{
		label: "Conformity Assessment Organisation",
		registersAs: "compliance_partner"
	},
	{
		label: "Sampling Organisation",
		registersAs: "inspection_body"
	},
	{
		label: "Mineral Testing Organisation",
		registersAs: "laboratory"
	},
	{
		label: "Independent Inspection Organisation",
		registersAs: "inspection_body"
	},
	{
		label: "Other",
		registersAs: "compliance_partner"
	}
];
var qualityCapabilityOptions = [
	"Sampling",
	"Sample Inspection",
	"Mineral Testing",
	"Assay",
	"Laboratory Analysis",
	"Quality Verification",
	"Conformity Assessment",
	"Pre Shipment Inspection",
	"Post Processing Quality Testing",
	"Chain of Custody Verification",
	"Certificate / Report Issuance"
];
var qualityMineralOptions = [
	"Gold",
	"Tin (Cassiterite)",
	"Tantalum (Coltan)",
	"Tungsten (Wolframite)",
	"Lithium",
	"Lead / Zinc",
	"Copper",
	"Barite",
	"Iron Ore",
	"Gemstones"
];
var qualityTestingMethodOptions = [
	"Fire Assay (FA-AAS)",
	"ICP-OES",
	"ICP-MS",
	"XRF",
	"XRD",
	"Gravimetric",
	"Moisture (ISO 12742)",
	"Particle Size Distribution",
	"Leco Carbon / Sulphur"
];
var qualityCoverageOptions = [
	"North Central Nigeria",
	"North West Nigeria",
	"South West Nigeria",
	"South South Nigeria",
	"Great Lakes (DRC / Rwanda)",
	"West Africa (ECOWAS)",
	"European Union",
	"Global"
];
var qualitySealingOptions = [
	"Numbered seals",
	"Numbered seals + photo",
	"None"
];
/** The Q&C document checklist. `required` ones carry an asterisk in the form. */
var qualityDocumentCatalogue = [
	{
		type: "qc_organisation_registration",
		title: "CAC / Organisation Registration",
		required: true
	},
	{
		type: "qc_tin",
		title: "TIN",
		required: true
	},
	{
		type: "qc_laboratory_registration",
		title: "Laboratory Registration",
		required: true
	},
	{
		type: "qc_accreditation_certificate",
		title: "Accreditation Certificate",
		required: true
	},
	{
		type: "qc_accreditation_scope",
		title: "Accreditation Scope",
		required: true
	},
	{
		type: "qc_testing_method_evidence",
		title: "Testing Method Evidence",
		required: false
	},
	{
		type: "qc_equipment_calibration_certificates",
		title: "Equipment Calibration Certificates",
		required: false
	},
	{
		type: "qc_quality_management_documents",
		title: "Quality Management Documents",
		required: false
	},
	{
		type: "qc_regulatory_approvals",
		title: "Relevant Regulatory Approvals",
		required: false
	},
	{
		type: "qc_insurance",
		title: "Insurance",
		required: false
	},
	{
		type: "qc_other_supporting_documents",
		title: "Other Supporting Documents",
		required: false
	}
];
var qualityDeclarationItems = [
	{
		key: "information_true",
		label: "The information in this application is true, complete and not misleading."
	},
	{
		key: "consent_to_verification",
		label: "I consent to Beldium verifying documents with issuing bodies, accreditation registries and regulators."
	},
	{
		key: "understands_verification",
		label: "I understand uploading a document is not verification, and that approval can be conditioned, suspended or revoked."
	}
];
var qualityOfficerCapabilityOptions = [
	"Sampling",
	"Sample Inspection",
	"Pre Shipment Inspection",
	"Chain of Custody Verification"
];
var qualityOfficerDocumentCatalogue = [
	{
		type: "professional_qualifications",
		title: "Professional Qualifications",
		required: true
	},
	{
		type: "inspection_credentials",
		title: "Inspection Credentials",
		required: true
	},
	{
		type: "sampling_credentials",
		title: "Sampling Credentials",
		required: false
	},
	{
		type: "professional_certifications",
		title: "Professional Certifications",
		required: false
	},
	{
		type: "other_supporting_documents",
		title: "Other Supporting Documents",
		required: false
	}
];
var qualityAnalystDocumentCatalogue = [
	{
		type: "professional_qualifications",
		title: "Professional Qualifications",
		required: true
	},
	{
		type: "professional_certifications",
		title: "Professional Certifications",
		required: false
	},
	{
		type: "testing_method_evidence",
		title: "Testing Method Evidence",
		required: false
	},
	{
		type: "other_supporting_documents",
		title: "Other Supporting Documents",
		required: false
	}
];
var qualityRegulatorOrgDocuments = [
	{
		title: "Relevant Regulatory Approvals",
		required: true
	},
	{
		title: "CAC / Organisation Registration",
		required: false
	},
	{
		title: "Other Supporting Documents",
		required: false
	}
];
var qualityRegulatorOfficerDocuments = [
	{
		title: "Relevant Regulatory Approvals",
		required: true
	},
	{
		title: "Professional Qualifications",
		required: false
	},
	{
		title: "Other Supporting Documents",
		required: false
	}
];
var qualityIndependentDocuments = [
	{
		title: "Professional Qualifications",
		required: true
	},
	{
		title: "Professional Certifications",
		required: true
	},
	{
		title: "Sampling Credentials",
		required: false
	},
	{
		title: "Inspection Credentials",
		required: false
	},
	{
		title: "Equipment Calibration Certificates",
		required: false
	},
	{
		title: "Insurance",
		required: false
	},
	{
		title: "Other Supporting Documents",
		required: false
	}
];
/**
* A declaration is signed with the signer's full name, exactly as recorded.
*
* Mirrors compliance/signatory.py on the API, which refuses a mismatch on
* save and again on submit. Only spaces at either end and repeated spaces
* inside the name are ignored; letter case and spelling must match.
*/
function normaliseName(value) {
	return (value ?? "").replace(/\s+/g, " ").trim();
}
function namesMatch(signed, fullName) {
	const expected = normaliseName(fullName);
	return expected !== "" && normaliseName(signed) === expected;
}
/** Why `signed` is not accepted, or null when it matches `fullName`. */
function signatoryMismatch(signed, fullName, whose) {
	if (namesMatch(signed, fullName)) return null;
	const expected = normaliseName(fullName);
	if (!expected) return `Enter ${whose} first. The signatory name must match it exactly.`;
	return `The signatory name must match ${whose} exactly: ${expected}.`;
}
var required = (label) => `${label} *`;
function FieldNote({ error }) {
	if (!error) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		role: "alert",
		className: "mt-2 text-xs text-destructive",
		children: error
	});
}
/** A repeatable row of short text inputs: laboratories, equipment, people. */
function RowsField({ label, columns, rows, onChange, addLabel }) {
	const blank = Object.fromEntries(columns.map((c) => [c.key, ""]));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm font-medium",
			children: label
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-3 space-y-2",
			children: rows.map((row, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center gap-3 rounded-[14px] border border-border px-4 py-3 sm:flex-nowrap",
				children: [columns.map((column) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					type: column.type ?? "text",
					"aria-label": column.label,
					title: column.label,
					placeholder: column.placeholder ?? column.label,
					value: row[column.key],
					onChange: (e) => onChange(rows.map((r, i) => i === index ? {
						...r,
						[column.key]: e.target.value
					} : r))
				}, column.key)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "button",
					variant: "ghost",
					size: "icon",
					className: "shrink-0",
					"aria-label": `Remove row ${index + 1}`,
					disabled: rows.length === 1,
					onClick: () => onChange(rows.filter((_, i) => i !== index)),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" })
				})]
			}, index))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
			type: "button",
			variant: "ghost",
			size: "sm",
			className: "mt-2",
			onClick: () => onChange([...rows, blank]),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "mr-1 size-4" }),
				" ",
				addLabel
			]
		})
	] });
}
/** Rows somebody actually typed into; the always-present blank row is dropped. */
function filledRows(rows) {
	return rows.map((row) => Object.fromEntries(Object.entries(row).map(([key, value]) => [key, value.trim()]))).filter((row) => Object.values(row).some(Boolean));
}
var emptyQualityDeclaration = {
	information_true: false,
	consent_to_verification: false,
	understands_verification: false,
	signature: ""
};
/**
* `fullName` is the name the signature has to match exactly, and `whose`
* names it in the message ("your full name", "your full legal name").
*/
function validateQualityDeclaration(value, fullName, whose) {
	const errors = {};
	if (qualityDeclarationItems.some((item) => !value[item.key])) errors["declaration"] = "All three confirmations must be accepted.";
	if (!value.signature.trim()) errors["signature"] = "Type your full name to sign.";
	else {
		const mismatch = signatoryMismatch(value.signature, fullName, whose);
		if (mismatch) errors["signature"] = mismatch;
	}
	return errors;
}
function QualityDeclarationFields({ value, onChange, error, fullName }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-3",
		children: [
			qualityDeclarationItems.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "flex items-start gap-3 rounded-[14px] border border-border px-4 py-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
					className: "mt-0.5",
					checked: value[item.key],
					onCheckedChange: (c) => onChange({
						...value,
						[item.key]: Boolean(c)
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-sm",
					children: item.label
				})]
			}, item.key)),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldNote, { error }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
				name: "signature",
				label: "Signature (type full name)",
				value: value.signature,
				onChange: (v) => onChange({
					...value,
					signature: v
				})
			}),
			fullName.trim() && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-xs text-muted-foreground",
				children: [
					"Type your name exactly as ",
					fullName.trim(),
					"."
				]
			})
		]
	});
}
/** One line of a document checklist, with whatever control the flow supplies. */
function DocumentRow({ title, required: isRequired, detail, children, footer }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-wrap items-center justify-between gap-3 rounded-[14px] border border-border px-4 py-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm font-medium",
					children: [
						title,
						" ",
						isRequired ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-destructive",
							children: "*"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs font-normal text-muted-foreground",
							children: "(if applicable)"
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-muted-foreground",
					children: detail
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex shrink-0 items-center gap-2",
				children
			}),
			footer ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "w-full",
				children: footer
			}) : null
		]
	});
}
/** Which documents a locally kept application needs, ticked off as they are attached. */
function DocumentChecklist({ items, attached }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
		className: "space-y-1 rounded-[14px] border border-border px-4 py-3",
		children: items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
			className: "flex items-center justify-between gap-3 text-sm",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.title }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-xs text-muted-foreground",
				children: attached.includes(item.title) ? "Attached" : item.required ? "Required" : "Optional"
			})]
		}, item.title))
	});
}
var MINERALS = [
	"Lithium (Spodumene / Lepidolite)",
	"Tin (Cassiterite)",
	"Columbite / Tantalite",
	"Gold",
	"Lead / Zinc",
	"Barite",
	"Iron ore",
	"Gemstones",
	"Other"
];
var CORPORATE_DOCS = [
	{
		title: "CAC Certificate of Incorporation",
		required: true
	},
	{
		title: "CAC Status Report (Form CO7)",
		required: true
	},
	{
		title: "Tax Identification Certificate",
		required: true
	}
];
var COMMON_DECLARATIONS = [
	{
		key: "accurate",
		label: "The information in this application is true and complete."
	},
	{
		key: "verify",
		label: "Beldium may verify it with the issuing authorities and third parties."
	},
	{
		key: "notLicence",
		label: "A Beldium compliance record is not a government licence or permit."
	}
];
var PARTICIPANTS = {
	processing: {
		noun: "Processing company",
		operationsTitle: "Processing operations",
		operations: [
			{
				key: "processingTypes",
				label: "What you do",
				kind: "chips",
				required: true,
				options: [
					"Concentration / beneficiation",
					"Smelting",
					"Refining",
					"Toll processing",
					"Chemical processing"
				]
			},
			{
				key: "minerals",
				label: "Minerals you process",
				kind: "chips",
				required: true,
				options: MINERALS
			},
			{
				key: "designCapacity",
				label: "Design capacity (tonnes per month)",
				kind: "number",
				required: true
			},
			{
				key: "throughput",
				label: "Current throughput (tonnes per month)",
				kind: "number"
			},
			{
				key: "feedSources",
				label: "Where your feed comes from",
				kind: "chips",
				required: true,
				options: [
					"Own mines",
					"Licensed third-party miners",
					"Licensed traders / aggregators",
					"Imports"
				]
			},
			{
				key: "outputs",
				label: "Products you sell",
				kind: "text",
				placeholder: "Spodumene concentrate 6% Li2O"
			},
			{
				key: "processingLicence",
				label: "Mineral processing licence number",
				kind: "text",
				required: true
			}
		],
		sites: {
			title: "Plants",
			itemLabel: "plant",
			min: 1,
			columns: [
				{
					key: "name",
					label: "Plant name"
				},
				{
					key: "address",
					label: "Address / LGA"
				},
				{
					key: "state",
					label: "State"
				},
				{
					key: "gps",
					label: "GPS",
					placeholder: "9.9, 8.9"
				},
				{
					key: "capacity",
					label: "Capacity (t/month)"
				}
			]
		},
		documents: [
			...CORPORATE_DOCS,
			{
				title: "Mineral Processing Licence",
				required: true
			},
			{
				title: "Environmental Impact Assessment / Permit",
				required: true
			},
			{
				title: "Factory registration (Occupational H&S)",
				required: false
			},
			{
				title: "Waste and tailings management plan",
				required: false
			},
			{
				title: "Feedstock sourcing policy",
				required: false
			}
		],
		declarations: [...COMMON_DECLARATIONS, {
			key: "sourcing",
			label: "We only process feed from licensed and traceable sources."
		}]
	},
	warehousing: {
		noun: "Warehouse operator",
		operationsTitle: "Storage operations",
		operations: [
			{
				key: "storageTypes",
				label: "How you store material",
				kind: "chips",
				required: true,
				options: [
					"Covered warehouse",
					"Open yard",
					"Bagged / palletised",
					"Bulk",
					"Bonded store"
				]
			},
			{
				key: "minerals",
				label: "Minerals you store",
				kind: "chips",
				required: true,
				options: MINERALS
			},
			{
				key: "totalCapacity",
				label: "Total capacity (tonnes)",
				kind: "number",
				required: true
			},
			{
				key: "security",
				label: "Security in place",
				kind: "chips",
				options: [
					"Perimeter fence",
					"CCTV",
					"24-hour guards",
					"Access log",
					"Sealed bays"
				]
			},
			{
				key: "weighbridge",
				label: "Weighbridge on site",
				kind: "yesno",
				required: true
			},
			{
				key: "bonded",
				label: "Licensed as a bonded warehouse",
				kind: "yesno"
			},
			{
				key: "operatingLicence",
				label: "Warehouse operating licence / permit number",
				kind: "text"
			}
		],
		sites: {
			title: "Warehouses",
			itemLabel: "warehouse",
			min: 1,
			columns: [
				{
					key: "name",
					label: "Facility name"
				},
				{
					key: "address",
					label: "Address / LGA"
				},
				{
					key: "state",
					label: "State"
				},
				{
					key: "gps",
					label: "GPS",
					placeholder: "6.5, 3.4"
				},
				{
					key: "capacity",
					label: "Capacity (t)"
				}
			]
		},
		documents: [
			...CORPORATE_DOCS,
			{
				title: "Warehouse operating licence / permit",
				required: true
			},
			{
				title: "Fire safety certificate",
				required: true
			},
			{
				title: "Insurance for goods in custody",
				required: true
			},
			{
				title: "Bonded warehouse licence (if bonded)",
				required: false
			},
			{
				title: "Site layout plan",
				required: false
			}
		],
		declarations: [...COMMON_DECLARATIONS, {
			key: "custody",
			label: "We release stored material only against an authorised release."
		}]
	},
	export: {
		noun: "Exporter",
		operationsTitle: "Export operations",
		operations: [
			{
				key: "minerals",
				label: "Minerals you export",
				kind: "chips",
				required: true,
				options: MINERALS
			},
			{
				key: "destinations",
				label: "Main destination countries",
				kind: "text",
				required: true,
				placeholder: "China, UAE"
			},
			{
				key: "annualVolume",
				label: "Expected annual volume (tonnes)",
				kind: "number",
				required: true
			},
			{
				key: "exportPermit",
				label: "Mineral export permit number",
				kind: "text",
				required: true
			},
			{
				key: "nepc",
				label: "NEPC registration number",
				kind: "text",
				required: true
			},
			{
				key: "exitPoints",
				label: "Ports or border crossings you use",
				kind: "chips",
				options: [
					"Apapa (Lagos)",
					"Tin Can (Lagos)",
					"Onne (Rivers)",
					"Seme border",
					"Airport cargo"
				]
			},
			{
				key: "customsAgent",
				label: "Licensed customs agent",
				kind: "text"
			}
		],
		sites: {
			title: "Depots and supply sources",
			itemLabel: "depot or source",
			min: 0,
			columns: [
				{
					key: "name",
					label: "Name"
				},
				{
					key: "type",
					label: "Type (depot, mine, processor)"
				},
				{
					key: "state",
					label: "State"
				},
				{
					key: "reference",
					label: "Licence / Beldium ID"
				}
			]
		},
		documents: [
			...CORPORATE_DOCS,
			{
				title: "Mineral export permit",
				required: true
			},
			{
				title: "NEPC export registration certificate",
				required: true
			},
			{
				title: "Royalty payment receipts (last 6 months)",
				required: false
			},
			{
				title: "AML / KYC policy",
				required: false
			}
		],
		declarations: [...COMMON_DECLARATIONS, {
			key: "origin",
			label: "Every consignment we export can be traced to a licensed source."
		}]
	},
	marketplace: {
		noun: "Buyer, offtaker or OEM",
		operationsTitle: "Purchasing profile",
		operations: [
			{
				key: "participantType",
				label: "You are a",
				kind: "select",
				required: true,
				options: [
					"Buyer",
					"Offtaker",
					"OEM"
				]
			},
			{
				key: "minerals",
				label: "Minerals you want to buy",
				kind: "chips",
				required: true,
				options: MINERALS
			},
			{
				key: "annualVolume",
				label: "Expected annual volume (tonnes)",
				kind: "number",
				required: true
			},
			{
				key: "endUse",
				label: "End use",
				kind: "text",
				required: true,
				placeholder: "Battery precursor manufacturing"
			},
			{
				key: "countries",
				label: "Countries you operate in",
				kind: "text",
				required: true
			},
			{
				key: "sanctionsConsent",
				label: "We agree to sanctions and PEP screening",
				kind: "yesno",
				required: true
			}
		],
		sites: {
			title: "Beneficial owners",
			itemLabel: "owner",
			min: 1,
			columns: [
				{
					key: "name",
					label: "Full name"
				},
				{
					key: "nationality",
					label: "Nationality"
				},
				{
					key: "stake",
					label: "Ownership %"
				},
				{
					key: "pep",
					label: "Politically exposed? (yes / no)"
				}
			]
		},
		documents: [
			{
				title: "Certificate of incorporation",
				required: true
			},
			{
				title: "Tax identification certificate",
				required: true
			},
			{
				title: "Proof of registered address",
				required: true
			},
			{
				title: "Beneficial ownership declaration",
				required: true
			},
			{
				title: "AML / KYC policy",
				required: false
			},
			{
				title: "Bank reference letter",
				required: false
			}
		],
		declarations: [...COMMON_DECLARATIONS, {
			key: "responsible",
			label: "We buy only verified material and will not resell it unverified."
		}]
	}
};
var STORAGE_KEY = "beldium.onboarding.participant.v1";
var COMPANY_FIELDS = [
	{
		key: "legalName",
		label: "Registered legal name",
		required: true
	},
	{
		key: "tradingName",
		label: "Trading name"
	},
	{
		key: "rcNumber",
		label: "CAC / RC number",
		required: true,
		placeholder: "RC-1234567"
	},
	{
		key: "tin",
		label: "Tax identification number (TIN)",
		required: true
	},
	{
		key: "incorporated",
		label: "Date of incorporation",
		type: "date"
	},
	{
		key: "address",
		label: "Registered address",
		required: true
	},
	{
		key: "email",
		label: "Company email",
		required: true,
		type: "email"
	},
	{
		key: "phone",
		label: "Company phone",
		required: true
	},
	{
		key: "website",
		label: "Website",
		placeholder: "https://"
	}
];
function load() {
	try {
		const raw = localStorage.getItem(STORAGE_KEY);
		return raw ? JSON.parse(raw) : null;
	} catch {
		return null;
	}
}
/**
* Register one of the sector's own companies: a processor, warehouse
* operator, exporter, or a buyer / offtaker / OEM. The person who registers
* becomes the company's administrator (backend plan BE-O3).
*
* The questions come from src/lib/onboarding/participants.ts. Leaving the
* company step registers the company (POST /onboarding/participants/), each
* later step saves its section, documents upload as they are chosen, and
* Submit asks the server, which is the judge of completeness. The draft is
* also kept in this browser so a reload does not lose typing.
*/
function ParticipantApplicationFlow() {
	const { sector, account, submitApplication } = useOnboarding();
	const navigate = useNavigate();
	const config = sector ? PARTICIPANTS[sector] : void 0;
	const [step, setStep] = (0, import_react.useState)(0);
	const [errors, setErrors] = (0, import_react.useState)({});
	const [draft, setDraft] = (0, import_react.useState)(() => load() ?? {
		company: { state: "Select…" },
		operations: {},
		sites: [],
		representative: {},
		documents: {},
		declarations: {}
	});
	const signedIn = useHasTokens();
	const [busy, setBusy] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (!signedIn || !sector || draft.applicationId) return;
		let cancelled = false;
		listParticipantApplications().then((page) => {
			const found = page.results.find((a) => a.sector === sector);
			if (!found || cancelled) return;
			setDraft((d) => ({
				...fromServer(found, d),
				applicationId: found.id
			}));
		}).catch(() => void 0);
		return () => {
			cancelled = true;
		};
	}, [signedIn, sector]);
	(0, import_react.useEffect)(() => {
		try {
			localStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
		} catch {}
	}, [draft]);
	if (!sector || !config) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AuthShell, {
		title: "This sector registers its companies elsewhere",
		width: "sm",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted-foreground",
			children: "Go back and choose how you take part in this sector."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			className: "mt-5",
			onClick: () => navigate({ to: "/onboarding/role" }),
			children: "Back to the options"
		})]
	});
	const steps = [
		"Company",
		config.operationsTitle,
		config.sites.title,
		"Authorised representative",
		"Documents",
		"Declaration",
		"Review"
	];
	const rep = {
		fullName: draft.representative["fullName"] ?? account.fullName,
		jobTitle: draft.representative["jobTitle"] ?? account.jobTitle,
		email: draft.representative["email"] ?? account.email,
		phone: draft.representative["phone"] ?? account.phone
	};
	const set = (key, value) => setDraft((d) => ({
		...d,
		[key]: value
	}));
	const answer = (f) => draft.operations[f.key];
	const setAnswer = (key, value) => set("operations", {
		...draft.operations,
		[key]: value
	});
	const validate = (i) => {
		const e = {};
		if (i === 0) {
			for (const f of COMPANY_FIELDS) if (f.required && !(draft.company[f.key] ?? "").trim()) e[f.key] = "Required.";
			if (!draft.company["state"] || draft.company["state"] === "Select…") e["state"] = "Choose a state.";
		}
		if (i === 1) for (const f of config.operations) {
			if (!f.required) continue;
			const v = answer(f);
			if (f.kind === "chips" ? !(Array.isArray(v) && v.length) : f.kind === "yesno" ? typeof v !== "boolean" : !String(v ?? "").trim()) e[f.key] = f.kind === "chips" ? "Choose at least one." : "Required.";
			if (f.kind === "number" && v && Number.isNaN(Number(v))) e[f.key] = "Enter a number.";
		}
		if (i === 2 && draft.sites.filter((s) => (s["name"] ?? "").trim()).length < config.sites.min) e["sites"] = `Add at least ${config.sites.min} ${config.sites.itemLabel}.`;
		if (i === 3) {
			if (!rep.fullName.trim()) e["fullName"] = "Required.";
			if (!rep.email.trim()) e["email"] = "Required.";
			if (!draft.representative["authorised"]) e["authorised"] = "Confirm you may act for the company.";
		}
		if (i === 4) {
			const missing = config.documents.filter((d) => d.required && !draft.documents[d.title]);
			if (missing.length) e["documents"] = `Attach: ${missing.map((d) => d.title).join(", ")}.`;
		}
		if (i === 5) {
			if (config.declarations.some((d) => !draft.declarations[d.key])) e["declarations"] = "Tick every declaration.";
			if ((draft.representative["signature"] ?? "").trim().toLowerCase() !== rep.fullName.trim().toLowerCase()) e["signature"] = "Type your full name exactly as above to sign.";
		}
		return e;
	};
	const representative = () => ({
		...draft.representative,
		fullName: rep.fullName,
		jobTitle: rep.jobTitle,
		email: rep.email,
		phone: rep.phone
	});
	/** Make sure the company exists on the server; returns its application id. */
	const ensureApplication = async () => {
		if (draft.applicationId) return draft.applicationId;
		const typed = String(draft.operations["participantType"] ?? "").toLowerCase();
		const subtype = typed === "offtaker" || typed === "oem" ? typed : "buyer";
		const created = await registerParticipant({
			sector,
			name: (draft.company["legalName"] ?? "").trim(),
			registration_number: (draft.company["rcNumber"] ?? "").trim(),
			...sector === "marketplace" ? { participant_subtype: subtype } : {}
		});
		setDraft((d) => ({
			...d,
			applicationId: created.id
		}));
		return created.id;
	};
	/** Save what the step just finished collected. */
	const persist = async (i) => {
		const id = await ensureApplication();
		if (i === 0) await saveParticipantSection(id, "company", draft.company);
		if (i === 1) await saveParticipantSection(id, "operations", draft.operations);
		if (i === 2) await saveParticipantSection(id, "sites", draft.sites);
		if (i === 3) await saveParticipantSection(id, "representative", representative());
		if (i === 5) {
			await saveParticipantSection(id, "representative", representative());
			await saveParticipantSection(id, "declarations", draft.declarations);
		}
	};
	const goNext = async () => {
		const e = validate(step);
		setErrors(e);
		if (Object.keys(e).length) return;
		setBusy(true);
		try {
			await persist(step);
		} catch (error) {
			toast.error(serverMessage(error, "Your answers could not be saved."));
			return;
		} finally {
			setBusy(false);
		}
		setStep((s) => s + 1);
		window.scrollTo({ top: 0 });
	};
	const upload = async (title, file) => {
		if (!file) return;
		setBusy(true);
		try {
			const id = await ensureApplication();
			await uploadParticipantDocument(id, title, file);
			set("documents", {
				...draft.documents,
				[title]: file.name
			});
		} catch (error) {
			toast.error(serverMessage(error, `${title} could not be uploaded.`));
		} finally {
			setBusy(false);
		}
	};
	const submit = async () => {
		for (let i = 0; i < 6; i++) {
			const e = validate(i);
			if (Object.keys(e).length) {
				setErrors(e);
				setStep(i);
				return;
			}
		}
		setBusy(true);
		try {
			await persist(5);
			await submitParticipantApplication(await ensureApplication());
		} catch (error) {
			toast.error(serverMessage(error, "The application could not be submitted."));
			return;
		} finally {
			setBusy(false);
		}
		submitApplication();
		navigate({ to: "/onboarding/submitted" });
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AuthShell, {
		eyebrow: `${config.noun} application · Step ${step + 1} of ${steps.length}`,
		title: steps[step] ?? "",
		description: `Register your company in ${VERTICAL_BY_SLUG[sector].name}. You become its administrator: you can invite colleagues and submit the application.`,
		width: "lg",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProgressHeader, {
				step: step + 1,
				total: steps.length,
				onBack: () => step === 0 ? navigate({ to: "/onboarding/verify" }) : setStep(step - 1)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StepBar, {
				steps,
				current: step
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-7 space-y-5",
				children: [
					step === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-4 sm:grid-cols-2",
						children: [COMPANY_FIELDS.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
							label: f.required ? `${f.label} *` : f.label,
							type: f.type ?? "text",
							value: draft.company[f.key] ?? "",
							onChange: (v) => set("company", {
								...draft.company,
								[f.key]: v
							}),
							...f.placeholder ? { placeholder: f.placeholder } : {}
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldNote, { error: errors[f.key] })] }, f.key)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectField, {
							label: "State *",
							value: draft.company["state"] ?? "Select…",
							onChange: (v) => set("company", {
								...draft.company,
								state: v
							}),
							options: ["Select…", ...allNigerianStates]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldNote, { error: errors["state"] })] })]
					}),
					step === 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid gap-4 sm:grid-cols-2",
						children: config.operations.map((f) => {
							const label = f.required ? `${f.label} *` : f.label;
							const v = answer(f);
							const wide = f.kind === "chips" || f.kind === "area" || f.kind === "yesno";
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: wide ? "sm:col-span-2" : "",
								children: [f.kind === "chips" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChipToggleGroup, {
									label,
									options: f.options,
									selected: Array.isArray(v) ? v : [],
									onToggle: (o) => {
										const list = Array.isArray(v) ? v : [];
										setAnswer(f.key, list.includes(o) ? list.filter((x) => x !== o) : [...list, o]);
									}
								}) : f.kind === "select" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectField, {
									label,
									value: typeof v === "string" && v ? v : "Select…",
									onChange: (x) => setAnswer(f.key, x === "Select…" ? "" : x),
									options: ["Select…", ...f.options]
								}) : f.kind === "yesno" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(YesNoField, {
									label,
									value: typeof v === "boolean" ? v : null,
									onChange: (x) => setAnswer(f.key, x)
								}) : f.kind === "area" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AreaField, {
									label,
									value: typeof v === "string" ? v : "",
									onChange: (x) => setAnswer(f.key, x)
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									label,
									type: f.kind === "number" ? "number" : f.kind === "date" ? "date" : "text",
									value: typeof v === "string" ? v : "",
									onChange: (x) => setAnswer(f.key, x),
									..."placeholder" in f && f.placeholder ? { placeholder: f.placeholder } : {}
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldNote, { error: errors[f.key] })]
							}, f.key);
						})
					}),
					step === 2 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-3",
						children: [
							draft.sites.map((row, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-3 rounded-[14px] border border-border p-4 sm:grid-cols-2 lg:grid-cols-3",
								children: [config.sites.columns.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									label: c.label,
									value: row[c.key] ?? "",
									onChange: (v) => set("sites", draft.sites.map((r, j) => j === i ? {
										...r,
										[c.key]: v
									} : r)),
									...c.placeholder ? { placeholder: c.placeholder } : {}
								}, c.key)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex items-end",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										variant: "ghost",
										size: "sm",
										onClick: () => set("sites", draft.sites.filter((_, j) => j !== i)),
										"aria-label": `Remove ${config.sites.itemLabel} ${i + 1}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" }), " Remove"]
									})
								})]
							}, i)),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "outline",
								onClick: () => set("sites", [...draft.sites, {}]),
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }),
									" Add ",
									config.sites.itemLabel
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldNote, { error: errors["sites"] })
						]
					}),
					step === 3 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-4 sm:grid-cols-2",
						children: [[
							["fullName", "Full name *"],
							["jobTitle", "Job title"],
							["email", "Email *"],
							["phone", "Phone"]
						].map(([key, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
							label,
							value: rep[key],
							onChange: (v) => set("representative", {
								...draft.representative,
								[key]: v
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldNote, { error: errors[key] })] }, key)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "sm:col-span-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "flex items-start gap-3 text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
									checked: draft.representative["authorised"] === "yes",
									onCheckedChange: (v) => set("representative", {
										...draft.representative,
										authorised: v === true ? "yes" : ""
									}),
									className: "mt-0.5"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "I am authorised to register this company and to act for it on Beldium. I will be its administrator." })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldNote, { error: errors["authorised"] })]
						})]
					}),
					step === 4 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-3",
						children: [config.documents.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col gap-2 rounded-[14px] border border-border px-4 py-3 sm:flex-row sm:items-center sm:justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm font-medium",
								children: [d.title, d.required && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-destructive",
									children: " *"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground",
								children: draft.documents[d.title] ? `Selected: ${draft.documents[d.title]}` : d.required ? "Required" : "Optional"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								type: "file",
								accept: ".pdf,image/*,.doc,.docx",
								className: "sm:w-64",
								"aria-label": `Upload ${d.title}`,
								disabled: busy,
								onChange: (e) => void upload(d.title, e.target.files?.[0])
							})]
						}, d.title)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldNote, { error: errors["documents"] })]
					}),
					step === 5 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-3",
						children: [
							config.declarations.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "flex items-start gap-3 rounded-[14px] border border-border px-4 py-3 text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
									checked: Boolean(draft.declarations[d.key]),
									onCheckedChange: (v) => set("declarations", {
										...draft.declarations,
										[d.key]: v === true
									}),
									className: "mt-0.5"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: d.label })]
							}, d.key)),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldNote, { error: errors["declarations"] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								label: `Sign by typing your full name (${rep.fullName || "as above"})`,
								value: draft.representative["signature"] ?? "",
								onChange: (v) => set("representative", {
									...draft.representative,
									signature: v
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldNote, { error: errors["signature"] })
						]
					}),
					step === 6 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
								title: "Company",
								action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "sm",
									variant: "ghost",
									onClick: () => setStep(0),
									children: "Edit"
								}),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1",
									children: [COMPANY_FIELDS.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
										label: f.label,
										value: draft.company[f.key] ?? ""
									}, f.key)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
										label: "State",
										value: draft.company["state"] === "Select…" ? "" : draft.company["state"] ?? ""
									})]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
								title: config.operationsTitle,
								action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "sm",
									variant: "ghost",
									onClick: () => setStep(1),
									children: "Edit"
								}),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "space-y-1",
									children: config.operations.map((f) => {
										const v = answer(f);
										return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
											label: f.label,
											value: Array.isArray(v) ? v.join(", ") : typeof v === "boolean" ? v ? "Yes" : "No" : v ?? ""
										}, f.key);
									})
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
								title: config.sites.title,
								action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "sm",
									variant: "ghost",
									onClick: () => setStep(2),
									children: "Edit"
								}),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm",
									children: draft.sites.filter((s) => (s["name"] ?? "").trim()).map((s) => s["name"]).join(", ") || "None added"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
								title: "Authorised representative",
								action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "sm",
									variant: "ghost",
									onClick: () => setStep(3),
									children: "Edit"
								}),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
											label: "Name",
											value: rep.fullName
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
											label: "Job title",
											value: rep.jobTitle
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
											label: "Email",
											value: rep.email
										})
									]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
								title: "Documents",
								action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "sm",
									variant: "ghost",
									onClick: () => setStep(4),
									children: "Edit"
								}),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-sm",
									children: [
										Object.values(draft.documents).filter(Boolean).length,
										" of ",
										config.documents.length,
										" ",
										"attached"
									]
								})
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap gap-3 pt-2",
						children: [step < steps.length - 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "lg",
							onClick: () => void goNext(),
							disabled: busy,
							children: "Save and continue"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "lg",
							onClick: () => void submit(),
							disabled: busy,
							children: "Submit application"
						}), step > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "lg",
							variant: "ghost",
							onClick: () => setStep(step - 1),
							children: "Back"
						})]
					})
				]
			})
		]
	});
}
/** Fill the local draft from the server's copy where the browser has nothing. */
function fromServer(app, local) {
	const text = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, v == null ? "" : String(v)]));
	const documents = Object.fromEntries(app.documents.map((d) => [d.title, d.file_name]));
	return {
		...local,
		company: Object.keys(local.company).length > 1 ? local.company : text(app.company),
		operations: Object.keys(local.operations).length ? local.operations : app.operations,
		sites: local.sites.length ? local.sites : app.sites,
		representative: Object.keys(local.representative).length ? local.representative : text(app.representative),
		documents: {
			...documents,
			...local.documents
		},
		declarations: Object.keys(local.declarations).length ? local.declarations : app.declarations
	};
}
/** The server's reason, with the "missing" list when submit is refused. */
function serverMessage(error, fallback) {
	if (!(error instanceof ApiError)) return fallback;
	const missing = error.details?.["missing"];
	if (Array.isArray(missing) && missing.length) return `Still needed: ${missing.map((m) => String(m).replace(/^[a-z]+\./, "")).join(", ")}.`;
	return error.message || fallback;
}
/** Free mail providers: an agency request from one needs its letter attached. */
var FREE_MAIL = /@(gmail|yahoo|hotmail|outlook|live|icloud|aol|proton(mail)?|ymail)\./i;
/**
* Regulatory access request (backend plan BE-O5). A regulator asks for
* read-only access to one or more sectors; a Beldium operator checks the
* official email or the agency letter, approves it and picks which sectors it
* covers (D9). Nothing is visible until then.
*
* The request is sent to POST /onboarding/regulator-requests/. The answers are
* also kept with the onboarding draft for the submitted screen.
*/
function RegulatorAccessRequest() {
	const { regulator, updateRegulator, account, sector, submitApplication } = useOnboarding();
	const navigate = useNavigate();
	const [errors, setErrors] = (0, import_react.useState)({});
	const [confirmed, setConfirmed] = (0, import_react.useState)(false);
	const [letter, setLetter] = (0, import_react.useState)(regulator.authorityLetter ?? "");
	const [letterFile, setLetterFile] = (0, import_react.useState)(null);
	const [sending, setSending] = (0, import_react.useState)(false);
	const sectorsRequested = regulator.sectorsRequested ?? (sector ? [VERTICAL_BY_SLUG[sector].name] : []);
	const officialEmail = regulator.officialEmail || account.email;
	const freeMail = FREE_MAIL.test(officialEmail);
	const submit = async () => {
		const next = {};
		if (!regulator.legalName.trim()) next["legalName"] = "Enter the agency's name.";
		if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(officialEmail)) next["officialEmail"] = "Enter a valid official email.";
		if (!regulator.headOffice.trim()) next["headOffice"] = "Enter the office you work from.";
		if (!regulator.state || regulator.state === "Select…") next["state"] = "Choose the state.";
		if (!sectorsRequested.length) next["sectors"] = "Choose at least one sector.";
		if (freeMail && !letterFile) next["letter"] = "Attach a letter from your agency, since this is not an official email address.";
		if (!confirmed) next["confirmed"] = "Confirm that you are authorised to ask on the agency's behalf.";
		setErrors(next);
		if (Object.keys(next).length) return;
		const slugs = COMPLIANCE_VERTICALS.filter((v) => sectorsRequested.includes(v.name)).map((v) => v.slug);
		setSending(true);
		try {
			await createRegulatorRequest({
				agency_name: regulator.legalName.trim(),
				institution_type: regulator.institutionType,
				official_email: officialEmail,
				office: regulator.headOffice.trim(),
				state: regulator.state,
				requester_title: regulator.requesterTitle ?? account.jobTitle,
				requested_sectors: slugs,
				mandate: regulator.mandate,
				authority_letter: letterFile
			});
		} catch (error) {
			setSending(false);
			if (error instanceof ApiError && error.status === 409) toast.info("Your agency's request is already waiting for Beldium.");
			else {
				toast.error(error instanceof Error ? error.message : "The request could not be sent.");
				return;
			}
		}
		updateRegulator({
			officialEmail,
			sectorsRequested,
			authorityLetter: letter,
			requesterTitle: regulator.requesterTitle ?? account.jobTitle
		});
		submitApplication();
		navigate({ to: "/onboarding/submitted" });
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AuthShell, {
		eyebrow: "Regulatory access",
		title: "Request read-only access",
		description: "For government regulators and oversight agencies. You will be able to view the sectors Beldium approves for your agency. You cannot change any record.",
		width: "md",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProgressHeader, {
			step: 5,
			total: 6,
			onBack: () => navigate({ to: "/onboarding/verify" })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-4 sm:grid-cols-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "sm:col-span-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								name: "legalName",
								label: "Agency name *",
								value: regulator.legalName,
								onChange: (v) => updateRegulator({ legalName: v }),
								placeholder: "Mines Inspectorate Department"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldNote, { error: errors["legalName"] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectField, {
							name: "institutionType",
							label: "Type of agency",
							value: regulator.institutionType,
							onChange: (v) => updateRegulator({ institutionType: v }),
							options: regulatorInstitutionTypes
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								name: "officialEmail",
								label: "Official email *",
								type: "email",
								value: officialEmail,
								onChange: (v) => updateRegulator({ officialEmail: v })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldNote, { error: errors["officialEmail"] }),
							freeMail && !errors["officialEmail"] && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1.5 text-xs text-muted-foreground",
								children: "This looks like a personal address. Attach a letter from your agency below."
							})
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
							name: "headOffice",
							label: "Office or department *",
							value: regulator.headOffice,
							onChange: (v) => updateRegulator({ headOffice: v }),
							placeholder: "Zonal office, Jos"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldNote, { error: errors["headOffice"] })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectField, {
							name: "state",
							label: "State *",
							value: regulator.state || "Select…",
							onChange: (v) => updateRegulator({ state: v }),
							options: [
								"Select…",
								"Federal (all states)",
								...allNigerianStates
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldNote, { error: errors["state"] })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "sm:col-span-2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								name: "requesterTitle",
								label: "Your job title",
								value: regulator.requesterTitle ?? account.jobTitle,
								onChange: (v) => updateRegulator({ requesterTitle: v }),
								placeholder: "Assistant Director, Mines Inspectorate"
							})
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChipToggleGroup, {
						label: "Sectors you need to see *",
						options: COMPLIANCE_VERTICALS.map((v) => v.name),
						selected: sectorsRequested,
						onToggle: (v) => updateRegulator({ sectorsRequested: sectorsRequested.includes(v) ? sectorsRequested.filter((s) => s !== v) : [...sectorsRequested, v] })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldNote, { error: errors["sectors"] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1.5 text-xs text-muted-foreground",
						children: "Beldium may approve fewer sectors than you ask for."
					})
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
							htmlFor: "authority-letter",
							children: ["Letter of authority from your agency", freeMail ? " *" : " (optional)"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "authority-letter",
							type: "file",
							accept: ".pdf,image/*",
							onChange: (e) => {
								const file = e.target.files?.[0] ?? null;
								setLetterFile(file);
								setLetter(file?.name ?? "");
							}
						}),
						letter && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-muted-foreground",
							children: ["Selected: ", letter]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldNote, { error: errors["letter"] })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AreaField, {
					name: "mandate",
					label: "Why your agency needs access",
					rows: 3,
					value: regulator.mandate,
					onChange: (v) => updateRegulator({ mandate: v })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "flex items-start gap-3 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
						checked: confirmed,
						onCheckedChange: (v) => setConfirmed(v === true),
						className: "mt-0.5"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "I am authorised to request this access on behalf of the agency, and I understand the access is read-only." })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldNote, { error: errors["confirmed"] })] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap gap-3 pt-2",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "lg",
						onClick: () => void submit(),
						disabled: sending,
						children: sending ? "Sending…" : "Send request"
					})
				})
			]
		})]
	});
}
var MAX_DOCUMENT_BYTES = 10485760;
var ALLOWED_EXTENSIONS = /* @__PURE__ */ new Set([
	"pdf",
	"doc",
	"docx",
	"jpg",
	"jpeg",
	"png"
]);
function useDocumentUploads(applicationId, options = {}) {
	const queryClient = useQueryClient();
	const [uploads, setUploads] = (0, import_react.useState)({});
	const queue = (0, import_react.useRef)([]);
	const running = (0, import_react.useRef)(false);
	const mounted = (0, import_react.useRef)(true);
	const onUploaded = (0, import_react.useRef)(options.onUploaded);
	onUploaded.current = options.onUploaded;
	(0, import_react.useEffect)(() => {
		mounted.current = true;
		return () => {
			mounted.current = false;
		};
	}, []);
	const patch = (0, import_react.useCallback)((documentType, change) => {
		if (!mounted.current) return;
		setUploads((current) => {
			const existing = current[documentType];
			return existing ? {
				...current,
				[documentType]: {
					...existing,
					...change
				}
			} : current;
		});
	}, []);
	const runQueue = (0, import_react.useCallback)(async () => {
		if (running.current || !applicationId) return;
		running.current = true;
		try {
			let job;
			while (job = queue.current.shift()) {
				const { documentType, title, file } = job;
				try {
					await uploadDocument(applicationId, {
						document_type: documentType,
						file,
						title
					}, { onProgress: (phase, fraction) => patch(documentType, {
						phase,
						progress: fraction
					}) });
					invalidateApplication(queryClient, applicationId);
					await queryClient.invalidateQueries({ queryKey: queryKeys.documentRequirements(applicationId) });
					if (mounted.current) setUploads((current) => {
						const next = { ...current };
						delete next[documentType];
						return next;
					});
					toast.success(`${title} uploaded.`);
					onUploaded.current?.(documentType);
				} catch (error) {
					patch(documentType, {
						phase: "failed",
						error: uploadErrorMessage(error)
					});
				}
			}
		} finally {
			running.current = false;
		}
	}, [
		applicationId,
		patch,
		queryClient
	]);
	const start = (0, import_react.useCallback)((documentType, title, file) => {
		if (!applicationId) {
			toast.error("Save the organisation details first.");
			return;
		}
		const tooBig = file.size > MAX_DOCUMENT_BYTES;
		const extension = file.name.includes(".") ? (file.name.split(".").pop() ?? "").toLowerCase() : "";
		const wrongType = !ALLOWED_EXTENSIONS.has(extension);
		if (tooBig || wrongType || file.size === 0) {
			setUploads((current) => ({
				...current,
				[documentType]: {
					title,
					file,
					phase: "failed",
					progress: 0,
					error: tooBig ? "It is larger than 10 MB. Compress it or choose a smaller file." : file.size === 0 ? "The file is empty." : "Only PDF, Word, JPEG and PNG files are supported."
				}
			}));
			return;
		}
		queue.current = queue.current.filter((j) => j.documentType !== documentType);
		queue.current.push({
			documentType,
			title,
			file
		});
		setUploads((current) => ({
			...current,
			[documentType]: {
				title,
				file,
				phase: "queued",
				progress: 0
			}
		}));
		runQueue();
	}, [applicationId, runQueue]);
	const retry = (0, import_react.useCallback)((documentType) => {
		const failed = uploads[documentType];
		if (failed) start(documentType, failed.title, failed.file);
	}, [start, uploads]);
	const dismiss = (0, import_react.useCallback)((documentType) => {
		setUploads((current) => {
			const next = { ...current };
			delete next[documentType];
			return next;
		});
	}, []);
	const isBusy = (documentType) => {
		const phase = uploads[documentType]?.phase;
		return phase !== void 0 && phase !== "failed";
	};
	return {
		uploads,
		start,
		retry,
		dismiss,
		isBusy
	};
}
var PHASE_LABEL = {
	queued: "Waiting to upload",
	starting: "Preparing upload",
	sending: "Uploading",
	checking: "Checking the file"
};
/** The line under a checklist row while its file uploads, or after it failed. */
function DocumentUploadStatus({ upload, onRetry, onDismiss }) {
	if (!upload) return null;
	if (upload.phase === "failed") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-2 flex flex-wrap items-start gap-2 rounded-[10px] border border-destructive/40 bg-destructive/5 px-3 py-2 text-xs",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "mt-0.5 size-3.5 shrink-0 text-destructive" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "min-w-0 flex-1 text-destructive",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "font-medium",
						children: [upload.file.name, " was not uploaded."]
					}),
					" ",
					upload.error
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex gap-1.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: onRetry,
					className: "inline-flex items-center gap-1 rounded-md border border-border bg-background px-2 py-1 font-medium hover:bg-muted",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "size-3" }), " Retry"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onDismiss,
					className: "rounded-md px-2 py-1 text-muted-foreground hover:bg-muted",
					children: "Dismiss"
				})]
			})
		]
	});
	const percent = Math.round(upload.progress * 100);
	const sending = upload.phase === "sending";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-2 space-y-1",
		role: "status",
		"aria-live": "polite",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-1.5 text-xs text-muted-foreground",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-3 animate-spin" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "truncate",
				children: [
					PHASE_LABEL[upload.phase],
					sending ? ` ${percent}%` : "",
					" · ",
					upload.file.name
				]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "h-1.5 overflow-hidden rounded-full bg-muted",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "h-full rounded-full bg-brand transition-[width] duration-300",
				style: { width: `${upload.phase === "checking" ? 100 : sending ? percent : 4}%` }
			})
		})]
	});
}
var steps$2 = [
	"Organisation",
	"Representative",
	"Compliance Services",
	"Professional Capability",
	"Inspection Capability",
	"Documents",
	"Personnel",
	"Conflict Declaration",
	"Declarations",
	"Review"
];
var ORG_TYPE_ENTRIES = Object.entries(ORGANISATION_TYPE_LABELS).filter(([type]) => type !== "logistics_company" && type !== "mining_company");
var ORG_TYPE_LABELS = ORG_TYPE_ENTRIES.map(([, label]) => label);
var EVIDENCE_STANDARDS = [
	"GPS coordinates",
	"Photographic evidence",
	"Video evidence",
	"Digital inspection reports",
	"Physical sampling"
];
/** The six confirmations the declaration section requires, all of which must be true. */
var DECLARATION_ITEMS = [
	{
		key: "accuracy_confirmed",
		label: "Accuracy Declaration",
		detail: "All information supplied in this application is accurate and complete."
	},
	{
		key: "documents_genuine",
		label: "Document Authenticity",
		detail: "Every document attached is genuine and unaltered."
	},
	{
		key: "compliance_agreed",
		label: "Compliance Undertaking",
		detail: "Compliance work will be carried out independently and to Beldium's standard."
	},
	{
		key: "disclose_changes",
		label: "Disclosure Undertaking",
		detail: "Any material change will be disclosed to Beldium without delay."
	},
	{
		key: "authorised",
		label: "Authorised Representative",
		detail: "I am authorised to submit this application on behalf of the organisation."
	},
	{
		key: "confirmed",
		label: "Final Confirmation",
		detail: "I confirm this application is complete and ready for review."
	}
];
function numeric(value) {
	const parsed = Number.parseInt(value, 10);
	return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
}
/**
* Turns a DRF 400 into something a person can act on.
*
* The per-field messages are returned so the caller can put them on the
* offending inputs; the toast carries only what has nowhere else to go: a
* non-field error, or a failure with no field detail at all. Repeating every
* field message in a toast as well would say the same thing twice.
*/
function reportError(error, fallback) {
	if (!(error instanceof ApiError)) {
		toast.error(fallback);
		return {};
	}
	const fields = error.fieldErrors();
	const loose = Object.entries(fields).filter(([field]) => field.endsWith("non_field_errors")).map(([, message]) => message);
	const anchored = Object.keys(fields).some((field) => !field.endsWith("non_field_errors"));
	if (loose.length) toast.error(loose.join(" · "));
	else if (!anchored) toast.error(error.message || fallback);
	else toast.error("Some entries need attention: see the highlighted fields.");
	return fields;
}
var EDITABLE_STATUSES = [
	"draft",
	"action_required",
	"rejected"
];
var DOCUMENTS_STEP = 5;
function OrgApplicationFlow({ startAtDocuments = false }) {
	const { sector } = useOnboarding();
	const queryClient = useQueryClient();
	const sectorName = sector ? VERTICAL_BY_SLUG[sector].name : "your sector";
	const copy = orgApplicationCopyFor(sector);
	const navigate = useNavigate();
	const [step, setStep] = (0, import_react.useState)(startAtDocuments ? DOCUMENTS_STEP : 0);
	/** Per-field validation messages from the last rejected save, by API field name. */
	const [fieldErrors, setFieldErrors] = (0, import_react.useState)({});
	const { organisation, application, applicationId, loading } = useApplicationContext();
	const createOrganisation = useCreateOrganisation();
	const createApplication = useCreateComplianceApplication();
	const saveOrganisation = useSaveSection(applicationId, "organisation");
	const saveRepresentative = useSaveSection(applicationId, "representative");
	const saveServices = useSaveSection(applicationId, "services");
	const saveProfessional = useSaveSection(applicationId, "professional-capability");
	const saveInspection = useSaveSection(applicationId, "inspection-capability");
	const saveConflict = useSaveSection(applicationId, "conflict-declaration");
	const saveDeclaration = useSaveSection(applicationId, "declaration");
	const submit = useSubmitApplication(applicationId);
	const requirements = useDocumentRequirements(applicationId);
	const documentUploads = useDocumentUploads(applicationId, { onUploaded: () => void queryClient.invalidateQueries({ queryKey: ["account-setup"] }) });
	const createPersonnel = useCreatePersonnel(applicationId);
	const [org, setOrg] = (0, import_react.useState)({
		name: "",
		organisation_type: ORGANISATION_TYPE_LABELS.compliance_partner,
		registration_number: "",
		tax_identifier: "",
		year_established: "",
		website: "",
		registered_address: "",
		operating_address: "",
		country: "Nigeria",
		state: nigerianStates[0] ?? "",
		lga: ""
	});
	const [rep, setRep] = (0, import_react.useState)({
		full_name: "",
		position: "",
		official_email: "",
		official_phone: "",
		authorised: false
	});
	const [services, setServices] = (0, import_react.useState)({
		selected_services: [],
		coverage: "Nationwide",
		states_covered: []
	});
	const [professional, setProfessional] = (0, import_react.useState)({
		years_mining_experience: "",
		compliance_professionals: "",
		mining_engineers: "",
		geologists: "",
		environmental_specialists: "",
		hse_specialists: "",
		legal_regulatory_specialists: "",
		field_inspectors: "",
		other_technical_personnel: ""
	});
	const [inspection, setInspection] = (0, import_react.useState)({
		conducts_physical_inspections: false,
		active_inspectors: "",
		maximum_inspections_per_month: "",
		average_turnaround_time: "",
		typical_mobilisation_time: "",
		evidence: []
	});
	const [conflict, setConflict] = (0, import_react.useState)({
		owns_assets: false,
		serves_mining_companies: false,
		trades_minerals: false,
		relationships: "",
		agreed: false
	});
	const [declarations, setDeclarations] = (0, import_react.useState)({
		accuracy_confirmed: false,
		documents_genuine: false,
		compliance_agreed: false,
		disclose_changes: false,
		authorised: false,
		confirmed: false
	});
	const [signatory, setSignatory] = (0, import_react.useState)({
		signatory_name: "",
		signatory_position: ""
	});
	const [person, setPerson] = (0, import_react.useState)({
		full_name: "",
		discipline: "",
		qualification: "",
		registration_number: "",
		years_experience: ""
	});
	const [cvFile, setCvFile] = (0, import_react.useState)(null);
	const [certificateFile, setCertificateFile] = (0, import_react.useState)(null);
	const [seeded, setSeeded] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (seeded || !application) return;
		const profile = application.organisation_profile ?? {};
		if (profile.name) {
			const label = profile.organisation_type ? ORGANISATION_TYPE_LABELS[profile.organisation_type] : void 0;
			setOrg((s) => ({
				...s,
				name: profile.name ?? s.name,
				organisation_type: label ?? s.organisation_type,
				registration_number: profile.registration_number ?? s.registration_number,
				tax_identifier: profile.tax_identifier ?? s.tax_identifier,
				year_established: profile.year_established ? String(profile.year_established) : s.year_established,
				website: profile.website ?? s.website,
				registered_address: profile.registered_address ?? s.registered_address,
				operating_address: profile.operating_address ?? s.operating_address,
				country: profile.country ?? s.country,
				state: profile.state ?? s.state,
				lga: profile.lga ?? s.lga
			}));
		} else if (organisation) setOrg((s) => ({
			...s,
			name: organisation.name || s.name,
			organisation_type: ORGANISATION_TYPE_LABELS[organisation.organisation_type] ?? s.organisation_type,
			registration_number: organisation.registration_number || s.registration_number,
			tax_identifier: organisation.tax_identifier || s.tax_identifier,
			website: organisation.website || s.website,
			registered_address: organisation.address || s.registered_address,
			country: organisation.country || s.country,
			state: organisation.state || s.state
		}));
		const representative = application.representative ?? {};
		if (representative.full_name) setRep((s) => ({
			full_name: representative.full_name ?? s.full_name,
			position: representative.position ?? s.position,
			official_email: representative.official_email ?? s.official_email,
			official_phone: representative.official_phone ?? s.official_phone,
			authorised: Boolean(representative.authorised)
		}));
		const saved = application.services ?? {};
		if (saved.selected_services) setServices({
			selected_services: saved.selected_services ?? [],
			coverage: saved.geographic_coverage === "selected_states" ? "Selected States" : "Nationwide",
			states_covered: saved.states_covered ?? []
		});
		const capability = application.professional_capability ?? {};
		if (capability.years_mining_experience !== void 0) setProfessional({
			years_mining_experience: String(capability.years_mining_experience ?? ""),
			compliance_professionals: String(capability.compliance_professionals ?? ""),
			mining_engineers: String(capability.mining_engineers ?? ""),
			geologists: String(capability.geologists ?? ""),
			environmental_specialists: String(capability.environmental_specialists ?? ""),
			hse_specialists: String(capability.hse_specialists ?? ""),
			legal_regulatory_specialists: String(capability.legal_regulatory_specialists ?? ""),
			field_inspectors: String(capability.field_inspectors ?? ""),
			other_technical_personnel: String(capability.other_technical_personnel ?? "")
		});
		const inspect = application.inspection_capability ?? {};
		if (inspect.conducts_physical_inspections !== void 0) setInspection({
			conducts_physical_inspections: Boolean(inspect.conducts_physical_inspections),
			active_inspectors: String(inspect.active_inspectors ?? ""),
			maximum_inspections_per_month: String(inspect.maximum_inspections_per_month ?? ""),
			average_turnaround_time: inspect.average_turnaround_time ?? "",
			typical_mobilisation_time: inspect.typical_mobilisation_time ?? "",
			evidence: inspect.inspection_evidence_standards ?? []
		});
		const declared = application.conflict_declaration ?? {};
		if (declared.agreed !== void 0) setConflict({
			owns_assets: Boolean(declared.owns_assets),
			serves_mining_companies: Boolean(declared.serves_mining_companies),
			trades_minerals: Boolean(declared.trades_minerals),
			relationships: declared.relationships ?? "",
			agreed: Boolean(declared.agreed)
		});
		const declaration = application.declaration ?? {};
		if (declaration.confirmed !== void 0) {
			setDeclarations({
				accuracy_confirmed: Boolean(declaration.accuracy_confirmed),
				documents_genuine: Boolean(declaration.documents_genuine),
				compliance_agreed: Boolean(declaration.compliance_agreed),
				disclose_changes: Boolean(declaration.disclose_changes),
				authorised: Boolean(declaration.authorised),
				confirmed: Boolean(declaration.confirmed)
			});
			setSignatory({
				signatory_name: declaration.signatory_name ?? "",
				signatory_position: declaration.signatory_position ?? ""
			});
		}
		setSeeded(true);
	}, [
		application,
		organisation,
		seeded
	]);
	const toggle = (list, value) => list.includes(value) ? list.filter((v) => v !== value) : [...list, value];
	const typeValueFor = (label) => ORG_TYPE_ENTRIES.find(([, l]) => l === label)?.[0] ?? "compliance_partner";
	const organisationPayload = () => ({
		name: org.name.trim(),
		organisation_type: typeValueFor(org.organisation_type),
		registration_number: org.registration_number.trim(),
		tax_identifier: org.tax_identifier.trim(),
		year_established: numeric(org.year_established),
		website: org.website.trim(),
		registered_address: org.registered_address.trim(),
		operating_address: org.operating_address.trim(),
		country: org.country.trim() || "Nigeria",
		state: org.state.trim(),
		lga: org.lga.trim()
	});
	/**
	* The organisation step doubles as the bootstrap: the API needs an
	* Organisation and a ComplianceApplication to exist before any section can be
	* written, and this is the first step holding the name and type to make one.
	*/
	const ensureApplication = async () => {
		if (application) return application;
		let organisationId = organisation?.id;
		if (!organisationId) organisationId = (await createOrganisation.mutateAsync({
			name: org.name.trim(),
			organisation_type: typeValueFor(org.organisation_type),
			registration_number: org.registration_number.trim(),
			tax_identifier: org.tax_identifier.trim(),
			website: org.website.trim(),
			address: org.registered_address.trim(),
			country: org.country.trim() || "Nigeria",
			state: org.state.trim()
		})).id;
		return createApplication.mutateAsync({
			organisation: organisationId,
			sector
		});
	};
	const saving = saveOrganisation.isPending || saveRepresentative.isPending || saveServices.isPending || saveProfessional.isPending || saveInspection.isPending || saveConflict.isPending || saveDeclaration.isPending || createOrganisation.isPending || createApplication.isPending;
	/** Persist the current step, and only advance once the API has accepted it. */
	const saveStep = async () => {
		try {
			switch (step) {
				case 0: {
					const target = await ensureApplication();
					if (!target) return false;
					if (target.id === applicationId) await saveOrganisation.mutateAsync(organisationPayload());
					else await saveSection(target.id, "organisation", organisationPayload());
					return true;
				}
				case 1:
					await saveRepresentative.mutateAsync({
						full_name: rep.full_name.trim(),
						position: rep.position.trim(),
						official_email: rep.official_email.trim(),
						official_phone: rep.official_phone.replace(/[\s-]/g, ""),
						authorised: rep.authorised
					});
					return true;
				case 2:
					await saveServices.mutateAsync({
						selected_services: services.selected_services,
						geographic_coverage: services.coverage === "Nationwide" ? "nationwide" : "selected_states",
						states_covered: services.coverage === "Nationwide" ? [] : services.states_covered
					});
					return true;
				case 3:
					await saveProfessional.mutateAsync({
						years_mining_experience: numeric(professional.years_mining_experience),
						compliance_professionals: numeric(professional.compliance_professionals),
						mining_engineers: numeric(professional.mining_engineers),
						geologists: numeric(professional.geologists),
						environmental_specialists: numeric(professional.environmental_specialists),
						hse_specialists: numeric(professional.hse_specialists),
						legal_regulatory_specialists: numeric(professional.legal_regulatory_specialists),
						field_inspectors: numeric(professional.field_inspectors),
						other_technical_personnel: numeric(professional.other_technical_personnel)
					});
					return true;
				case 4:
					await saveInspection.mutateAsync({
						conducts_physical_inspections: inspection.conducts_physical_inspections,
						active_inspectors: numeric(inspection.active_inspectors),
						maximum_inspections_per_month: numeric(inspection.maximum_inspections_per_month),
						average_turnaround_time: inspection.average_turnaround_time.trim(),
						typical_mobilisation_time: inspection.typical_mobilisation_time.trim(),
						equipment: Object.fromEntries(EVIDENCE_STANDARDS.map((e) => [e, inspection.evidence.includes(e)])),
						inspection_evidence_standards: inspection.evidence
					});
					return true;
				case 7:
					await saveConflict.mutateAsync({
						owns_assets: conflict.owns_assets,
						serves_mining_companies: conflict.serves_mining_companies,
						trades_minerals: conflict.trades_minerals,
						relationships: conflict.relationships.trim() || "None declared.",
						agreed: conflict.agreed
					});
					return true;
				case 8: {
					const mismatch = signatoryMismatch(signatory.signatory_name, rep.full_name, "the representative's full name");
					if (mismatch) {
						setFieldErrors({ signatory_name: mismatch });
						toast.error(mismatch);
						return false;
					}
					await saveDeclaration.mutateAsync({
						...declarations,
						signatory_name: signatory.signatory_name.trim(),
						signatory_position: signatory.signatory_position.trim()
					});
					return true;
				}
				default: return true;
			}
		} catch (error) {
			setFieldErrors(reportError(error, "That section could not be saved."));
			return false;
		}
	};
	const advance = async () => {
		if (await saveStep()) setStep((s) => Math.min(s + 1, steps$2.length - 1));
	};
	/** Drop a field's message once the person starts fixing it. */
	const clearFieldError = (0, import_react.useCallback)((name) => {
		setFieldErrors((current) => {
			if (!(`data.${name}` in current) && !(name in current)) return current;
			const next = { ...current };
			delete next[`data.${name}`];
			delete next[name];
			return next;
		});
	}, []);
	const onSubmit = async () => {
		try {
			const result = await submit.mutateAsync();
			navigate({
				to: "/onboarding/submitted",
				search: { id: result.id }
			});
		} catch (error) {
			if (error instanceof ApiError && (error.code === "applicant_not_verified" || error.code === "documents_rejected" || error.code === "signatory_mismatch")) {
				toast.error(error.message);
				return;
			}
			setFieldErrors(reportError(error, "The application could not be submitted."));
		}
	};
	const progress = application?.progress;
	/**
	* Why the API would refuse this submission, or null when it would take it.
	* An incomplete application is not a reason: only an unverified applicant,
	* or evidence the desk rejected and is still waiting on.
	*/
	const rejectedDocuments = progress?.documents.rejected ?? [];
	const savedDeclaration = application?.declaration ?? {};
	const signatureMismatch = savedDeclaration.confirmed !== void 0 ? signatoryMismatch(savedDeclaration.signatory_name ?? "", application?.representative?.full_name ?? "", "the representative's full name") : null;
	const blockedReason = progress?.blocking.includes("account") ? "Verify your email address before submitting." : rejectedDocuments.length ? `Replace the rejected ${rejectedDocuments.length > 1 ? "documents" : "document"} first.` : signatureMismatch ? `Sign the declaration again. ${signatureMismatch}` : null;
	const documentsByType = (0, import_react.useMemo)(() => new Map((application?.documents ?? []).map((d) => [d.document_type, d])), [application?.documents]);
	const outstandingDocuments = (0, import_react.useMemo)(() => (requirements.data ?? []).filter((r) => r.required && (r.status === "not_submitted" || r.status === "requested")), [requirements.data]);
	/** Came from the workspace banner on an application the desk already has: documents are all that can change. */
	const documentsOnly = startAtDocuments && !!application && !EDITABLE_STATUSES.includes(application.status);
	const backToWorkspace = () => navigate({ to: "/logistics/operator" });
	if (loading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthShell, {
		eyebrow: "Organisation Application",
		title: "Loading your application",
		width: "lg",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-2 text-sm text-muted-foreground",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }), " Fetching what has already been saved…"]
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthShell, {
		eyebrow: `Organisation Application · Step ${step + 1} of ${steps$2.length}`,
		title: steps$2[step] ?? "",
		description: `Register your organisation as an approved Beldium compliance partner in ${sectorName}. Operating sites and licences are not registered here.`,
		width: "lg",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(FieldErrorProvider, {
			errors: fieldErrors,
			clear: clearFieldError,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProgressHeader, {
					step: step + 1,
					total: steps$2.length,
					onBack: () => {
						if (documentsOnly) backToWorkspace();
						else if (step === 0) navigate({ to: "/onboarding/verify" });
						else setStep(step - 1);
					}
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StepBar, {
					steps: steps$2,
					current: step
				}),
				progress && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-3 text-xs text-muted-foreground",
					children: [
						"Saved progress: ",
						progress.percent,
						"% · ",
						progress.completed,
						" of ",
						progress.total,
						" sections · ",
						progress.documents.submitted,
						" of ",
						progress.documents.required,
						" required documents"
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-7 space-y-5",
					children: [
						step === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-4 sm:grid-cols-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									name: "name",
									label: "Registered Legal Name",
									value: org.name,
									onChange: (v) => setOrg({
										...org,
										name: v
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectField, {
									name: "organisation_type",
									label: "Organisation Type",
									value: org.organisation_type,
									onChange: (v) => setOrg({
										...org,
										organisation_type: v
									}),
									options: ORG_TYPE_LABELS
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									name: "registration_number",
									label: "RC / CAC Number",
									value: org.registration_number,
									onChange: (v) => setOrg({
										...org,
										registration_number: v
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									name: "tax_identifier",
									label: "TIN",
									value: org.tax_identifier,
									onChange: (v) => setOrg({
										...org,
										tax_identifier: v
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									name: "year_established",
									label: "Year Established",
									type: "number",
									placeholder: "e.g. 2015",
									value: org.year_established,
									onChange: (v) => setOrg({
										...org,
										year_established: v
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									name: "website",
									label: "Website",
									placeholder: "https://example.com",
									value: org.website,
									onChange: (v) => setOrg({
										...org,
										website: v
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									name: "registered_address",
									label: "Registered Address",
									value: org.registered_address,
									onChange: (v) => setOrg({
										...org,
										registered_address: v
									}),
									className: "sm:col-span-2"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									name: "operating_address",
									label: "Operating Address",
									value: org.operating_address,
									onChange: (v) => setOrg({
										...org,
										operating_address: v
									}),
									className: "sm:col-span-2"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									name: "country",
									label: "Country",
									value: org.country,
									onChange: (v) => setOrg({
										...org,
										country: v
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectField, {
									name: "state",
									label: "State",
									value: org.state,
									onChange: (v) => setOrg({
										...org,
										state: v
									}),
									options: nigerianStates
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									name: "lga",
									label: "LGA",
									value: org.lga,
									onChange: (v) => setOrg({
										...org,
										lga: v
									})
								})
							]
						}),
						step === 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-4 sm:grid-cols-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									name: "full_name",
									label: "Full Name",
									value: rep.full_name,
									onChange: (v) => setRep({
										...rep,
										full_name: v
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									name: "position",
									label: "Position",
									value: rep.position,
									onChange: (v) => setRep({
										...rep,
										position: v
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									name: "official_email",
									label: "Official Email",
									type: "email",
									value: rep.official_email,
									onChange: (v) => setRep({
										...rep,
										official_email: v
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhoneField, {
									name: "official_phone",
									label: "Official Phone",
									placeholder: "+2348030000000",
									value: rep.official_phone,
									onChange: (v) => setRep({
										...rep,
										official_phone: v
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "flex items-start gap-3 rounded-[14px] border border-border px-4 py-3 sm:col-span-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
										className: "mt-0.5",
										checked: rep.authorised,
										onCheckedChange: (c) => setRep({
											...rep,
											authorised: Boolean(c)
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-sm",
										children: "I am authorised to represent this organisation in its dealings with Beldium."
									})]
								})
							]
						}),
						step === 2 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-6",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChipToggleGroup, {
									label: "Compliance Services Offered",
									hint: "Select every service your organisation is able to deliver.",
									options: copy.services,
									selected: services.selected_services,
									onToggle: (v) => setServices({
										...services,
										selected_services: toggle(services.selected_services, v)
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectField, {
									name: "coverage",
									label: "Coverage",
									value: services.coverage,
									onChange: (v) => setServices({
										...services,
										coverage: v
									}),
									options: ["Nationwide", "Selected States"]
								}),
								services.coverage === "Selected States" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChipToggleGroup, {
									label: "States Covered",
									options: nigerianStates,
									selected: services.states_covered,
									onToggle: (v) => setServices({
										...services,
										states_covered: toggle(services.states_covered, v)
									})
								})
							]
						}),
						step === 3 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-4 sm:grid-cols-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									name: "years_mining_experience",
									label: copy.yearsExperienceLabel,
									type: "number",
									value: professional.years_mining_experience,
									onChange: (v) => setProfessional({
										...professional,
										years_mining_experience: v
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									name: "compliance_professionals",
									label: "Compliance Professionals",
									type: "number",
									value: professional.compliance_professionals,
									onChange: (v) => setProfessional({
										...professional,
										compliance_professionals: v
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									name: "mining_engineers",
									label: copy.specialistLabels.mining_engineers,
									type: "number",
									value: professional.mining_engineers,
									onChange: (v) => setProfessional({
										...professional,
										mining_engineers: v
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									name: "geologists",
									label: copy.specialistLabels.geologists,
									type: "number",
									value: professional.geologists,
									onChange: (v) => setProfessional({
										...professional,
										geologists: v
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									name: "environmental_specialists",
									label: "Environmental Specialists",
									type: "number",
									value: professional.environmental_specialists,
									onChange: (v) => setProfessional({
										...professional,
										environmental_specialists: v
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									name: "hse_specialists",
									label: "HSE Specialists",
									type: "number",
									value: professional.hse_specialists,
									onChange: (v) => setProfessional({
										...professional,
										hse_specialists: v
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									name: "legal_regulatory_specialists",
									label: "Legal / Regulatory Specialists",
									type: "number",
									value: professional.legal_regulatory_specialists,
									onChange: (v) => setProfessional({
										...professional,
										legal_regulatory_specialists: v
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									name: "field_inspectors",
									label: "Field Inspectors",
									type: "number",
									value: professional.field_inspectors,
									onChange: (v) => setProfessional({
										...professional,
										field_inspectors: v
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									name: "other_technical_personnel",
									label: "Other Technical Personnel",
									type: "number",
									value: professional.other_technical_personnel,
									onChange: (v) => setProfessional({
										...professional,
										other_technical_personnel: v
									})
								})
							]
						}),
						step === 4 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-6",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YesNoField, {
									label: copy.inspectionLabel,
									value: inspection.conducts_physical_inspections,
									onChange: (v) => setInspection({
										...inspection,
										conducts_physical_inspections: v
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid gap-4 sm:grid-cols-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
											name: "active_inspectors",
											label: "Active Inspectors",
											type: "number",
											value: inspection.active_inspectors,
											onChange: (v) => setInspection({
												...inspection,
												active_inspectors: v
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
											name: "maximum_inspections_per_month",
											label: "Maximum Inspections per Month",
											type: "number",
											value: inspection.maximum_inspections_per_month,
											onChange: (v) => setInspection({
												...inspection,
												maximum_inspections_per_month: v
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
											name: "average_turnaround_time",
											label: "Average Turnaround Time",
											placeholder: "e.g. 7 days",
											value: inspection.average_turnaround_time,
											onChange: (v) => setInspection({
												...inspection,
												average_turnaround_time: v
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
											name: "typical_mobilisation_time",
											label: "Typical Mobilisation Time",
											placeholder: "e.g. 5 working days",
											value: inspection.typical_mobilisation_time,
											onChange: (v) => setInspection({
												...inspection,
												typical_mobilisation_time: v
											})
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChipToggleGroup, {
									label: "Inspection Evidence Standards",
									options: EVIDENCE_STANDARDS,
									selected: inspection.evidence,
									onToggle: (v) => setInspection({
										...inspection,
										evidence: toggle(inspection.evidence, v)
									})
								})
							]
						}),
						step === 5 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-sm text-muted-foreground",
									children: [
										(requirements.data ?? []).some((r) => !r.required) ? "Documents marked Required are needed to complete the application. Upload the others if they apply to you." : "Every document below is required before the application can be submitted.",
										" ",
										"PDF, Word, JPEG or PNG, up to 10 MB each."
									]
								}),
								requirements.isLoading && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "flex items-center gap-2 text-sm text-muted-foreground",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }), " Loading the checklist…"]
								}),
								!applicationId && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-muted-foreground",
									children: "Save the organisation step first to open the checklist."
								}),
								(requirements.data ?? []).map((requirement) => {
									const uploaded = documentsByType.get(requirement.document_type);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center justify-between gap-3 rounded-[14px] border border-border px-4 py-3",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "min-w-0",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-sm font-medium",
														children: [
															requirement.title,
															" ",
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "text-xs font-normal text-muted-foreground",
																children: requirement.required ? "· Required" : "· Optional"
															})
														]
													}),
													requirement.applies_when && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-xs text-muted-foreground",
														children: requirement.applies_when
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-xs text-muted-foreground",
														children: [
															DOCUMENT_STATUS_LABELS[requirement.status],
															uploaded?.original_name ? ` · ${uploaded.original_name}` : "",
															uploaded?.review_notes ? ` · ${uploaded.review_notes}` : ""
														]
													})
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: application?.status === "verified" && requirement.status === "verified" ? "hidden" : "shrink-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "file",
													className: "hidden",
													accept: ".pdf,.doc,.docx,.jpg,.jpeg,.png",
													onChange: (event) => {
														const file = event.target.files?.[0];
														event.target.value = "";
														if (file) documentUploads.start(requirement.document_type, requirement.title, file);
													}
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "inline-flex cursor-pointer items-center gap-1.5 rounded-[10px] border border-border px-3 py-1.5 text-xs font-medium hover:bg-muted",
													children: [documentUploads.isBusy(requirement.document_type) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-3.5 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "size-3.5" }), requirement.status === "not_submitted" ? "Upload" : "Replace"]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "w-full empty:hidden",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DocumentUploadStatus, {
													upload: documentUploads.uploads[requirement.document_type],
													onRetry: () => documentUploads.retry(requirement.document_type),
													onDismiss: () => documentUploads.dismiss(requirement.document_type)
												})
											})
										]
									}, requirement.document_type);
								})
							]
						}),
						step === 6 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionCard, {
								title: "Register a key professional",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid gap-4 sm:grid-cols-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
												name: "full_name",
												label: "Full Name",
												value: person.full_name,
												onChange: (v) => setPerson({
													...person,
													full_name: v
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
												name: "discipline",
												label: "Discipline",
												value: person.discipline,
												onChange: (v) => setPerson({
													...person,
													discipline: v
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
												name: "qualification",
												label: "Qualification",
												value: person.qualification,
												onChange: (v) => setPerson({
													...person,
													qualification: v
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
												name: "registration_number",
												label: "Professional Registration",
												value: person.registration_number,
												onChange: (v) => setPerson({
													...person,
													registration_number: v
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
												name: "years_experience",
												label: "Years Experience",
												type: "number",
												value: person.years_experience,
												onChange: (v) => setPerson({
													...person,
													years_experience: v
												})
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-4 grid gap-3 sm:grid-cols-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "text-sm",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "mb-1.5 block font-medium",
												children: "CV (PDF or Word)"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "file",
												accept: ".pdf,.doc,.docx",
												className: "block w-full text-xs",
												onChange: (e) => setCvFile(e.target.files?.[0] ?? null)
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "text-sm",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "mb-1.5 block font-medium",
												children: "Certificate (PDF or image)"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "file",
												accept: ".pdf,.jpg,.jpeg,.png",
												className: "block w-full text-xs",
												onChange: (e) => setCertificateFile(e.target.files?.[0] ?? null)
											})]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										className: "mt-4",
										disabled: !person.full_name.trim() || createPersonnel.isPending,
										onClick: async () => {
											try {
												await createPersonnel.mutateAsync({
													full_name: person.full_name.trim(),
													role: "Key Professional",
													discipline: person.discipline.trim(),
													qualification: person.qualification.trim(),
													registration_number: person.registration_number.trim(),
													years_experience: numeric(person.years_experience),
													cv: cvFile,
													certificate: certificateFile
												});
												setPerson({
													full_name: "",
													discipline: "",
													qualification: "",
													registration_number: "",
													years_experience: ""
												});
												setCvFile(null);
												setCertificateFile(null);
												toast.success("Personnel added.");
											} catch (error) {
												setFieldErrors(reportError(error, "That person could not be added."));
											}
										},
										children: createPersonnel.isPending ? "Adding…" : "Add personnel"
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [
									(application?.personnel ?? []).length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-muted-foreground",
										children: "No personnel registered yet."
									}),
									(application?.personnel ?? []).length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted-foreground",
										children: "Personnel cannot be removed yet: the API rejects DELETE on this route."
									}),
									(application?.personnel ?? []).map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-3 rounded-[14px] border border-border px-4 py-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm font-medium",
												children: p.full_name
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-xs text-muted-foreground",
												children: [
													p.role,
													p.years_experience ? ` · ${p.years_experience} yrs` : "",
													p.qualification ? ` · ${p.qualification}` : "",
													p.cv_url ? " · CV attached" : ""
												]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											variant: "ghost",
											size: "icon",
											"aria-label": `Remove ${p.full_name}`,
											disabled: true,
											title: "Removing personnel is not available: the API rejects DELETE on this route.",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" })
										})]
									}, p.id))
								]
							})]
						}),
						step === 7 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YesNoField, {
									label: copy.conflict.owns_assets,
									value: conflict.owns_assets,
									onChange: (v) => setConflict({
										...conflict,
										owns_assets: v
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YesNoField, {
									label: copy.conflict.serves_companies,
									value: conflict.serves_mining_companies,
									onChange: (v) => setConflict({
										...conflict,
										serves_mining_companies: v
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YesNoField, {
									label: copy.conflict.trades,
									value: conflict.trades_minerals,
									onChange: (v) => setConflict({
										...conflict,
										trades_minerals: v
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "mb-1.5 block text-sm font-medium",
									children: "Relationships to disclose"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
									rows: 4,
									placeholder: "Describe any relationship that could affect independence, or state that there are none.",
									value: conflict.relationships,
									onChange: (e) => setConflict({
										...conflict,
										relationships: e.target.value
									})
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "flex items-start gap-3 rounded-[14px] border border-border px-4 py-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
										className: "mt-0.5",
										checked: conflict.agreed,
										onCheckedChange: (c) => setConflict({
											...conflict,
											agreed: Boolean(c)
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-sm",
										children: "I agree to disclose any conflict of interest to Beldium without delay."
									})]
								})
							]
						}),
						step === 8 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3",
							children: [DECLARATION_ITEMS.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "flex items-start gap-3 rounded-[14px] border border-border px-4 py-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
									className: "mt-0.5",
									checked: declarations[d.key],
									onCheckedChange: (c) => setDeclarations({
										...declarations,
										[d.key]: Boolean(c)
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-sm font-medium",
									children: d.label
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mt-0.5 block text-xs text-muted-foreground",
									children: d.detail
								})] })]
							}, d.key)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-4 sm:grid-cols-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
										name: "signatory_name",
										label: "Signatory Name",
										value: signatory.signatory_name,
										onChange: (v) => setSignatory({
											...signatory,
											signatory_name: v
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
										name: "signatory_position",
										label: "Signatory Position",
										value: signatory.signatory_position,
										onChange: (v) => setSignatory({
											...signatory,
											signatory_position: v
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted-foreground sm:col-span-2",
										children: rep.full_name.trim() ? `Type the representative's name exactly as ${rep.full_name.trim()}.` : "Enter the representative on step 2 first. The signatory name must match it exactly."
									})
								]
							})]
						}),
						step === 9 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
									title: "Organisation",
									action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										variant: "ghost",
										size: "sm",
										onClick: () => setStep(0),
										children: "Edit section"
									}),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
												label: "Legal name",
												value: application?.organisation_profile?.name || "-"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
												label: "RC / CAC",
												value: application?.organisation_profile?.registration_number || "-"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
												label: "TIN",
												value: application?.organisation_profile?.tax_identifier || "-"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
												label: "Year established",
												value: application?.organisation_profile?.year_established ?? "-"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
												label: "Registered address",
												value: application?.organisation_profile?.registered_address || "-"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
												label: "State / LGA",
												value: `${application?.organisation_profile?.state ?? "-"} · ${application?.organisation_profile?.lga ?? "-"}`
											})
										]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
									title: "Representative",
									action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										variant: "ghost",
										size: "sm",
										onClick: () => setStep(1),
										children: "Edit section"
									}),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
												label: "Name",
												value: application?.representative?.full_name || "-"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
												label: "Position",
												value: application?.representative?.position || "-"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
												label: "Email",
												value: application?.representative?.official_email || "-"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
												label: "Phone",
												value: application?.representative?.official_phone || "-"
											})
										]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
									title: "Compliance services",
									action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										variant: "ghost",
										size: "sm",
										onClick: () => setStep(2),
										children: "Edit section"
									}),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
											label: "Services",
											value: application?.services?.selected_services?.join(", ") || "-"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
											label: "Coverage",
											value: application?.services?.geographic_coverage === "selected_states" ? application.services.states_covered?.join(", ") || "-" : "Nationwide"
										})]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
									title: `Documents (${progress?.documents.submitted ?? 0}/${progress?.documents.required ?? 0})`,
									action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										variant: "ghost",
										size: "sm",
										onClick: () => setStep(5),
										children: "Edit section"
									}),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "space-y-1",
										children: outstandingDocuments.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-muted-foreground",
											children: "All required documents uploaded."
										}) : outstandingDocuments.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
											label: r.title,
											value: DOCUMENT_STATUS_LABELS[r.status]
										}, r.document_type))
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
									title: `Personnel (${application?.personnel.length ?? 0})`,
									action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										variant: "ghost",
										size: "sm",
										onClick: () => setStep(6),
										children: "Edit section"
									}),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1",
										children: [(application?.personnel ?? []).length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-muted-foreground",
											children: "No personnel registered."
										}), (application?.personnel ?? []).map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
											label: p.full_name,
											value: p.role
										}, p.id))]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
									title: "Declarations",
									action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										variant: "ghost",
										size: "sm",
										onClick: () => setStep(8),
										children: "Edit section"
									}),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "space-y-1",
										children: DECLARATION_ITEMS.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
											label: d.label,
											value: declarations[d.key] ? "Accepted" : "Outstanding"
										}, d.key))
									})
								})
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-7 flex flex-wrap gap-3",
					children: [documentsOnly ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "lg",
						onClick: () => void backToWorkspace(),
						children: "Back to dashboard"
					}) : step < steps$2.length - 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "lg",
						disabled: saving,
						onClick: () => void advance(),
						children: saving ? "Saving…" : "Save and continue"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						size: "lg",
						disabled: submit.isPending || blockedReason !== null,
						title: blockedReason ?? void 0,
						onClick: () => void onSubmit(),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "mr-1 size-4" }),
							" ",
							submit.isPending ? "Submitting…" : "Submit application"
						]
					}), step > 0 && !documentsOnly && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "lg",
						variant: "ghost",
						onClick: () => setStep(step - 1),
						children: "Back"
					})]
				}),
				step === steps$2.length - 1 && progress && progress.percent !== 100 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-3 text-xs text-muted-foreground",
					children: [
						"You can submit now with",
						" ",
						Object.entries(progress.sections).filter(([, done]) => !done).map(([name]) => name.replaceAll("_", " ")).join(", "),
						" ",
						"still outstanding. The reviewer will see what is missing and can request it. Approval needs a complete application, so anything left now will be asked for later."
					]
				}),
				step === steps$2.length - 1 && blockedReason && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-xs text-destructive",
					children: blockedReason
				})
			]
		})
	});
}
var STEPS = [
	"Organisation",
	"Representative",
	"Operating Profile",
	"Fleet",
	"Drivers",
	"Compliance Declarations",
	"Evidence",
	"Review"
];
var STEP_TITLES = [
	"Register Your Logistics Organisation",
	"Authorised Representative and Responsible Officers",
	"Transport Services and Operating Coverage",
	"Register Your Transport Fleet",
	"Driver Registration and Operational Competence",
	"Transport Compliance and Operational Readiness",
	"Prepare Your Logistics Compliance Evidence",
	"Review Your Logistics Compliance Application"
];
var EVIDENCE_STEP = 6;
var REVIEW_STEP = 7;
var ORG_TYPES = [
	"Mineral Haulage Company",
	"General Logistics and Transport Company",
	"Fleet Owner / Fleet Operator",
	"Third-Party Logistics Provider",
	"Integrated Logistics and Warehousing Provider",
	"Independent Transport Service Provider",
	"Other Logistics Service Provider"
];
var SERVICES = [
	"Mine-to-warehouse transportation",
	"Mine-to-processing-facility transportation",
	"Warehouse-to-port transportation",
	"Processing-facility-to-port transportation",
	"Inter-facility transportation",
	"Bulk mineral haulage",
	"Containerized mineral transport",
	"Aggregation and collection transport",
	"Other mineral logistics services"
];
var OFFICERS = [
	["fleet_manager", "Fleet Manager"],
	["operations_manager", "Operations Manager"],
	["transport_safety_manager", "Transport Safety Manager"],
	["compliance_officer", "Compliance Officer"],
	["maintenance_manager", "Maintenance Manager"],
	["dispatch_coordinator", "Dispatch Coordinator"]
];
var DECLARATIONS = [
	{
		category: "Corporate registration",
		domain: "corporate",
		items: [
			"CAC incorporation evidence",
			"Tax documentation",
			"Authorised representative declaration",
			"Business operating information"
		]
	},
	{
		category: "Transport regulatory readiness",
		domain: "regulatory",
		items: [
			"Applicable operator registration",
			"FRSC compliance declaration",
			"RTSSS information where applicable",
			"Vehicle registration",
			"Roadworthiness evidence",
			"Commercial insurance",
			"Mineral transport authorisation where applicable"
		]
	},
	{
		category: "Vehicle safety",
		domain: "fleet",
		items: [
			"Inspection procedures",
			"Preventive maintenance",
			"Tyre and braking controls",
			"Load restraint",
			"Axle-load controls",
			"Emergency equipment",
			"Breakdown response"
		]
	},
	{
		category: "Driver safety",
		domain: "driver",
		items: [
			"Licence readiness",
			"Driver competence",
			"Safety induction",
			"Fatigue management",
			"Incident reporting",
			"Driver fitness",
			"Emergency response"
		]
	},
	{
		category: "Mineral cargo integrity",
		domain: "mineral",
		items: [
			"Cargo identification",
			"Loading procedures",
			"Weighbridge records",
			"Cargo sealing where applicable",
			"Material handling",
			"Loss and discrepancy reporting",
			"Chain of custody",
			"Delivery verification"
		]
	},
	{
		category: "Environmental and operational risk",
		domain: "hs",
		items: [
			"Spill prevention",
			"Dust suppression",
			"Environmental incident procedures",
			"Route risk assessment",
			"Journey management",
			"Emergency response arrangements"
		]
	}
];
var ACKNOWLEDGMENTS = [
	["accuracy", "I acknowledge the accuracy of submitted information"],
	["authority", "I have authority to submit this organisation application"],
	["not_regulatory_approval", "I understand submission does not constitute regulatory approval"]
];
var EDITABLE = [
	"draft",
	"awaiting_information",
	"rejected"
];
var REQUIRED = "This field is required.";
var blankVehicle = {
	vehicle_reference: "",
	registration: "",
	vehicle_type: "",
	make: "",
	model: "",
	year: "",
	ownership: "",
	vin: "",
	capacity: "",
	capacity_unit: "",
	operating_status: "",
	location: "",
	maintenance_status: "",
	tracking_capability: "",
	insurance_expiry: "",
	roadworthiness_expiry: "",
	insurance_declared: false,
	roadworthiness_declared: false,
	safety_equipment_declared: false
};
var blankDriver = {
	full_name: "",
	driver_reference: "",
	phone: "",
	employment_relationship: "",
	licence_class: "",
	licence_number: "",
	licence_expiry: "",
	years_experience: "",
	mineral_haulage_experience: "",
	operating_base: "",
	availability: "",
	emergency_contact: "",
	safety_training_declared: false
};
var blankOperations = {
	primary_service: "",
	secondary_services: "",
	mineral_experience: "",
	minerals_transported: "",
	transport_corridors: "",
	fleet_ownership_model: "",
	service_coverage: "",
	operating_schedule: "",
	dispatch_capability: "",
	monthly_capacity: "",
	typical_shipment: "",
	maximum_load: "",
	cargo_characteristics: ""
};
/** Field messages for whichever of `names` are blank. */
function blanks(values, names) {
	return Object.fromEntries(names.filter((name) => !String(values[name] ?? "").trim()).map((name) => [name, REQUIRED]));
}
var withBlank = (options) => ["", ...options];
/**
* The application a logistics company files about itself: organisation, fleet,
* drivers, declarations and evidence. Compliance partners, who review these
* companies, apply through OrgApplicationFlow instead.
*
* Every step is saved to the logistics API before moving on, so the page can be
* left and resumed at any time.
*/
function LogisticsCompanyApplicationFlow() {
	const navigate = useNavigate();
	const { signIn: startSession } = useSession();
	const [step, setStep] = (0, import_react.useState)(0);
	const [saving, setSaving] = (0, import_react.useState)(false);
	const [fieldErrors, setFieldErrors] = (0, import_react.useState)({});
	const [formError, setFormError] = (0, import_react.useState)("");
	const user = useCurrentUser();
	const organisations = useMyOrganisations();
	const companies = useLogisticsCompanies();
	const applications = useLogisticsApplications();
	const vehicles = useLogisticsVehicles();
	const drivers = useLogisticsDrivers();
	const documents = useLogisticsDocuments();
	const createCompany = useCreateCompany();
	const updateCompany = useUpdateCompany();
	const createApplication = useCreateApplication();
	const saveSection = useSaveLogisticsApplicationSection();
	const createVehicle = useCreateVehicle();
	const updateVehicle = useUpdateVehicle();
	const createDriver = useCreateDriver();
	const updateDriver = useUpdateDriver();
	const upload = useUploadLogisticsApplicationDocument();
	const submit = useSubmitLogisticsApplication();
	const organisation = (0, import_react.useMemo)(() => organisations.data?.results?.find((o) => o.organisation_type === "logistics_company") ?? null, [organisations.data]);
	const company = (0, import_react.useMemo)(() => companies.data?.results.find((c) => c.organisation === organisation?.id) ?? null, [companies.data, organisation]);
	const application = (0, import_react.useMemo)(() => applications.data?.results.find((a) => a.company === company?.id) ?? null, [applications.data, company]);
	const myVehicles = (0, import_react.useMemo)(() => (vehicles.data?.results ?? []).filter((v) => v.company === company?.id), [vehicles.data, company]);
	const myDrivers = (0, import_react.useMemo)(() => (drivers.data?.results ?? []).filter((d) => d.company === company?.id), [drivers.data, company]);
	const activeVehicles = myVehicles.filter((v) => v.is_active);
	const activeDrivers = myDrivers.filter((d) => d.is_active);
	const myDocuments = (0, import_react.useMemo)(() => (documents.data?.results ?? []).filter((d) => d.application === application?.id && d.is_current), [documents.data, application]);
	const [identity, setIdentity] = (0, import_react.useState)({
		name: "",
		registration_number: "",
		tax_identifier: "",
		email: "",
		phone_number: "",
		address: "",
		state: "",
		local_government_area: "",
		website: "",
		year_established: "",
		logistics_type: "",
		business_description: ""
	});
	const [representative, setRepresentative] = (0, import_react.useState)({
		name: "",
		title: "",
		email: "",
		phone: "",
		relationship: "",
		signatory: "",
		authority: false
	});
	const [officers, setOfficers] = (0, import_react.useState)({});
	const [operations, setOperations] = (0, import_react.useState)(blankOperations);
	const [operatingStates, setOperatingStates] = (0, import_react.useState)([]);
	const [services, setServices] = (0, import_react.useState)([]);
	const [vehicle, setVehicle] = (0, import_react.useState)(blankVehicle);
	const [driver, setDriver] = (0, import_react.useState)(blankDriver);
	const [declared, setDeclared] = (0, import_react.useState)({});
	const [acknowledged, setAcknowledged] = (0, import_react.useState)({});
	const [uploading, setUploading] = (0, import_react.useState)(null);
	const settled = !organisations.isLoading && !companies.isLoading && !applications.isLoading;
	const [seeded, setSeeded] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (seeded || !settled || !user.data) return;
		const account = user.data;
		setRepresentative((r) => ({
			...r,
			name: company?.representative.name ?? fullName(account),
			title: company?.representative.title ?? "",
			email: company?.representative.email ?? account.email,
			phone: company?.representative.phone ?? "",
			relationship: company?.representative.relationship ?? "",
			signatory: company?.representative.signatory ?? "",
			authority: Boolean(company?.representative.authority)
		}));
		if (organisation) setIdentity((i) => ({
			...i,
			name: organisation.name,
			registration_number: organisation.registration_number,
			tax_identifier: organisation.tax_identifier,
			email: organisation.email,
			phone_number: organisation.phone_number,
			address: organisation.address,
			state: organisation.state,
			website: organisation.website
		}));
		if (company) {
			setIdentity((i) => ({
				...i,
				local_government_area: company.local_government_area,
				year_established: company.year_established ? String(company.year_established) : "",
				logistics_type: company.logistics_type,
				business_description: company.business_description
			}));
			setOfficers({ ...company.responsible_officers });
			const { operating_states: states, ...profile } = company.operating_profile;
			setOperations((o) => ({
				...o,
				...profile
			}));
			setOperatingStates(states ? states.split(", ").filter(Boolean) : []);
			setServices(company.services);
		}
		if (application) {
			const data = (key) => application.sections.find((s) => s.key === key)?.data ?? {};
			setDeclared(Object.fromEntries(DECLARATIONS.map((d) => [d.category, data(d.domain)["declared"] === true])));
			const given = data("data");
			setAcknowledged(Object.fromEntries(ACKNOWLEDGMENTS.map(([key]) => [key, given[key] === true])));
		}
		setSeeded(true);
	}, [
		seeded,
		settled,
		user.data,
		organisation,
		company,
		application
	]);
	const clearFieldError = (0, import_react.useCallback)((name) => {
		setFieldErrors((current) => {
			if (!(name in current)) return current;
			const next = { ...current };
			delete next[name];
			return next;
		});
	}, []);
	/** Shows the messages and reports whether there were none. */
	const check = (errors) => {
		setFieldErrors(errors);
		if (Object.keys(errors).length) {
			toast.error("Some entries need attention: see the highlighted fields.");
			return false;
		}
		return true;
	};
	const saveIdentity = async () => {
		if (!check(blanks(identity, [
			"name",
			"registration_number",
			"tax_identifier",
			"email",
			"phone_number",
			"address",
			"state",
			"local_government_area",
			"year_established",
			"logistics_type",
			"business_description"
		]))) return false;
		const organisationInput = {
			name: identity.name.trim(),
			registration_number: identity.registration_number.trim(),
			tax_identifier: identity.tax_identifier.trim(),
			email: identity.email.trim(),
			phone_number: identity.phone_number.replace(/[\s-]/g, ""),
			website: identity.website.trim(),
			address: identity.address.trim(),
			state: identity.state,
			country: "Nigeria"
		};
		const saved = organisation ? await updateOrganisation(organisation.id, organisationInput) : await createOrganisation({
			...organisationInput,
			organisation_type: "logistics_company"
		});
		const profile = {
			contact_email: organisationInput.email,
			contact_phone: organisationInput.phone_number,
			local_government_area: identity.local_government_area.trim(),
			year_established: Number.parseInt(identity.year_established, 10),
			logistics_type: identity.logistics_type,
			business_description: identity.business_description.trim()
		};
		if (company) await updateCompany.mutateAsync({
			id: company.id,
			patch: profile
		});
		else await createCompany.mutateAsync({
			...profile,
			organisation: saved.id,
			contact_name: representative.name.trim() || (user.data ? fullName(user.data) : saved.name)
		});
		await Promise.all([organisations.refetch(), companies.refetch()]);
		return true;
	};
	const saveRepresentative = async () => {
		const errors = blanks(representative, [
			"name",
			"title",
			"email",
			"phone",
			"relationship",
			"signatory"
		]);
		if (!representative.authority) errors["authority"] = "Declare your authority to continue.";
		if (!check(errors) || !company) return false;
		await updateCompany.mutateAsync({
			id: company.id,
			patch: {
				contact_name: representative.name.trim(),
				representative: {
					...representative,
					phone: representative.phone.replace(/[\s-]/g, "")
				},
				responsible_officers: Object.fromEntries(Object.entries(officers).filter(([, name]) => name.trim()))
			}
		});
		return true;
	};
	const saveOperations = async () => {
		const errors = blanks(operations, [
			"primary_service",
			"mineral_experience",
			"minerals_transported",
			"transport_corridors",
			"fleet_ownership_model",
			"service_coverage",
			"operating_schedule",
			"dispatch_capability",
			"monthly_capacity",
			"typical_shipment",
			"maximum_load"
		]);
		if (!operatingStates.length) errors["operating_states"] = REQUIRED;
		if (!services.length) errors["services"] = "Select at least one service category.";
		if (!check(errors) || !company) return false;
		await updateCompany.mutateAsync({
			id: company.id,
			patch: {
				services,
				operating_profile: {
					...operations,
					operating_states: operatingStates.join(", ")
				}
			}
		});
		if (!application) await createApplication.mutateAsync({ company: company.id });
		await applications.refetch();
		return true;
	};
	const saveDeclarations = async () => {
		const outstanding = DECLARATIONS.filter((d) => !declared[d.category]);
		if (outstanding.length) {
			setFormError(`Declare: ${outstanding.map((d) => d.category.toLowerCase()).join(", ")}.`);
			return false;
		}
		if (!application || !company) return false;
		const sections = [
			...DECLARATIONS.map((d) => [d.domain, {
				declared: true,
				category: d.category,
				items: d.items
			}]),
			["operational", {
				declared: true,
				...company.operating_profile
			}],
			["insurance", {
				declared: activeVehicles.some((v) => v.insurance_declared),
				vehicles: activeVehicles.map((v) => ({
					registration: v.registration,
					insurance_declared: v.insurance_declared,
					insurance_expiry: v.insurance_expiry
				}))
			}]
		];
		for (const [key, data] of sections) await saveSection.mutateAsync({
			id: application.id,
			key,
			data
		});
		await applications.refetch();
		return true;
	};
	const saveStep = async () => {
		setFormError("");
		try {
			switch (step) {
				case 0: return await saveIdentity();
				case 1: return await saveRepresentative();
				case 2: return await saveOperations();
				case 3:
					if (activeVehicles.length) return true;
					setFormError("Register at least one vehicle to continue.");
					return false;
				case 4:
					if (activeDrivers.length) return true;
					setFormError("Register at least one driver to continue.");
					return false;
				case 5: return await saveDeclarations();
				default: return true;
			}
		} catch (error) {
			setFieldErrors(reportError(error, "That section could not be saved."));
			return false;
		}
	};
	const advance = async () => {
		setSaving(true);
		const saved = await saveStep();
		setSaving(false);
		if (!saved) return;
		setFieldErrors({});
		setStep((s) => Math.min(s + 1, REVIEW_STEP));
		window.scrollTo(0, 0);
	};
	const goTo = (target) => {
		setFormError("");
		setFieldErrors({});
		setStep(target);
		window.scrollTo(0, 0);
	};
	const addVehicle = async () => {
		const errors = blanks(vehicle, [
			"vehicle_reference",
			"registration",
			"vehicle_type",
			"make",
			"model",
			"year",
			"ownership",
			"capacity",
			"capacity_unit",
			"operating_status",
			"location",
			"maintenance_status",
			"tracking_capability"
		]);
		if (!check(errors) || !company) return;
		const input = {
			...vehicle,
			company: company.id,
			year: Number.parseInt(vehicle.year, 10),
			ownership: vehicle.ownership.toLowerCase(),
			capacity_unit: vehicle.capacity_unit,
			vin: vehicle.vin.trim(),
			insurance_expiry: vehicle.insurance_expiry || null,
			roadworthiness_expiry: vehicle.roadworthiness_expiry || null,
			is_active: true
		};
		try {
			const removed = myVehicles.find((v) => !v.is_active && v.registration === input.registration.trim());
			if (removed) await updateVehicle.mutateAsync({
				id: removed.id,
				patch: input
			});
			else await createVehicle.mutateAsync(input);
			setVehicle(blankVehicle);
			setFormError("");
			await vehicles.refetch();
		} catch (error) {
			setFieldErrors(reportError(error, "That vehicle could not be registered."));
		}
	};
	const addDriver = async () => {
		const errors = blanks(driver, [
			"full_name",
			"driver_reference",
			"phone",
			"employment_relationship",
			"licence_class",
			"licence_number",
			"licence_expiry",
			"years_experience",
			"mineral_haulage_experience",
			"operating_base",
			"availability"
		]);
		if (!check(errors) || !company) return;
		const input = {
			...driver,
			company: company.id,
			phone: driver.phone.replace(/[\s-]/g, ""),
			years_experience: Number.parseInt(driver.years_experience, 10),
			is_active: true
		};
		try {
			const removed = myDrivers.find((d) => !d.is_active && d.licence_number === input.licence_number.trim());
			if (removed) await updateDriver.mutateAsync({
				id: removed.id,
				patch: input
			});
			else await createDriver.mutateAsync(input);
			setDriver(blankDriver);
			setFormError("");
			await drivers.refetch();
		} catch (error) {
			setFieldErrors(reportError(error, "That driver could not be registered."));
		}
	};
	const onFile = async (row, file) => {
		if (!application) return;
		setUploading(row.type);
		try {
			await upload.mutateAsync({
				id: application.id,
				domain: row.domain,
				document_type: row.type,
				title: row.title,
				file
			});
			toast.success(`${row.title} uploaded.`);
			await Promise.all([documents.refetch(), applications.refetch()]);
		} catch (error) {
			toast.error(error instanceof ApiError ? error.message : "That file could not be uploaded.");
		} finally {
			setUploading(null);
		}
	};
	const onSubmit = async () => {
		if (ACKNOWLEDGMENTS.filter(([key]) => !acknowledged[key]).length) {
			setFormError("Tick all three acknowledgments to submit.");
			return;
		}
		if (!application) return;
		setFormError("");
		try {
			await saveSection.mutateAsync({
				id: application.id,
				key: "data",
				data: acknowledged
			});
			await submit.mutateAsync(application.id);
			toast.success("Application submitted. Submission is not regulatory approval.");
			startSession("logistics", "partner");
			navigate({ to: "/logistics/partner" });
		} catch (error) {
			if (error instanceof ApiError && error.code === "application_incomplete") {
				await applications.refetch();
				setFormError("The application is not complete yet: see what is still missing below.");
				return;
			}
			setFormError(error instanceof ApiError ? error.message : "The application could not be submitted.");
		}
	};
	if (!settled || user.isLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthShell, {
		eyebrow: "Logistics Application",
		title: "Loading your application",
		width: "lg",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "flex items-center gap-2 text-sm text-muted-foreground",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }), " Reading what you have saved so far."]
		})
	});
	if (application && !EDITABLE.includes(application.status)) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AuthShell, {
		eyebrow: "Logistics Application",
		title: "Your application is with Beldium",
		width: "lg",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted-foreground",
			children: "It can no longer be edited while it is being reviewed. Follow its progress and answer any requests from your workspace."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			className: "mt-6",
			size: "lg",
			onClick: () => {
				startSession("logistics", "partner");
				navigate({ to: "/logistics/partner" });
			},
			children: "Open workspace"
		})]
	});
	const progress = application?.progress;
	const missingDocuments = (progress?.missing_document_types ?? []).map((type) => logisticsDocumentCatalogue.find((d) => d.type === type)?.title ?? type);
	const shown = (value) => value ? String(value) : "-";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthShell, {
		eyebrow: `Logistics Application · Step ${step + 1} of ${STEPS.length}`,
		title: STEP_TITLES[step] ?? "",
		description: "Register your logistics company for Beldium compliance review. Everything here is applicant-declared until Beldium has reviewed it.",
		width: "lg",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(FieldErrorProvider, {
			errors: fieldErrors,
			clear: clearFieldError,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProgressHeader, {
					step: step + 1,
					total: STEPS.length,
					onBack: () => step === 0 ? navigate({ to: "/onboarding/verify" }) : goTo(step - 1)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StepBar, {
					steps: STEPS,
					current: step
				}),
				progress && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-3 text-xs text-muted-foreground",
					children: [
						"Saved progress: ",
						progress.percent,
						"% · ",
						activeVehicles.length,
						" vehicles ·",
						" ",
						activeDrivers.length,
						" drivers · ",
						progress.documents_submitted,
						" documents"
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-7 space-y-5",
					children: [
						step === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-4 sm:grid-cols-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									name: "name",
									label: "Registered company name",
									value: identity.name,
									onChange: (v) => setIdentity({
										...identity,
										name: v
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									name: "registration_number",
									label: "CAC registration number",
									value: identity.registration_number,
									onChange: (v) => setIdentity({
										...identity,
										registration_number: v
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									name: "tax_identifier",
									label: "Tax Identification Number",
									value: identity.tax_identifier,
									onChange: (v) => setIdentity({
										...identity,
										tax_identifier: v
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									name: "email",
									label: "Business email",
									type: "email",
									value: identity.email,
									onChange: (v) => setIdentity({
										...identity,
										email: v
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhoneField, {
									name: "phone_number",
									label: "Business telephone",
									placeholder: "+2348030000000",
									value: identity.phone_number,
									onChange: (v) => setIdentity({
										...identity,
										phone_number: v
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									name: "address",
									label: "Registered business address",
									value: identity.address,
									onChange: (v) => setIdentity({
										...identity,
										address: v
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectField, {
									name: "state",
									label: "State",
									value: identity.state,
									onChange: (v) => setIdentity({
										...identity,
										state: v
									}),
									options: withBlank(allNigerianStates)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									name: "local_government_area",
									label: "Local Government Area",
									value: identity.local_government_area,
									onChange: (v) => setIdentity({
										...identity,
										local_government_area: v
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									name: "website",
									label: "Organisation website (optional)",
									placeholder: "https://example.com",
									value: identity.website,
									onChange: (v) => setIdentity({
										...identity,
										website: v
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									name: "year_established",
									label: "Year established",
									type: "number",
									placeholder: "e.g. 2015",
									value: identity.year_established,
									onChange: (v) => setIdentity({
										...identity,
										year_established: v
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectField, {
									name: "logistics_type",
									label: "Logistics organisation type",
									value: identity.logistics_type,
									onChange: (v) => setIdentity({
										...identity,
										logistics_type: v
									}),
									options: withBlank(ORG_TYPES)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AreaField, {
									name: "business_description",
									label: "Business description",
									value: identity.business_description,
									onChange: (v) => setIdentity({
										...identity,
										business_description: v
									}),
									className: "sm:col-span-2"
								})
							]
						}),
						step === 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-4 sm:grid-cols-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									name: "name",
									label: "Full name",
									value: representative.name,
									onChange: (v) => setRepresentative({
										...representative,
										name: v
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									name: "title",
									label: "Job title",
									value: representative.title,
									onChange: (v) => setRepresentative({
										...representative,
										title: v
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									name: "email",
									label: "Representative work email",
									type: "email",
									value: representative.email,
									onChange: (v) => setRepresentative({
										...representative,
										email: v
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhoneField, {
									name: "phone",
									label: "Representative phone",
									placeholder: "+2348030000000",
									value: representative.phone,
									onChange: (v) => setRepresentative({
										...representative,
										phone: v
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									name: "relationship",
									label: "Relationship to organisation",
									value: representative.relationship,
									onChange: (v) => setRepresentative({
										...representative,
										relationship: v
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									name: "signatory",
									label: "Authorised signatory designation",
									value: representative.signatory,
									onChange: (v) => setRepresentative({
										...representative,
										signatory: v
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "flex items-start gap-3 rounded-[14px] border border-border px-4 py-3 sm:col-span-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
										className: "mt-0.5",
										checked: representative.authority,
										onCheckedChange: (c) => {
											clearFieldError("authority");
											setRepresentative({
												...representative,
												authority: Boolean(c)
											});
										}
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-sm",
										children: "I declare authority to represent this organisation"
									})]
								}),
								fieldErrors["authority"] && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-destructive sm:col-span-2",
									children: fieldErrors["authority"]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
							title: "Responsible officers (optional)",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid gap-4 sm:grid-cols-2",
								children: OFFICERS.map(([key, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									name: key,
									label,
									value: officers[key] ?? "",
									onChange: (v) => setOfficers({
										...officers,
										[key]: v
									})
								}, key))
							})
						})] }),
						step === 2 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-6",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid gap-4 sm:grid-cols-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectField, {
											name: "primary_service",
											label: "Primary transport service",
											value: operations.primary_service,
											onChange: (v) => setOperations({
												...operations,
												primary_service: v
											}),
											options: withBlank(SERVICES)
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
											name: "secondary_services",
											label: "Secondary services (optional)",
											value: operations.secondary_services,
											onChange: (v) => setOperations({
												...operations,
												secondary_services: v
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
											name: "mineral_experience",
											label: "Mineral haulage experience",
											value: operations.mineral_experience,
											onChange: (v) => setOperations({
												...operations,
												mineral_experience: v
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
											name: "minerals_transported",
											label: "Minerals transported",
											value: operations.minerals_transported,
											onChange: (v) => setOperations({
												...operations,
												minerals_transported: v
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
											name: "transport_corridors",
											label: "Transport corridors",
											value: operations.transport_corridors,
											onChange: (v) => setOperations({
												...operations,
												transport_corridors: v
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectField, {
											name: "fleet_ownership_model",
											label: "Fleet ownership model",
											value: operations.fleet_ownership_model,
											onChange: (v) => setOperations({
												...operations,
												fleet_ownership_model: v
											}),
											options: withBlank([
												"Owned",
												"Leased",
												"Contracted",
												"Mixed"
											])
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectField, {
											name: "service_coverage",
											label: "Transport service coverage",
											value: operations.service_coverage,
											onChange: (v) => setOperations({
												...operations,
												service_coverage: v
											}),
											options: withBlank([
												"Local",
												"National",
												"Regional",
												"International"
											])
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
											name: "operating_schedule",
											label: "Operating schedule",
											value: operations.operating_schedule,
											onChange: (v) => setOperations({
												...operations,
												operating_schedule: v
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
											name: "dispatch_capability",
											label: "Dispatch capability",
											value: operations.dispatch_capability,
											onChange: (v) => setOperations({
												...operations,
												dispatch_capability: v
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
											name: "monthly_capacity",
											label: "Estimated monthly capacity (declared)",
											value: operations.monthly_capacity,
											onChange: (v) => setOperations({
												...operations,
												monthly_capacity: v
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
											name: "typical_shipment",
											label: "Typical shipment quantity and unit",
											value: operations.typical_shipment,
											onChange: (v) => setOperations({
												...operations,
												typical_shipment: v
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
											name: "maximum_load",
											label: "Maximum declared load and unit",
											value: operations.maximum_load,
											onChange: (v) => setOperations({
												...operations,
												maximum_load: v
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectField, {
											name: "cargo_characteristics",
											label: "Cargo characteristics (optional)",
											value: operations.cargo_characteristics,
											onChange: (v) => setOperations({
												...operations,
												cargo_characteristics: v
											}),
											options: withBlank(["Non-hazardous", "Hazardous"])
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChipToggleGroup, {
									label: "Operating states",
									options: allNigerianStates,
									selected: operatingStates,
									onToggle: (v) => {
										clearFieldError("operating_states");
										setOperatingStates((list) => list.includes(v) ? list.filter((s) => s !== v) : [...list, v]);
									}
								}),
								fieldErrors["operating_states"] && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-destructive",
									children: fieldErrors["operating_states"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChipToggleGroup, {
									label: "Service categories",
									options: SERVICES,
									selected: services,
									onToggle: (v) => {
										clearFieldError("services");
										setServices((list) => list.includes(v) ? list.filter((s) => s !== v) : [...list, v]);
									}
								}),
								fieldErrors["services"] && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-destructive",
									children: fieldErrors["services"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted-foreground",
									children: "All capacities are applicant-declared, not verified availability."
								})
							]
						}),
						step === 3 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [activeVehicles.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
							title: `Registered vehicles (${activeVehicles.length})`,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "divide-y divide-border",
								children: activeVehicles.map((v) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex items-center justify-between gap-3 py-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-sm font-medium",
											children: [
												v.registration,
												" · ",
												v.vehicle_type
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs text-muted-foreground",
											children: [
												v.vehicle_reference,
												" · ",
												v.capacity,
												" ",
												v.capacity_unit
											]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										variant: "ghost",
										size: "sm",
										onClick: () => void updateVehicle.mutateAsync({
											id: v.id,
											patch: { is_active: false }
										}).then(() => vehicles.refetch()),
										children: "Remove"
									})]
								}, v.id))
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionCard, {
							title: "Add a vehicle",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid gap-4 sm:grid-cols-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
											name: "vehicle_reference",
											label: "Vehicle reference",
											value: vehicle.vehicle_reference,
											onChange: (v) => setVehicle({
												...vehicle,
												vehicle_reference: v
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
											name: "registration",
											label: "Registration number",
											value: vehicle.registration,
											onChange: (v) => setVehicle({
												...vehicle,
												registration: v
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectField, {
											name: "vehicle_type",
											label: "Vehicle type",
											value: vehicle.vehicle_type,
											onChange: (v) => setVehicle({
												...vehicle,
												vehicle_type: v
											}),
											options: withBlank([
												"Flatbed truck",
												"Tipper truck",
												"Articulated truck",
												"Container truck",
												"Low-bed truck",
												"Tanker",
												"Other transport vehicle"
											])
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
											name: "make",
											label: "Manufacturer",
											value: vehicle.make,
											onChange: (v) => setVehicle({
												...vehicle,
												make: v
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
											name: "model",
											label: "Model",
											value: vehicle.model,
											onChange: (v) => setVehicle({
												...vehicle,
												model: v
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
											name: "year",
											label: "Year of manufacture",
											type: "number",
											value: vehicle.year,
											onChange: (v) => setVehicle({
												...vehicle,
												year: v
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectField, {
											name: "ownership",
											label: "Ownership / lease status",
											value: vehicle.ownership,
											onChange: (v) => setVehicle({
												...vehicle,
												ownership: v
											}),
											options: withBlank([
												"Owned",
												"Leased",
												"Contracted"
											])
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
											name: "vin",
											label: "VIN (optional)",
											value: vehicle.vin,
											onChange: (v) => setVehicle({
												...vehicle,
												vin: v
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
											name: "capacity",
											label: "Rated carrying capacity",
											type: "number",
											value: vehicle.capacity,
											onChange: (v) => setVehicle({
												...vehicle,
												capacity: v
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectField, {
											name: "capacity_unit",
											label: "Capacity unit",
											value: vehicle.capacity_unit,
											onChange: (v) => setVehicle({
												...vehicle,
												capacity_unit: v
											}),
											options: withBlank([
												"tonnes",
												"kg",
												"m3"
											])
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectField, {
											name: "operating_status",
											label: "Operating status",
											value: vehicle.operating_status,
											onChange: (v) => setVehicle({
												...vehicle,
												operating_status: v
											}),
											options: withBlank([
												"Available",
												"Maintenance",
												"Unavailable"
											])
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
											name: "location",
											label: "Assigned operating base",
											value: vehicle.location,
											onChange: (v) => setVehicle({
												...vehicle,
												location: v
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectField, {
											name: "maintenance_status",
											label: "Maintenance status",
											value: vehicle.maintenance_status,
											onChange: (v) => setVehicle({
												...vehicle,
												maintenance_status: v
											}),
											options: withBlank([
												"Current",
												"Due",
												"Not declared"
											])
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectField, {
											name: "tracking_capability",
											label: "Tracking capability",
											value: vehicle.tracking_capability,
											onChange: (v) => setVehicle({
												...vehicle,
												tracking_capability: v
											}),
											options: withBlank(["Available", "Not available"])
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
											name: "insurance_expiry",
											label: "Insurance validity declaration",
											type: "date",
											value: vehicle.insurance_expiry,
											onChange: (v) => setVehicle({
												...vehicle,
												insurance_expiry: v
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
											name: "roadworthiness_expiry",
											label: "Roadworthiness validity declaration",
											type: "date",
											value: vehicle.roadworthiness_expiry,
											onChange: (v) => setVehicle({
												...vehicle,
												roadworthiness_expiry: v
											})
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-4 flex flex-wrap gap-5",
									children: [
										["insurance_declared", "Insurance declared"],
										["roadworthiness_declared", "Roadworthiness declared"],
										["safety_equipment_declared", "Safety equipment declared"]
									].map(([key, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "flex items-center gap-2 text-sm",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
											checked: vehicle[key],
											onCheckedChange: (c) => setVehicle({
												...vehicle,
												[key]: Boolean(c)
											})
										}), label]
									}, key))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									className: "mt-4",
									onClick: () => void addVehicle(),
									children: "Register vehicle"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-3 text-xs text-muted-foreground",
									children: "Applicant-declared record. Vehicle readiness requires separate review."
								})
							]
						})] }),
						step === 4 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [activeDrivers.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
							title: `Registered drivers (${activeDrivers.length})`,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "divide-y divide-border",
								children: activeDrivers.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex items-center justify-between gap-3 py-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-sm font-medium",
											children: [
												d.full_name,
												" · ",
												d.driver_reference
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-muted-foreground",
											children: d.licence_class
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										variant: "ghost",
										size: "sm",
										onClick: () => void updateDriver.mutateAsync({
											id: d.id,
											patch: { is_active: false }
										}).then(() => drivers.refetch()),
										children: "Remove"
									})]
								}, d.id))
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionCard, {
							title: "Add a driver",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid gap-4 sm:grid-cols-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
											name: "full_name",
											label: "Driver full name",
											value: driver.full_name,
											onChange: (v) => setDriver({
												...driver,
												full_name: v
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
											name: "driver_reference",
											label: "Driver reference",
											value: driver.driver_reference,
											onChange: (v) => setDriver({
												...driver,
												driver_reference: v
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhoneField, {
											name: "phone",
											label: "Driver phone",
											placeholder: "+2348030000000",
											value: driver.phone,
											onChange: (v) => setDriver({
												...driver,
												phone: v
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectField, {
											name: "employment_relationship",
											label: "Employment / contractual relationship",
											value: driver.employment_relationship,
											onChange: (v) => setDriver({
												...driver,
												employment_relationship: v
											}),
											options: withBlank([
												"Employee",
												"Contractor",
												"Owner-driver"
											])
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectField, {
											name: "licence_class",
											label: "Licence category",
											value: driver.licence_class,
											onChange: (v) => setDriver({
												...driver,
												licence_class: v
											}),
											options: withBlank([
												"Class E",
												"Class G",
												"Other declared category"
											])
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
											name: "licence_number",
											label: "Licence reference",
											value: driver.licence_number,
											onChange: (v) => setDriver({
												...driver,
												licence_number: v
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
											name: "licence_expiry",
											label: "Licence validity date",
											type: "date",
											value: driver.licence_expiry,
											onChange: (v) => setDriver({
												...driver,
												licence_expiry: v
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
											name: "years_experience",
											label: "Heavy goods experience (years)",
											type: "number",
											value: driver.years_experience,
											onChange: (v) => setDriver({
												...driver,
												years_experience: v
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
											name: "mineral_haulage_experience",
											label: "Mineral haulage experience",
											value: driver.mineral_haulage_experience,
											onChange: (v) => setDriver({
												...driver,
												mineral_haulage_experience: v
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
											name: "operating_base",
											label: "Driver operating base",
											value: driver.operating_base,
											onChange: (v) => setDriver({
												...driver,
												operating_base: v
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectField, {
											name: "availability",
											label: "Driver availability",
											value: driver.availability,
											onChange: (v) => setDriver({
												...driver,
												availability: v
											}),
											options: withBlank(["Available", "Unavailable"])
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
											name: "emergency_contact",
											label: "Emergency contact (optional)",
											value: driver.emergency_contact,
											onChange: (v) => setDriver({
												...driver,
												emergency_contact: v
											})
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "mt-4 flex items-center gap-2 text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
										checked: driver.safety_training_declared,
										onCheckedChange: (c) => setDriver({
											...driver,
											safety_training_declared: Boolean(c)
										})
									}), "Safety training declared"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									className: "mt-4",
									onClick: () => void addDriver(),
									children: "Register driver"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-3 text-xs text-muted-foreground",
									children: "Licence declarations are not government-verified."
								})
							]
						})] }),
						step === 5 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted-foreground",
							children: "Applicability and legal requirements are configurable by Beldium review. These are not universally mandatory statutory requirements or live registry checks."
						}), DECLARATIONS.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionCard, {
							title: d.category,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mb-4 grid gap-1.5 text-xs text-muted-foreground sm:grid-cols-2",
								children: d.items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: ["• ", item] }, item))
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "flex items-start gap-3 text-sm",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
										className: "mt-0.5",
										checked: Boolean(declared[d.category]),
										onCheckedChange: (c) => setDeclared({
											...declared,
											[d.category]: Boolean(c)
										})
									}),
									"I declare the ",
									d.category.toLowerCase(),
									" information is ready for review"
								]
							})]
						}, d.category))] }),
						step === EVIDENCE_STEP && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionCard, {
							title: "Required and conditional documents",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mb-3 text-xs text-muted-foreground",
								children: "Upload what you have now. Everything marked required has to be here before you can submit."
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "divide-y divide-border",
								children: logisticsDocumentCatalogue.map((row) => {
									const document = myDocuments.find((d) => d.document_type === row.type);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "flex flex-wrap items-center justify-between gap-3 py-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm font-medium",
												children: row.title
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-xs text-muted-foreground",
												children: [
													row.required ? "Required" : "Conditional / optional",
													row.appliesWhen ? ` · ${row.appliesWhen}` : "",
													document ? ` · ${document.original_name}` : " · Missing"
												]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											asChild: true,
											variant: "outline",
											size: "sm",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "cursor-pointer",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "file",
														className: "hidden",
														accept: ".pdf,.doc,.docx,.jpg,.jpeg,.png",
														disabled: uploading !== null,
														onChange: (event) => {
															const file = event.target.files?.[0];
															event.target.value = "";
															if (file) onFile(row, file);
														}
													}),
													uploading === row.type ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "mr-1 size-3 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "mr-1 size-3" }),
													document ? "Replace" : "Upload"
												]
											})
										})]
									}, row.type);
								})
							})]
						}),
						step === REVIEW_STEP && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionCard, {
								title: "Organisation identity",
								action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "ghost",
									size: "sm",
									onClick: () => goTo(0),
									children: "Edit section"
								}),
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
										label: "Registered name",
										value: shown(identity.name)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
										label: "CAC number",
										value: shown(identity.registration_number)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
										label: "TIN",
										value: shown(identity.tax_identifier)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
										label: "Business email",
										value: shown(identity.email)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
										label: "Business telephone",
										value: shown(identity.phone_number)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
										label: "Address",
										value: shown(identity.address)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
										label: "State / LGA",
										value: `${shown(identity.state)} / ${shown(identity.local_government_area)}`
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
										label: "Website",
										value: shown(identity.website)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
										label: "Year established",
										value: shown(identity.year_established)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
										label: "Type",
										value: shown(identity.logistics_type)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
										label: "Description",
										value: shown(identity.business_description)
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionCard, {
								title: "Authorised representative",
								action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "ghost",
									size: "sm",
									onClick: () => goTo(1),
									children: "Edit section"
								}),
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
										label: "Name",
										value: shown(representative.name)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
										label: "Job title",
										value: shown(representative.title)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
										label: "Email",
										value: shown(representative.email)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
										label: "Phone",
										value: shown(representative.phone)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
										label: "Relationship",
										value: shown(representative.relationship)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
										label: "Signatory",
										value: shown(representative.signatory)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
										label: "Authority",
										value: representative.authority ? "Declared" : "-"
									}),
									OFFICERS.map(([key, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
										label,
										value: shown(officers[key])
									}, key))
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionCard, {
								title: "Operating profile",
								action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "ghost",
									size: "sm",
									onClick: () => goTo(2),
									children: "Edit section"
								}),
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
										label: "Primary service",
										value: shown(operations.primary_service)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
										label: "Service categories",
										value: shown(services.join(", "))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
										label: "Secondary services",
										value: shown(operations.secondary_services)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
										label: "Mineral experience",
										value: shown(operations.mineral_experience)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
										label: "Minerals",
										value: shown(operations.minerals_transported)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
										label: "States",
										value: shown(operatingStates.join(", "))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
										label: "Corridors",
										value: shown(operations.transport_corridors)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
										label: "Ownership",
										value: shown(operations.fleet_ownership_model)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
										label: "Coverage",
										value: shown(operations.service_coverage)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
										label: "Schedule",
										value: shown(operations.operating_schedule)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
										label: "Dispatch",
										value: shown(operations.dispatch_capability)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
										label: "Monthly capacity",
										value: shown(operations.monthly_capacity)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
										label: "Typical shipment",
										value: shown(operations.typical_shipment)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
										label: "Maximum load",
										value: shown(operations.maximum_load)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
										label: "Cargo",
										value: shown(operations.cargo_characteristics)
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
								title: `Fleet (${activeVehicles.length})`,
								action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "ghost",
									size: "sm",
									onClick: () => goTo(3),
									children: "Edit section"
								}),
								children: activeVehicles.map((v) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
									label: v.registration,
									value: `${v.capacity} ${v.capacity_unit}`
								}, v.id))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
								title: `Drivers (${activeDrivers.length})`,
								action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "ghost",
									size: "sm",
									onClick: () => goTo(4),
									children: "Edit section"
								}),
								children: activeDrivers.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
									label: d.full_name,
									value: d.licence_class
								}, d.id))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
								title: "Compliance declarations",
								action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "ghost",
									size: "sm",
									onClick: () => goTo(5),
									children: "Edit section"
								}),
								children: DECLARATIONS.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
									label: d.category,
									value: declared[d.category] ? "Declared" : "Missing"
								}, d.category))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionCard, {
								title: "Evidence",
								action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "ghost",
									size: "sm",
									onClick: () => goTo(EVIDENCE_STEP),
									children: "Edit section"
								}),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
									label: "Documents supplied",
									value: String(myDocuments.length)
								}), missingDocuments.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-2 text-xs text-destructive",
									children: ["Missing: ", missingDocuments.join(", ")]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-3",
								children: ACKNOWLEDGMENTS.map(([key, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "flex items-start gap-3 text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
										className: "mt-0.5",
										checked: Boolean(acknowledged[key]),
										onCheckedChange: (c) => setAcknowledged({
											...acknowledged,
											[key]: Boolean(c)
										})
									}), label]
								}, key))
							})
						] })
					]
				}),
				formError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					role: "alert",
					className: "mt-5 text-sm text-destructive",
					children: formError
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-7 flex flex-wrap gap-3",
					children: [step < REVIEW_STEP ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "lg",
						disabled: saving,
						onClick: () => void advance(),
						children: saving ? "Saving…" : "Save and continue"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						size: "lg",
						disabled: submit.isPending || saveSection.isPending,
						onClick: () => void onSubmit(),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "mr-1 size-4" }), submit.isPending ? "Submitting…" : "Submit compliance application"]
					}), step > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "lg",
						variant: "ghost",
						onClick: () => goTo(step - 1),
						children: "Back"
					})]
				})
			]
		})
	});
}
var steps$1 = [
	"Organisation",
	"Regulatory Authority",
	"Documents",
	"Authorised Personnel",
	"Oversight Capability",
	"Declarations",
	"Review"
];
function RegulatorApplicationFlow() {
	const { regulator, updateRegulator, documents, addDocument, removeDocument, personnel, addPersonnel, removePersonnel, declarations, setDeclaration, submitApplication, sector, role } = useOnboarding();
	const copy = regulatorCopyFor(sector);
	const checklist = sector === "quality" ? role === "regulator-officer" ? qualityRegulatorOfficerDocuments : qualityRegulatorOrgDocuments : null;
	const documentOptions = checklist ? checklist.map((d) => d.title) : regulatorDocumentCatalogue;
	const missingDocuments = (checklist ?? []).filter((d) => d.required && !documents.some((x) => x.category === d.title));
	const navigate = useNavigate();
	const [step, setStep] = (0, import_react.useState)(0);
	const [docDraft, setDocDraft] = (0, import_react.useState)({
		category: documentOptions[0],
		name: "",
		reference: "",
		issued: "",
		expiry: ""
	});
	const emptyOfficer = {
		name: "",
		position: regulatoryRoleOptions[0],
		department: "",
		email: "",
		phone: "",
		staffId: "",
		authorisationLevel: authorisationLevels[0],
		appointmentDocAttached: false,
		jobTitle: ""
	};
	const [officer, setOfficer] = (0, import_react.useState)(emptyOfficer);
	const toggle = (list, value) => list.includes(value) ? list.filter((v) => v !== value) : [...list, value];
	const allDeclared = regulatorDeclarationItems.every((d) => declarations[d.key]);
	const submit = () => {
		submitApplication();
		navigate({ to: "/onboarding/submitted" });
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AuthShell, {
		eyebrow: `Regulatory Organisation Application · Step ${step + 1} of ${steps$1.length}`,
		title: steps$1[step] ?? "",
		description: "Register your government or authorised institution for regulatory oversight on Beldium. Regulatory permissions are activated only after Beldium approves the organisation.",
		width: "lg",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProgressHeader, {
				step: step + 1,
				total: steps$1.length,
				onBack: () => step === 0 ? navigate({ to: "/onboarding/verify" }) : setStep(step - 1)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StepBar, {
				steps: steps$1,
				current: step
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-7 space-y-5",
				children: [
					step === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-4 sm:grid-cols-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								label: "Organisation Legal Name",
								value: regulator.legalName,
								onChange: (v) => updateRegulator({ legalName: v }),
								className: "sm:col-span-2"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectField, {
								label: "Government / Regulatory Institution Type",
								value: regulator.institutionType,
								onChange: (v) => updateRegulator({ institutionType: v }),
								options: regulatorInstitutionTypes
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								label: "Date Established",
								type: "date",
								value: regulator.established,
								onChange: (v) => updateRegulator({ established: v })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								label: "Head Office Address",
								value: regulator.headOffice,
								onChange: (v) => updateRegulator({ headOffice: v }),
								className: "sm:col-span-2"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								label: "Country",
								value: regulator.country,
								onChange: (v) => updateRegulator({ country: v })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectField, {
								label: "State",
								value: regulator.state,
								onChange: (v) => updateRegulator({ state: v }),
								options: nigerianStates
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								label: "Official Email",
								type: "email",
								value: regulator.officialEmail,
								onChange: (v) => updateRegulator({ officialEmail: v })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhoneField, {
								label: "Official Phone",
								value: regulator.officialPhone,
								onChange: (v) => updateRegulator({ officialPhone: v })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								label: "Website",
								value: regulator.website,
								onChange: (v) => updateRegulator({ website: v })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								label: "Primary Authorised Representative",
								value: regulator.primaryRepresentative,
								onChange: (v) => updateRegulator({ primaryRepresentative: v })
							})
						]
					}),
					step === 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AreaField, {
								label: "Regulatory Mandate",
								rows: 3,
								placeholder: "Summarise the statutory mandate of the institution.",
								value: regulator.mandate,
								onChange: (v) => updateRegulator({ mandate: v })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								label: "Government Ministry / Agency Affiliation",
								value: regulator.ministry,
								onChange: (v) => updateRegulator({ ministry: v })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChipToggleGroup, {
								label: "Areas of Regulatory Responsibility",
								options: copy.responsibilities,
								selected: regulator.responsibilities,
								onToggle: (v) => updateRegulator({ responsibilities: toggle(regulator.responsibilities, v) })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChipToggleGroup, {
								label: copy.functionsLabel,
								options: copy.functions,
								selected: regulator.oversightFunctions,
								onToggle: (v) => updateRegulator({ oversightFunctions: toggle(regulator.oversightFunctions, v) })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChipToggleGroup, {
								label: "States / Geographic Jurisdiction",
								options: nigerianStates,
								selected: regulator.jurisdiction,
								onToggle: (v) => updateRegulator({ jurisdiction: toggle(regulator.jurisdiction, v) })
							}),
							copy.showMinerals && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChipToggleGroup, {
								label: "Minerals Covered",
								options: mineralOptions,
								selected: regulator.mineralsCovered,
								onToggle: (v) => updateRegulator({ mineralsCovered: toggle(regulator.mineralsCovered, v) })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YesNoField, {
										label: copy.inspectLabel,
										value: regulator.canInspect,
										onChange: (v) => updateRegulator({ canInspect: v })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YesNoField, {
										label: "Authority to review licences / permits",
										value: regulator.canReviewLicences,
										onChange: (v) => updateRegulator({ canReviewLicences: v })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YesNoField, {
										label: "Authority to issue regulatory decisions",
										value: regulator.canIssueDecisions,
										onChange: (v) => updateRegulator({ canIssueDecisions: v })
									})
								]
							})
						]
					}),
					step === 2 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-5",
						children: [
							checklist && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DocumentChecklist, {
								items: checklist,
								attached: documents.map((d) => d.category)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionCard, {
								title: "Attach a document",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid gap-4 sm:grid-cols-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectField, {
											label: "Document type",
											value: docDraft.category,
											onChange: (v) => setDocDraft({
												...docDraft,
												category: v
											}),
											options: documentOptions
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
											label: "File name",
											placeholder: "enabling-act.pdf",
											value: docDraft.name,
											onChange: (v) => setDocDraft({
												...docDraft,
												name: v
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
											label: "Reference",
											value: docDraft.reference,
											onChange: (v) => setDocDraft({
												...docDraft,
												reference: v
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
											label: "Issued",
											type: "date",
											value: docDraft.issued,
											onChange: (v) => setDocDraft({
												...docDraft,
												issued: v
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
											label: "Expiry",
											type: "date",
											value: docDraft.expiry,
											onChange: (v) => setDocDraft({
												...docDraft,
												expiry: v
											})
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									className: "mt-4",
									disabled: !docDraft.name.trim(),
									onClick: () => {
										addDocument(docDraft);
										setDocDraft({
											category: documentOptions[0],
											name: "",
											reference: "",
											issued: "",
											expiry: ""
										});
									},
									children: "Attach document"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [documents.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-muted-foreground",
									children: "No documents attached yet."
								}), documents.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-3 rounded-[14px] border border-border px-4 py-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm font-medium",
										children: d.category
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs text-muted-foreground",
										children: [d.name, d.reference ? ` · ${d.reference}` : ""]
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										variant: "ghost",
										size: "icon",
										"aria-label": "Remove document",
										onClick: () => removeDocument(d.id),
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" })
									})]
								}, d.id))]
							})
						]
					}),
					step === 3 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionCard, {
							title: "Add an authorised officer",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid gap-4 sm:grid-cols-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
											label: "Full Name",
											value: officer.name,
											onChange: (v) => setOfficer({
												...officer,
												name: v
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
											label: "Job Title",
											value: officer.jobTitle,
											onChange: (v) => setOfficer({
												...officer,
												jobTitle: v
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
											label: "Department",
											value: officer.department,
											onChange: (v) => setOfficer({
												...officer,
												department: v
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
											label: "Official Email",
											type: "email",
											value: officer.email,
											onChange: (v) => setOfficer({
												...officer,
												email: v
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhoneField, {
											label: "Phone",
											value: officer.phone,
											onChange: (v) => setOfficer({
												...officer,
												phone: v
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectField, {
											label: "Role",
											value: officer.position,
											onChange: (v) => setOfficer({
												...officer,
												position: v
											}),
											options: regulatoryRoleOptions
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
											label: "Employee / Staff ID",
											value: officer.staffId,
											onChange: (v) => setOfficer({
												...officer,
												staffId: v
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectField, {
											label: "Authorisation Level",
											value: officer.authorisationLevel,
											onChange: (v) => setOfficer({
												...officer,
												authorisationLevel: v
											}),
											options: authorisationLevels
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "mt-4 flex items-center gap-2 text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
										checked: officer.appointmentDocAttached,
										onCheckedChange: (c) => setOfficer({
											...officer,
											appointmentDocAttached: Boolean(c)
										})
									}), "Identification / appointment document attached"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									className: "mt-4",
									disabled: !officer.name.trim(),
									onClick: () => {
										addPersonnel({
											name: officer.name,
											position: officer.position,
											email: officer.email,
											phone: officer.phone,
											certification: "",
											qualification: officer.jobTitle,
											registration: officer.staffId,
											yearsExperience: "",
											cvAttached: false,
											certificatesAttached: officer.appointmentDocAttached,
											isSignatory: officer.authorisationLevel === "Administrator",
											department: officer.department,
											staffId: officer.staffId,
											authorisationLevel: officer.authorisationLevel,
											appointmentDocAttached: officer.appointmentDocAttached
										});
										setOfficer(emptyOfficer);
									},
									children: "Add officer"
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [personnel.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted-foreground",
								children: "No authorised officers added yet."
							}), personnel.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-3 rounded-[14px] border border-border px-4 py-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-medium",
									children: p.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-muted-foreground",
									children: [
										p.position,
										p.department ? ` · ${p.department}` : "",
										p.authorisationLevel ? ` · ${p.authorisationLevel}` : ""
									]
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "ghost",
									size: "icon",
									"aria-label": "Remove officer",
									onClick: () => removePersonnel(p.id),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" })
								})]
							}, p.id))]
						})]
					}),
					step === 4 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChipToggleGroup, {
						label: "Oversight Capabilities",
						hint: "Select the oversight functions this organisation performs. Beldium activates only the capabilities it approves.",
						options: copy.capabilities,
						selected: regulator.oversightCapabilities,
						onToggle: (v) => updateRegulator({ oversightCapabilities: toggle(regulator.oversightCapabilities, v) })
					}),
					step === 5 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-3",
						children: regulatorDeclarationItems.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex items-start gap-3 rounded-[14px] border border-border px-4 py-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
								className: "mt-0.5",
								checked: Boolean(declarations[d.key]),
								onCheckedChange: (c) => setDeclaration(d.key, Boolean(c))
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block text-sm font-medium",
								children: d.label
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-0.5 block text-xs text-muted-foreground",
								children: d.detail
							})] })]
						}, d.key))
					}),
					step === 6 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
								title: "Organisation",
								action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "ghost",
									size: "sm",
									onClick: () => setStep(0),
									children: "Edit section"
								}),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
											label: "Legal name",
											value: regulator.legalName || "-"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
											label: "Institution type",
											value: regulator.institutionType
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
											label: "Established",
											value: regulator.established || "-"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
											label: "Head office",
											value: regulator.headOffice || "-"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
											label: "Country / State",
											value: `${regulator.country || "-"} · ${regulator.state}`
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
											label: "Official email",
											value: regulator.officialEmail || "-"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
											label: "Official phone",
											value: regulator.officialPhone || "-"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
											label: "Representative",
											value: regulator.primaryRepresentative || "-"
										})
									]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
								title: "Regulatory authority",
								action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "ghost",
									size: "sm",
									onClick: () => setStep(1),
									children: "Edit section"
								}),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
											label: "Mandate",
											value: regulator.mandate || "-"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
											label: "Ministry / agency",
											value: regulator.ministry || "-"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
											label: "Responsibilities",
											value: regulator.responsibilities.join(", ") || "-"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
											label: "Oversight functions",
											value: regulator.oversightFunctions.join(", ") || "-"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
											label: "Jurisdiction",
											value: regulator.jurisdiction.join(", ") || "-"
										}),
										copy.showMinerals && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
											label: "Minerals covered",
											value: regulator.mineralsCovered.join(", ") || "-"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
											label: "Inspection authority",
											value: regulator.canInspect ? "Yes" : "No"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
											label: "Licence review authority",
											value: regulator.canReviewLicences ? "Yes" : "No"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
											label: "Regulatory decisions",
											value: regulator.canIssueDecisions ? "Yes" : "No"
										})
									]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
								title: `Documents (${documents.length})`,
								action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "ghost",
									size: "sm",
									onClick: () => setStep(2),
									children: "Edit section"
								}),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1",
									children: [documents.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-muted-foreground",
										children: "No documents attached."
									}), documents.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
										label: d.category,
										value: d.name
									}, d.id))]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
								title: `Authorised personnel (${personnel.length})`,
								action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "ghost",
									size: "sm",
									onClick: () => setStep(3),
									children: "Edit section"
								}),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1",
									children: [personnel.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-muted-foreground",
										children: "No officers added."
									}), personnel.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
										label: p.name,
										value: `${p.position}${p.authorisationLevel ? ` · ${p.authorisationLevel}` : ""}`
									}, p.id))]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
								title: "Oversight capability",
								action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "ghost",
									size: "sm",
									onClick: () => setStep(4),
									children: "Edit section"
								}),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
									label: "Capabilities",
									value: regulator.oversightCapabilities.join(", ") || "-"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
								title: "Declarations",
								action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "ghost",
									size: "sm",
									onClick: () => setStep(5),
									children: "Edit section"
								}),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "space-y-1",
									children: regulatorDeclarationItems.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
										label: d.label,
										value: declarations[d.key] ? "Accepted" : "Outstanding"
									}, d.key))
								})
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-7 flex flex-wrap gap-3",
				children: [step < steps$1.length - 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					size: "lg",
					disabled: step === 2 && missingDocuments.length > 0,
					onClick: () => setStep(step + 1),
					children: "Continue"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					size: "lg",
					disabled: !allDeclared,
					onClick: submit,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "mr-1 size-4" }), " Submit application"]
				}), step > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					size: "lg",
					variant: "ghost",
					onClick: () => setStep(step - 1),
					children: "Back"
				})]
			}),
			step === steps$1.length - 1 && !allDeclared && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-xs text-muted-foreground",
				children: "Accept all declarations in step 6 to submit."
			})
		]
	});
}
var idTypes = [
	"National Identification Number (NIN)",
	"International Passport",
	"Driver's Licence",
	"Voter's Card"
];
var employmentStatuses = [
	"Self-employed / Independent",
	"Employed",
	"Consultant",
	"Retired professional"
];
function ProfessionalApplicationFlow() {
	const { professional, updateProfessional, documents, addDocument, removeDocument, submitApplication, sector } = useOnboarding();
	const copy = professionalCopyFor(sector);
	const { steps, independence: independenceQuestions, declarations: professionalDeclarationItems } = copy;
	const checklist = sector === "quality" ? qualityIndependentDocuments : null;
	const documentOptions = checklist ? checklist.map((d) => d.title) : copy.documents;
	const missingDocuments = (checklist ?? []).filter((d) => d.required && !documents.some((x) => x.category === d.title));
	const navigate = useNavigate();
	const [step, setStep] = (0, import_react.useState)(0);
	const [docDraft, setDocDraft] = (0, import_react.useState)({
		category: documentOptions[0],
		name: "",
		reference: "",
		issued: "",
		expiry: ""
	});
	const toggle = (list, value) => list.includes(value) ? list.filter((v) => v !== value) : [...list, value];
	const setIndependence = (key, value) => updateProfessional({ independence: {
		...professional.independence,
		[key]: value
	} });
	const setDecl = (key, value) => updateProfessional({ declarations: {
		...professional.declarations,
		[key]: value
	} });
	const needsDisclosure = independenceQuestions.some((q) => professional.independence[q.key] === true);
	const allAnswered = independenceQuestions.every((q) => typeof professional.independence[q.key] === "boolean");
	const allDeclared = professionalDeclarationItems.every((d) => professional.declarations[d.key]);
	const canSubmit = allAnswered && allDeclared && (!needsDisclosure || professional.independenceDisclosure.trim().length > 0);
	const submit = () => {
		submitApplication();
		navigate({ to: "/onboarding/submitted" });
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AuthShell, {
		eyebrow: `Professional Application · Step ${step + 1} of ${steps.length}`,
		title: steps[step] ?? "",
		description: "Beldium assigns approved compliance professionals to independently review and verify miner submissions. Register your credentials and the review work you are qualified to perform.",
		width: "lg",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProgressHeader, {
				step: step + 1,
				total: steps.length,
				onBack: () => step === 0 ? navigate({ to: "/onboarding/verify" }) : setStep(step - 1)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StepBar, {
				steps,
				current: step
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-7 space-y-5",
				children: [
					step === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-4 sm:grid-cols-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								label: "Full Name",
								value: professional.fullName,
								onChange: (v) => updateProfessional({ fullName: v })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								label: "Phone Number",
								value: professional.phone,
								onChange: (v) => updateProfessional({ phone: v })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								label: "Email Address",
								type: "email",
								value: professional.email,
								onChange: (v) => updateProfessional({ email: v })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								label: "Residential / Professional Address",
								value: professional.address,
								onChange: (v) => updateProfessional({ address: v })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectField, {
								label: "State",
								value: professional.state,
								onChange: (v) => updateProfessional({ state: v }),
								options: nigerianStates
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								label: "Country",
								value: professional.country,
								onChange: (v) => updateProfessional({ country: v })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectField, {
								label: "Government ID Type",
								value: professional.idType,
								onChange: (v) => updateProfessional({ idType: v }),
								options: idTypes
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								label: "Government ID Number",
								value: professional.idNumber,
								onChange: (v) => updateProfessional({ idNumber: v })
							})
						]
					}),
					step === 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-4 sm:grid-cols-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								label: "Job Title",
								value: professional.jobTitle,
								onChange: (v) => updateProfessional({ jobTitle: v })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectField, {
								label: "Profession / Discipline",
								value: professional.profession,
								onChange: (v) => updateProfessional({ profession: v }),
								options: copy.professions
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectField, {
								label: "Current Employment Status",
								value: professional.employmentStatus,
								onChange: (v) => updateProfessional({ employmentStatus: v }),
								options: employmentStatuses
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								label: copy.yearsSectorLabel,
								value: professional.yearsMining,
								onChange: (v) => updateProfessional({ yearsMining: v })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								label: "Years of Compliance / Inspection Experience",
								value: professional.yearsCompliance,
								onChange: (v) => updateProfessional({ yearsCompliance: v })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AreaField, {
								label: "Professional Summary",
								rows: 5,
								value: professional.summary,
								onChange: (v) => updateProfessional({ summary: v }),
								className: "sm:col-span-2"
							})
						]
					}),
					step === 2 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-4 sm:grid-cols-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								label: "Highest Qualification",
								value: professional.highestQualification,
								onChange: (v) => updateProfessional({ highestQualification: v })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								label: "Institution",
								value: professional.institution,
								onChange: (v) => updateProfessional({ institution: v })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								label: "Field of Study",
								value: professional.fieldOfStudy,
								onChange: (v) => updateProfessional({ fieldOfStudy: v })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								label: "Professional Registration Number",
								value: professional.registrationNumber,
								onChange: (v) => updateProfessional({ registrationNumber: v })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AreaField, {
								label: "Professional Certifications",
								value: professional.certifications,
								onChange: (v) => updateProfessional({ certifications: v }),
								className: "sm:col-span-2"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AreaField, {
								label: "Professional Memberships",
								value: professional.memberships,
								onChange: (v) => updateProfessional({ memberships: v }),
								className: "sm:col-span-2"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								label: "Issue Date",
								type: "date",
								value: professional.issueDate,
								onChange: (v) => updateProfessional({ issueDate: v })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								label: "Expiry Date (where applicable)",
								type: "date",
								value: professional.expiryDate,
								onChange: (v) => updateProfessional({ expiryDate: v })
							})
						]
					}),
					step === 3 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChipToggleGroup, {
						label: copy.expertiseLabel,
						hint: copy.expertiseHint,
						options: copy.expertise,
						selected: professional.reviewCapabilities,
						onToggle: (v) => updateProfessional({ reviewCapabilities: toggle(professional.reviewCapabilities, v) })
					}),
					step === 4 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-[14px] border border-brand/30 bg-brand-soft/40 px-4 py-3 text-sm",
								children: [
									copy.specialisationBanner,
									":",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-semibold",
										children: copy.specialisationValue
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-4 sm:grid-cols-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
										label: copy.specialisationFields.years,
										value: professional.lithiumYears,
										onChange: (v) => updateProfessional({ lithiumYears: v })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
										label: copy.specialisationFields.review,
										value: professional.lithiumReviewExperience,
										onChange: (v) => updateProfessional({ lithiumReviewExperience: v })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
										label: copy.specialisationFields.inspection,
										value: professional.lithiumInspectionExperience,
										onChange: (v) => updateProfessional({ lithiumInspectionExperience: v })
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AreaField, {
								label: copy.specialisationFields.projects,
								rows: 4,
								value: professional.lithiumProjects,
								onChange: (v) => updateProfessional({ lithiumProjects: v })
							})
						]
					}),
					step === 5 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChipToggleGroup, {
								label: "States Covered",
								options: nigerianStates,
								selected: professional.statesCovered,
								onToggle: (v) => updateProfessional({ statesCovered: toggle(professional.statesCovered, v) })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YesNoField, {
										label: "Available for physical mine site inspection",
										value: professional.availableForInspection,
										onChange: (v) => updateProfessional({ availableForInspection: v })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YesNoField, {
										label: "Can capture GPS evidence",
										value: professional.canCaptureGps,
										onChange: (v) => updateProfessional({ canCaptureGps: v })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YesNoField, {
										label: "Can capture timestamped photos",
										value: professional.canCapturePhotos,
										onChange: (v) => updateProfessional({ canCapturePhotos: v })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YesNoField, {
										label: "Can capture video evidence",
										value: professional.canCaptureVideo,
										onChange: (v) => updateProfessional({ canCaptureVideo: v })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YesNoField, {
										label: "Can verify mine coordinates",
										value: professional.canVerifyCoordinates,
										onChange: (v) => updateProfessional({ canVerifyCoordinates: v })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YesNoField, {
										label: "Can review site documents",
										value: professional.canReviewSiteDocuments,
										onChange: (v) => updateProfessional({ canReviewSiteDocuments: v })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YesNoField, {
										label: "Sampling experience",
										value: professional.samplingExperience,
										onChange: (v) => updateProfessional({ samplingExperience: v })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YesNoField, {
										label: "Can submit digital inspection reports",
										value: professional.canSubmitDigitalReports,
										onChange: (v) => updateProfessional({ canSubmitDigitalReports: v })
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								label: "Mobilisation Time",
								placeholder: "e.g. 3 working days",
								value: professional.mobilisationTime,
								onChange: (v) => updateProfessional({ mobilisationTime: v })
							})
						]
					}),
					step === 6 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-5",
						children: [
							checklist && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DocumentChecklist, {
								items: checklist,
								attached: documents.map((d) => d.category)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionCard, {
								title: "Attach a supporting document",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid gap-4 sm:grid-cols-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectField, {
											label: "Document type",
											value: docDraft.category,
											onChange: (v) => setDocDraft({
												...docDraft,
												category: v
											}),
											options: documentOptions
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
											label: "File name",
											placeholder: "cv.pdf",
											value: docDraft.name,
											onChange: (v) => setDocDraft({
												...docDraft,
												name: v
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
											label: "Reference",
											value: docDraft.reference,
											onChange: (v) => setDocDraft({
												...docDraft,
												reference: v
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
											label: "Issued",
											type: "date",
											value: docDraft.issued,
											onChange: (v) => setDocDraft({
												...docDraft,
												issued: v
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
											label: "Expiry",
											type: "date",
											value: docDraft.expiry,
											onChange: (v) => setDocDraft({
												...docDraft,
												expiry: v
											})
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									className: "mt-4",
									disabled: !docDraft.name.trim(),
									onClick: () => {
										addDocument(docDraft);
										setDocDraft({
											category: documentOptions[0],
											name: "",
											reference: "",
											issued: "",
											expiry: ""
										});
									},
									children: "Attach document"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [documents.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-muted-foreground",
									children: "No documents attached yet."
								}), documents.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-3 rounded-[14px] border border-border px-4 py-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm font-medium",
										children: d.category
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted-foreground",
										children: d.name
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										variant: "ghost",
										size: "icon",
										"aria-label": "Remove document",
										onClick: () => removeDocument(d.id),
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" })
									})]
								}, d.id))]
							})
						]
					}),
					step === 7 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-2",
								children: independenceQuestions.map((q) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(YesNoField, {
									label: q.label,
									value: professional.independence[q.key] ?? null,
									onChange: (v) => setIndependence(q.key, v)
								}, q.key))
							}),
							needsDisclosure && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AreaField, {
								label: "Disclosure (required)",
								rows: 4,
								placeholder: "Describe the interest or relationship and how independence will be maintained.",
								value: professional.independenceDisclosure,
								onChange: (v) => updateProfessional({ independenceDisclosure: v })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-2",
								children: professionalDeclarationItems.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "flex items-start gap-3 rounded-[14px] border border-border px-4 py-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
										className: "mt-0.5",
										checked: Boolean(professional.declarations[d.key]),
										onCheckedChange: (c) => setDecl(d.key, Boolean(c))
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-sm",
										children: d.label
									})]
								}, d.key))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
								title: "Review application",
								action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "ghost",
									size: "sm",
									onClick: () => setStep(0),
									children: "Edit from start"
								}),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
											label: "Full name",
											value: professional.fullName || "-"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
											label: "Email",
											value: professional.email || "-"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
											label: "Profession",
											value: professional.profession
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
											label: copy.yearsSectorReview,
											value: professional.yearsMining ? `${professional.yearsMining} yrs` : "-"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
											label: "Compliance experience",
											value: professional.yearsCompliance ? `${professional.yearsCompliance} yrs` : "-"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
											label: "Review expertise",
											value: professional.reviewCapabilities.join(", ") || "-"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
											label: "States covered",
											value: professional.statesCovered.join(", ") || "-"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
											label: "Site inspection",
											value: professional.availableForInspection ? "Available" : "Not available"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
											label: "Documents",
											value: `${documents.length} attached`
										})
									]
								})
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-7 flex flex-wrap gap-3",
				children: [step < steps.length - 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					size: "lg",
					disabled: step === 6 && missingDocuments.length > 0,
					onClick: () => setStep(step + 1),
					children: "Continue"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					size: "lg",
					disabled: !canSubmit,
					onClick: submit,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "mr-1 size-4" }), " Submit application"]
				}), step > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					size: "lg",
					variant: "ghost",
					onClick: () => setStep(step - 1),
					children: "Back"
				})]
			}),
			step === steps.length - 1 && !canSubmit && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-xs text-muted-foreground",
				children: "Answer all independence questions, provide any required disclosure and accept every confirmation to submit."
			})
		]
	});
}
var steps = [
	"Organisation Details",
	"Services & Testing Capability",
	"Laboratory Details",
	"Accreditation & Scope",
	"Testing Methods",
	"Equipment",
	"Key Personnel",
	"Sampling & Inspection Capability",
	"Documents",
	"Declaration",
	"Review"
];
var stepDescriptions = [
	"Legal identity of the organisation applying to operate on Beldium.",
	"Services you will offer through Beldium and the materials you support.",
	"An organisation can operate multiple laboratories. Each is verified separately.",
	"Accreditation held by your laboratories and the scope it covers.",
	"Methods your laboratories run. Only accredited methods unlock certificate issuance.",
	"Major equipment with calibration status. Calibration certificates are requested under Documents.",
	"Signatories, quality managers and lead analysts.",
	"Field capability for drawing, sealing and inspecting samples.",
	"Upload supporting evidence.",
	"Confirm the accuracy of your application and consent to verification.",
	"Check every section before submitting. You can jump back to edit any step."
];
var ORG_TYPE_OPTIONS = [SELECT_PLACEHOLDER, ...qualityOrganisationTypes.map((t) => t.label)];
var SEALING_OPTIONS = [SELECT_PLACEHOLDER, ...qualitySealingOptions];
var blankLaboratory = {
	name: "",
	location: "",
	registration_number: ""
};
var blankEquipment = {
	name: "",
	serial_number: "",
	calibration_date: ""
};
var blankPerson = {
	full_name: "",
	role: "",
	email: ""
};
/** The API stores a URL; people type a bare domain. */
function normaliseWebsite(value) {
	const trimmed = value.trim();
	if (!trimmed) return "";
	return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
}
var toggle$1 = (list, value) => list.includes(value) ? list.filter((v) => v !== value) : [...list, value];
function QualityOrgApplicationFlow() {
	const navigate = useNavigate();
	const { user } = useAuth();
	const accountName = user ? `${user.first_name} ${user.last_name}` : "";
	const queryClient = useQueryClient();
	const [step, setStep] = (0, import_react.useState)(0);
	const [saving, setSaving] = (0, import_react.useState)(false);
	/** Per-field messages, from this form's own checks or a rejected save. */
	const [fieldErrors, setFieldErrors] = (0, import_react.useState)({});
	const { organisation, application, applicationId, loading } = useApplicationContext();
	const createOrganisation = useCreateOrganisation();
	const createApplication = useCreateComplianceApplication();
	const submit = useSubmitApplication(applicationId);
	const documentUploads = useDocumentUploads(applicationId);
	const [org, setOrg] = (0, import_react.useState)({
		legal_name: "",
		trading_name: "",
		organisation_type: SELECT_PLACEHOLDER,
		registration_number: "",
		tax_identifier: "",
		registered_address: "",
		country: "",
		website: ""
	});
	const [services, setServices] = (0, import_react.useState)({
		capabilities: [],
		minerals: []
	});
	const [laboratories, setLaboratories] = (0, import_react.useState)([blankLaboratory]);
	const [accreditation, setAccreditation] = (0, import_react.useState)({
		accreditation_body: "",
		accreditation_number: "",
		accreditation_expiry: "",
		standard: "",
		accredited_scope: ""
	});
	const [methods, setMethods] = (0, import_react.useState)([]);
	const [equipment, setEquipment] = (0, import_react.useState)([blankEquipment]);
	const [personnel, setPersonnel] = (0, import_react.useState)([blankPerson]);
	const [sampling, setSampling] = (0, import_react.useState)({
		/** null until the applicant answers; laboratories that only test what they receive answer no. */
		offers_sampling: null,
		geographic_coverage: [],
		field_sampling_teams: "",
		tamper_evident_sealing: SELECT_PLACEHOLDER,
		sampling_procedure_summary: ""
	});
	const [declaration, setDeclaration] = (0, import_react.useState)(emptyQualityDeclaration);
	const [seeded, setSeeded] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (seeded || !application) return;
		const saved = application.quality_profile ?? {};
		if (saved.organisation) setOrg((s) => ({
			...s,
			...saved.organisation
		}));
		else if (organisation) setOrg((s) => ({
			...s,
			legal_name: organisation.name || s.legal_name,
			registration_number: organisation.registration_number || s.registration_number,
			tax_identifier: organisation.tax_identifier || s.tax_identifier,
			registered_address: organisation.address || s.registered_address,
			country: organisation.country || s.country,
			website: organisation.website || s.website
		}));
		if (saved.services) setServices(saved.services);
		if (saved.laboratories?.laboratories.length) setLaboratories(saved.laboratories.laboratories);
		if (saved.accreditation) setAccreditation(saved.accreditation);
		if (saved["testing-methods"]) setMethods(saved["testing-methods"].testing_methods);
		if (saved.equipment?.equipment.length) setEquipment(saved.equipment.equipment);
		if (saved.personnel?.personnel.length) setPersonnel(saved.personnel.personnel);
		if (saved.sampling) setSampling({
			...saved.sampling,
			offers_sampling: saved.sampling.offers_sampling ?? true,
			field_sampling_teams: String(saved.sampling.field_sampling_teams ?? ""),
			tamper_evident_sealing: saved.sampling.tamper_evident_sealing || "Select…"
		});
		if (saved.declaration) setDeclaration(saved.declaration);
		setSeeded(true);
	}, [
		application,
		organisation,
		seeded
	]);
	const registersAs = () => qualityOrganisationTypes.find((t) => t.label === org.organisation_type)?.registersAs ?? "compliance_partner";
	/**
	* The first step doubles as the bootstrap: an Organisation and its
	* application have to exist before any section can be written.
	*/
	const ensureApplication = async () => {
		if (application) return application;
		let organisationId = organisation?.id;
		if (!organisationId) organisationId = (await createOrganisation.mutateAsync({
			name: org.legal_name.trim(),
			organisation_type: registersAs(),
			registration_number: org.registration_number.trim(),
			tax_identifier: org.tax_identifier.trim(),
			website: normaliseWebsite(org.website),
			address: org.registered_address.trim(),
			country: org.country.trim()
		})).id;
		return createApplication.mutateAsync({
			organisation: organisationId,
			sector: "quality"
		});
	};
	const saveSection = async (id, section, data) => {
		const saved = await saveQualitySection(id, section, data);
		queryClient.setQueryData(queryKeys.application(saved.id), saved);
	};
	/** What this step is missing, by field name; empty when it can be saved. */
	const validateStep = () => {
		const errors = {};
		const need = (name, value, message = "This field is required.") => {
			if (!value.trim() || value === "Select…") errors[name] = message;
		};
		switch (step) {
			case 0:
				need("legal_name", org.legal_name);
				need("organisation_type", org.organisation_type, "Select an organisation type.");
				need("registration_number", org.registration_number);
				need("tax_identifier", org.tax_identifier);
				need("registered_address", org.registered_address);
				need("country", org.country);
				break;
			case 1:
				if (!services.capabilities.length) errors["capabilities"] = "Select at least one capability.";
				if (!services.minerals.length) errors["minerals"] = "Select at least one mineral or material.";
				break;
			case 3:
				need("accreditation_body", accreditation.accreditation_body);
				need("accreditation_number", accreditation.accreditation_number);
				need("accreditation_expiry", accreditation.accreditation_expiry);
				need("accredited_scope", accreditation.accredited_scope);
				break;
			case 4:
				if (!methods.length) errors["testing_methods"] = "Select at least one testing method.";
				break;
			case 7: {
				if (sampling.offers_sampling === null) {
					errors["offers_sampling"] = "Tell us whether you offer field sampling.";
					break;
				}
				if (!sampling.offers_sampling) break;
				if (!sampling.geographic_coverage.length) errors["geographic_coverage"] = "Select at least one region.";
				const teams = Number(sampling.field_sampling_teams);
				if (!sampling.field_sampling_teams.trim() || !Number.isInteger(teams) || teams < 0) errors["field_sampling_teams"] = "Enter a whole number.";
				need("tamper_evident_sealing", sampling.tamper_evident_sealing, "Select a sealing method.");
				break;
			}
			case 9: Object.assign(errors, validateQualityDeclaration(declaration, accountName, "your full name"));
		}
		return errors;
	};
	/** Persist the current step, and only advance once it has been accepted. */
	const saveStep = async () => {
		const missing = validateStep();
		if (Object.keys(missing).length) {
			setFieldErrors(missing);
			toast.error("Some entries need attention: see the highlighted fields.");
			return false;
		}
		setFieldErrors({});
		setSaving(true);
		try {
			if (step === 0) {
				const target = await ensureApplication();
				await saveSection(target.id, "quality-organisation", {
					legal_name: org.legal_name.trim(),
					trading_name: org.trading_name.trim(),
					organisation_type: org.organisation_type,
					registration_number: org.registration_number.trim(),
					tax_identifier: org.tax_identifier.trim(),
					registered_address: org.registered_address.trim(),
					country: org.country.trim(),
					website: normaliseWebsite(org.website)
				});
				return true;
			}
			if (step === 8 || step === 10) return true;
			if (!applicationId) {
				toast.error("Save the organisation details first.");
				return false;
			}
			switch (step) {
				case 1:
					await saveSection(applicationId, "quality-services", services);
					break;
				case 2:
					await saveSection(applicationId, "quality-laboratories", { laboratories: filledRows(laboratories) });
					break;
				case 3:
					await saveSection(applicationId, "quality-accreditation", {
						accreditation_body: accreditation.accreditation_body.trim(),
						accreditation_number: accreditation.accreditation_number.trim(),
						accreditation_expiry: accreditation.accreditation_expiry,
						standard: accreditation.standard.trim(),
						accredited_scope: accreditation.accredited_scope.trim()
					});
					break;
				case 4:
					await saveSection(applicationId, "quality-testing-methods", { testing_methods: methods });
					break;
				case 5:
					await saveSection(applicationId, "quality-equipment", { equipment: filledRows(equipment) });
					break;
				case 6:
					await saveSection(applicationId, "quality-personnel", { personnel: filledRows(personnel) });
					break;
				case 7:
					await saveSection(applicationId, "quality-sampling", sampling.offers_sampling ? {
						offers_sampling: true,
						geographic_coverage: sampling.geographic_coverage,
						field_sampling_teams: Number(sampling.field_sampling_teams),
						tamper_evident_sealing: sampling.tamper_evident_sealing,
						sampling_procedure_summary: sampling.sampling_procedure_summary.trim()
					} : {
						offers_sampling: false,
						geographic_coverage: [],
						field_sampling_teams: 0,
						tamper_evident_sealing: "",
						sampling_procedure_summary: ""
					});
					break;
				case 9: await saveSection(applicationId, "quality-declaration", {
					...declaration,
					signature: declaration.signature.trim()
				});
			}
			return true;
		} catch (error) {
			setFieldErrors(reportError(error, "That section could not be saved."));
			return false;
		} finally {
			setSaving(false);
		}
	};
	const advance = async () => {
		if (await saveStep()) setStep((s) => Math.min(s + 1, steps.length - 1));
	};
	/** Drop a field's message once the person starts fixing it. */
	const clearFieldError = (0, import_react.useCallback)((name) => {
		setFieldErrors((current) => {
			if (!(`data.${name}` in current) && !(name in current)) return current;
			const next = { ...current };
			delete next[`data.${name}`];
			delete next[name];
			return next;
		});
	}, []);
	const onSubmit = async () => {
		try {
			const result = await submit.mutateAsync();
			navigate({
				to: "/onboarding/submitted",
				search: { id: result.id }
			});
		} catch (error) {
			if (error instanceof ApiError && (error.code === "applicant_not_verified" || error.code === "documents_rejected" || error.code === "signatory_mismatch")) {
				toast.error(error.message);
				return;
			}
			setFieldErrors(reportError(error, "The application could not be submitted."));
		}
	};
	const onUpload = (documentType, title, file) => documentUploads.start(documentType, title, file);
	const documentsByType = (0, import_react.useMemo)(() => new Map((application?.documents ?? []).map((d) => [d.document_type, d])), [application?.documents]);
	const uploadedCount = qualityDocumentCatalogue.filter((d) => documentsByType.has(d.type)).length;
	const missingRequired = qualityDocumentCatalogue.filter((d) => d.required && !documentsByType.has(d.type));
	const progress = application?.progress;
	const rejectedDocuments = progress?.documents.rejected ?? [];
	const signatureMismatch = declaration.signature.trim() ? signatoryMismatch(declaration.signature, accountName, "your full name") : null;
	const blockedReason = progress?.blocking.includes("account") ? "Verify your email address before submitting." : rejectedDocuments.length ? `Replace the rejected ${rejectedDocuments.length > 1 ? "documents" : "document"} first.` : signatureMismatch ? `Sign the declaration again. ${signatureMismatch}` : null;
	if (loading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthShell, {
		eyebrow: "Organisation Application",
		title: "Loading your application",
		width: "lg",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-2 text-sm text-muted-foreground",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }), " Fetching what has already been saved…"]
		})
	});
	const editAction = (target) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
		variant: "ghost",
		size: "sm",
		onClick: () => setStep(target),
		children: "Edit section"
	});
	const rowsSummary = (rows) => rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "text-sm text-muted-foreground",
		children: "None added."
	}) : rows.map((row, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "text-sm font-medium",
		children: Object.values(row).filter(Boolean).join(" · ")
	}, index));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthShell, {
		eyebrow: `Organisation Application · Step ${step + 1} of ${steps.length}`,
		title: steps[step] ?? "",
		description: stepDescriptions[step] ?? "",
		width: "lg",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(FieldErrorProvider, {
			errors: fieldErrors,
			clear: clearFieldError,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProgressHeader, {
					step: step + 1,
					total: steps.length,
					onBack: () => step === 0 ? navigate({ to: "/onboarding/verify" }) : setStep(step - 1)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StepBar, {
					steps,
					current: step
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-7 space-y-5",
					children: [
						step === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-4 sm:grid-cols-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									name: "legal_name",
									label: required("Registered legal name"),
									value: org.legal_name,
									onChange: (v) => setOrg({
										...org,
										legal_name: v
									}),
									className: "sm:col-span-2"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									name: "trading_name",
									label: "Trading name",
									value: org.trading_name,
									onChange: (v) => setOrg({
										...org,
										trading_name: v
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectField, {
									name: "organisation_type",
									label: required("Organisation type"),
									value: org.organisation_type,
									onChange: (v) => setOrg({
										...org,
										organisation_type: v
									}),
									options: ORG_TYPE_OPTIONS
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									name: "registration_number",
									label: required("CAC / registration number"),
									placeholder: "RC-1234567",
									value: org.registration_number,
									onChange: (v) => setOrg({
										...org,
										registration_number: v
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									name: "tax_identifier",
									label: required("TIN"),
									placeholder: "12345678-0001",
									value: org.tax_identifier,
									onChange: (v) => setOrg({
										...org,
										tax_identifier: v
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									name: "registered_address",
									label: required("Registered address"),
									value: org.registered_address,
									onChange: (v) => setOrg({
										...org,
										registered_address: v
									}),
									className: "sm:col-span-2"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									name: "country",
									label: required("Country"),
									value: org.country,
									onChange: (v) => setOrg({
										...org,
										country: v
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									name: "website",
									label: "Website",
									value: org.website,
									onChange: (v) => setOrg({
										...org,
										website: v
									})
								})
							]
						}),
						step === 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-6",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChipToggleGroup, {
								label: required("Capabilities"),
								options: qualityCapabilityOptions,
								selected: services.capabilities,
								onToggle: (v) => {
									clearFieldError("capabilities");
									setServices({
										...services,
										capabilities: toggle$1(services.capabilities, v)
									});
								}
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldNote, { error: fieldErrors["capabilities"] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChipToggleGroup, {
								label: required("Minerals / materials supported"),
								options: qualityMineralOptions,
								selected: services.minerals,
								onToggle: (v) => {
									clearFieldError("minerals");
									setServices({
										...services,
										minerals: toggle$1(services.minerals, v)
									});
								}
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldNote, { error: fieldErrors["minerals"] })] })]
						}),
						step === 2 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RowsField, {
							label: "Laboratories",
							columns: [
								{
									key: "name",
									label: "Laboratory name",
									placeholder: "Jos Central Laboratory"
								},
								{
									key: "location",
									label: "Location",
									placeholder: "Jos, Plateau"
								},
								{
									key: "registration_number",
									label: "Laboratory registration number",
									placeholder: "LAB-NG-0412"
								}
							],
							rows: laboratories,
							onChange: setLaboratories,
							addLabel: "Add laboratory"
						}),
						step === 3 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-4 sm:grid-cols-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									name: "accreditation_body",
									label: required("Accreditation body"),
									placeholder: "NiNAS",
									value: accreditation.accreditation_body,
									onChange: (v) => setAccreditation({
										...accreditation,
										accreditation_body: v
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									name: "accreditation_number",
									label: required("Accreditation number"),
									value: accreditation.accreditation_number,
									onChange: (v) => setAccreditation({
										...accreditation,
										accreditation_number: v
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									name: "accreditation_expiry",
									label: required("Accreditation expiry"),
									type: "date",
									value: accreditation.accreditation_expiry,
									onChange: (v) => setAccreditation({
										...accreditation,
										accreditation_expiry: v
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									name: "standard",
									label: "Standard",
									placeholder: "ISO/IEC 17025:2017",
									value: accreditation.standard,
									onChange: (v) => setAccreditation({
										...accreditation,
										standard: v
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AreaField, {
									name: "accredited_scope",
									label: required("Accredited scope"),
									placeholder: "Au by FA-AAS in ores, 0.01–100 g/t...",
									rows: 4,
									value: accreditation.accredited_scope,
									onChange: (v) => setAccreditation({
										...accreditation,
										accredited_scope: v
									}),
									className: "sm:col-span-2"
								})
							]
						}),
						step === 4 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChipToggleGroup, {
							label: required("Testing methods"),
							options: qualityTestingMethodOptions,
							selected: methods,
							onToggle: (v) => {
								clearFieldError("testing_methods");
								setMethods(toggle$1(methods, v));
							}
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldNote, { error: fieldErrors["testing_methods"] })] }),
						step === 5 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RowsField, {
							label: "Equipment register",
							columns: [
								{
									key: "name",
									label: "Equipment",
									placeholder: "Agilent 5110 ICP-OES"
								},
								{
									key: "serial_number",
									label: "Serial number",
									placeholder: "MY21480012"
								},
								{
									key: "calibration_date",
									label: "Calibration date",
									type: "date"
								}
							],
							rows: equipment,
							onChange: setEquipment,
							addLabel: "Add equipment"
						}),
						step === 6 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RowsField, {
							label: "Key personnel",
							columns: [
								{
									key: "full_name",
									label: "Full name",
									placeholder: "Dr. Ngozi Eze"
								},
								{
									key: "role",
									label: "Role",
									placeholder: "Quality Manager"
								},
								{
									key: "email",
									label: "Email",
									placeholder: "ngozi@lab.ng",
									type: "email"
								}
							],
							rows: personnel,
							onChange: setPersonnel,
							addLabel: "Add person"
						}),
						step === 7 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-6",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YesNoField, {
									label: "Do you offer field sampling and site inspection services?",
									value: sampling.offers_sampling,
									onChange: (v) => {
										clearFieldError("offers_sampling");
										setSampling({
											...sampling,
											offers_sampling: v
										});
									}
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldNote, { error: fieldErrors["offers_sampling"] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-xs text-muted-foreground",
									children: "Answer no if your laboratory only tests samples that are delivered to it. You can skip the rest of this step."
								})
							] }), sampling.offers_sampling && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChipToggleGroup, {
									label: required("Geographic coverage"),
									options: qualityCoverageOptions,
									selected: sampling.geographic_coverage,
									onToggle: (v) => {
										clearFieldError("geographic_coverage");
										setSampling({
											...sampling,
											geographic_coverage: toggle$1(sampling.geographic_coverage, v)
										});
									}
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldNote, { error: fieldErrors["geographic_coverage"] })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid gap-4 sm:grid-cols-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
										name: "field_sampling_teams",
										label: required("Number of field sampling teams"),
										type: "number",
										value: sampling.field_sampling_teams,
										onChange: (v) => setSampling({
											...sampling,
											field_sampling_teams: v
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectField, {
										name: "tamper_evident_sealing",
										label: required("Tamper-evident sealing"),
										value: sampling.tamper_evident_sealing,
										onChange: (v) => setSampling({
											...sampling,
											tamper_evident_sealing: v
										}),
										options: SEALING_OPTIONS
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AreaField, {
									name: "sampling_procedure_summary",
									label: "Sampling procedure summary",
									rows: 4,
									value: sampling.sampling_procedure_summary,
									onChange: (v) => setSampling({
										...sampling,
										sampling_procedure_summary: v
									})
								})
							] })]
						}),
						step === 8 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted-foreground",
								children: "Uploading does not equal verification: each file is reviewed. After submission each moves to Under Review, then Verified, Information Required or Rejected."
							}), qualityDocumentCatalogue.map((item) => {
								const uploaded = documentsByType.get(item.type);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DocumentRow, {
									title: item.title,
									required: item.required,
									footer: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DocumentUploadStatus, {
										upload: documentUploads.uploads[item.type],
										onRetry: () => documentUploads.retry(item.type),
										onDismiss: () => documentUploads.dismiss(item.type)
									}),
									detail: uploaded ? [
										uploaded.original_name,
										DOCUMENT_STATUS_LABELS[uploaded.status],
										uploaded.review_notes
									].filter(Boolean).join(" · ") : "PDF, JPG, PNG or DOC up to 10 MB",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "file",
										className: "hidden",
										accept: ".pdf,.doc,.docx,.jpg,.jpeg,.png",
										onChange: (event) => {
											const file = event.target.files?.[0];
											event.target.value = "";
											if (file) onUpload(item.type, item.title, file);
										}
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex cursor-pointer items-center gap-1.5 rounded-[10px] border border-border px-3 py-1.5 text-xs font-medium hover:bg-muted",
										children: [documentUploads.isBusy(item.type) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-3.5 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "size-3.5" }), uploaded ? "Replace" : "Upload"]
									})] })
								}, item.type);
							})]
						}),
						step === 9 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QualityDeclarationFields, {
							value: declaration,
							onChange: (value) => {
								clearFieldError("declaration");
								setDeclaration(value);
							},
							error: fieldErrors["declaration"],
							fullName: accountName
						}),
						step === 10 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
									title: "Organisation Details",
									action: editAction(0),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
												label: "Registered legal name",
												value: org.legal_name
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
												label: "Trading name",
												value: org.trading_name
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
												label: "Organisation type",
												value: org.organisation_type === "Select…" ? "" : org.organisation_type
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
												label: "CAC / registration number",
												value: org.registration_number
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
												label: "TIN",
												value: org.tax_identifier
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
												label: "Registered address",
												value: org.registered_address
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
												label: "Country",
												value: org.country
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
												label: "Website",
												value: org.website
											})
										]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
									title: "Services & Testing Capability",
									action: editAction(1),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
											label: "Capabilities",
											value: services.capabilities.join(", ")
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
											label: "Minerals / materials supported",
											value: services.minerals.join(", ")
										})]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
									title: "Laboratory Details",
									action: editAction(2),
									children: rowsSummary(filledRows(laboratories))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
									title: "Accreditation & Scope",
									action: editAction(3),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
												label: "Accreditation body",
												value: accreditation.accreditation_body
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
												label: "Accreditation number",
												value: accreditation.accreditation_number
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
												label: "Accreditation expiry",
												value: accreditation.accreditation_expiry
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
												label: "Standard",
												value: accreditation.standard
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
												label: "Accredited scope",
												value: accreditation.accredited_scope
											})
										]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
									title: "Testing Methods",
									action: editAction(4),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
										label: "Testing methods",
										value: methods.join(", ")
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
									title: "Equipment",
									action: editAction(5),
									children: rowsSummary(filledRows(equipment))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
									title: "Key Personnel",
									action: editAction(6),
									children: rowsSummary(filledRows(personnel))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
									title: "Sampling & Inspection Capability",
									action: editAction(7),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
											label: "Offers field sampling",
											value: sampling.offers_sampling === null ? "" : sampling.offers_sampling ? "Yes" : "No, tests delivered samples only"
										}), sampling.offers_sampling && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
												label: "Geographic coverage",
												value: sampling.geographic_coverage.join(", ")
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
												label: "Number of field sampling teams",
												value: sampling.field_sampling_teams
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
												label: "Tamper-evident sealing",
												value: sampling.tamper_evident_sealing === "Select…" ? "" : sampling.tamper_evident_sealing
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
												label: "Sampling procedure summary",
												value: sampling.sampling_procedure_summary
											})
										] })]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
									title: "Documents",
									action: editAction(8),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
											label: "Documents",
											value: `${uploadedCount} document(s) uploaded`
										}), missingRequired.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
											label: d.title,
											value: "Not submitted"
										}, d.type))]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
									title: "Declaration",
									action: editAction(9),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
										label: "Declaration",
										value: declaration.signature ? `Signed by ${declaration.signature}` : ""
									})
								})
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-7 flex flex-wrap gap-3",
					children: [step < steps.length - 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "lg",
						disabled: saving,
						onClick: () => void advance(),
						children: saving ? "Saving…" : "Save and continue"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						size: "lg",
						disabled: submit.isPending || blockedReason !== null,
						title: blockedReason ?? void 0,
						onClick: () => void onSubmit(),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "mr-1 size-4" }),
							" ",
							submit.isPending ? "Submitting…" : "Submit application"
						]
					}), step > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "lg",
						variant: "ghost",
						onClick: () => setStep(step - 1),
						children: "Back"
					})]
				}),
				step === steps.length - 1 && blockedReason && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-xs text-muted-foreground",
					children: blockedReason
				})
			]
		})
	});
}
var baseSteps = (join, capability, experience) => [
	join,
	"Personal Details",
	"Qualifications",
	"Certifications",
	capability,
	experience,
	"Documents",
	"Declaration"
];
var baseDescriptions = (join, capability, experience) => [
	join,
	"Your identity as it appears on official documents.",
	"Academic and professional qualifications relevant to quality and control work.",
	"Professional certifications, licences or accreditations you currently hold.",
	capability,
	experience,
	"Upload supporting evidence.",
	"Confirm the accuracy of your application and consent to verification."
];
var ROLE_FLOWS = {
	officer: {
		apiRole: "officer_inspector",
		membershipRole: "inspector",
		title: "Quality & Control Officer / Inspector",
		capabilityLabel: "Capabilities",
		capabilityError: "Select at least one capability.",
		capabilityOptions: qualityOfficerCapabilityOptions,
		documents: qualityOfficerDocumentCatalogue,
		steps: baseSteps("Find / Join Organisation", "Sampling / Inspection Capability", "Experience"),
		descriptions: baseDescriptions("Request membership of the Q&C organisation you work for.", "What you are competent to do in the field.", "Relevant professional history.")
	},
	analyst: {
		apiRole: "laboratory_analyst",
		membershipRole: "analyst",
		title: "Laboratory Analyst",
		capabilityLabel: "Testing methods",
		capabilityError: "Select at least one testing method.",
		capabilityOptions: qualityTestingMethodOptions,
		documents: qualityAnalystDocumentCatalogue,
		steps: baseSteps("Find / Join Laboratory", "Testing Methods & Materials", "Laboratory Experience"),
		descriptions: baseDescriptions("Request membership of the laboratory where you work.", "Methods you are trained to run and the materials you have analysed.", "Your bench experience.")
	}
};
var blankQualification = {
	qualification: "",
	institution: "",
	year: ""
};
var blankCertification = {
	name: "",
	certificate_number: "",
	expiry: ""
};
var toggle = (list, value) => list.includes(value) ? list.filter((v) => v !== value) : [...list, value];
function QualityProfessionalApplicationFlow() {
	const navigate = useNavigate();
	const { account, role } = useOnboarding();
	const flow = ROLE_FLOWS[role === "laboratory-analyst" ? "analyst" : "officer"];
	const { steps, descriptions: stepDescriptions, title: ROLE_TITLE, documents: documentCatalogue } = flow;
	const { status: authStatus } = useAuth();
	const signedIn = authStatus === "authenticated";
	const [step, setStep] = (0, import_react.useState)(0);
	const [submitting, setSubmitting] = (0, import_react.useState)(false);
	const [fieldErrors, setFieldErrors] = (0, import_react.useState)({});
	const [query, setQuery] = (0, import_react.useState)("");
	const [search, setSearch] = (0, import_react.useState)("");
	const [organisationId, setOrganisationId] = (0, import_react.useState)(null);
	const [personal, setPersonal] = (0, import_react.useState)({
		full_legal_name: account.fullName,
		date_of_birth: "",
		national_id: "",
		job_title: account.jobTitle,
		base_city: ""
	});
	const [qualifications, setQualifications] = (0, import_react.useState)([blankQualification]);
	const [certifications, setCertifications] = (0, import_react.useState)([blankCertification]);
	const [capability, setCapability] = (0, import_react.useState)({
		capabilities: [],
		minerals: []
	});
	const [experience, setExperience] = (0, import_react.useState)({
		years_experience: "",
		previous_employer: "",
		summary: ""
	});
	/** Held here until submission: there is no record to attach a file to before then. */
	const [files, setFiles] = (0, import_react.useState)({});
	const [declaration, setDeclaration] = (0, import_react.useState)(emptyQualityDeclaration);
	(0, import_react.useEffect)(() => {
		const timer = setTimeout(() => setSearch(query.trim()), 300);
		return () => clearTimeout(timer);
	}, [query]);
	const directory = useOrganisationDirectory({
		search,
		page_size: 25
	}, { enabled: signedIn });
	const createJoinRequest = useCreateJoinRequest();
	const organisations = directory.data?.results ?? [];
	const clearFieldError = (0, import_react.useCallback)((name) => {
		setFieldErrors((current) => {
			if (!(name in current)) return current;
			const next = { ...current };
			delete next[name];
			return next;
		});
	}, []);
	/** What this step is missing, by field name; empty when it can move on. */
	const validateStep = () => {
		const errors = {};
		const need = (name, value) => {
			if (!value.trim()) errors[name] = "This field is required.";
		};
		switch (step) {
			case 0:
				if (!organisationId) errors["organisation"] = "Select the organisation you work for.";
				break;
			case 1:
				need("full_legal_name", personal.full_legal_name);
				need("date_of_birth", personal.date_of_birth);
				need("national_id", personal.national_id);
				need("job_title", personal.job_title);
				break;
			case 4:
				if (!capability.capabilities.length) errors["capabilities"] = flow.capabilityError;
				if (!capability.minerals.length) errors["minerals"] = "Select at least one mineral or material.";
				break;
			case 5: {
				const years = Number(experience.years_experience);
				if (!experience.years_experience.trim() || !Number.isInteger(years) || years < 0) errors["years_experience"] = "Enter a whole number.";
				need("summary", experience.summary);
				break;
			}
			case 6:
				for (const item of documentCatalogue) if (item.required && !files[item.type]) errors[item.type] = "This document is required.";
				break;
			case 7: Object.assign(errors, validateQualityDeclaration(declaration, personal.full_legal_name, "your full legal name"));
		}
		return errors;
	};
	const stepIsValid = () => {
		const missing = validateStep();
		setFieldErrors(missing);
		if (Object.keys(missing).length === 0) return true;
		toast.error("Some entries need attention: see the highlighted fields.");
		return false;
	};
	const onSubmit = async () => {
		if (!stepIsValid() || !organisationId) return;
		setSubmitting(true);
		try {
			const application = await submitQualityProfessionalApplication({
				organisation: organisationId,
				role: flow.apiRole,
				personal: {
					full_legal_name: personal.full_legal_name.trim(),
					date_of_birth: personal.date_of_birth,
					national_id: personal.national_id.trim(),
					job_title: personal.job_title.trim(),
					base_city: personal.base_city.trim()
				},
				qualifications: filledRows(qualifications),
				certifications: filledRows(certifications),
				capability,
				experience: {
					years_experience: Number(experience.years_experience),
					previous_employer: experience.previous_employer.trim(),
					summary: experience.summary.trim()
				},
				declaration: {
					...declaration,
					signature: declaration.signature.trim()
				}
			}, files);
			try {
				await createJoinRequest.mutateAsync({
					organisation: organisationId,
					requested_role: flow.membershipRole,
					justification: `${ROLE_TITLE} application ${application.reference}: ${personal.job_title.trim()}.`
				});
			} catch (error) {
				toast.warning(error instanceof ApiError ? `Application submitted, but the membership request was not sent: ${error.message}` : "Application submitted, but the membership request was not sent.");
			}
			navigate({
				to: "/onboarding/submitted",
				search: { reference: application.reference }
			});
		} catch (error) {
			const reported = reportError(error, "The application could not be submitted.");
			setFieldErrors(Object.fromEntries(Object.entries(reported).map(([path, message]) => [path.split(".").pop() ?? path, message])));
		} finally {
			setSubmitting(false);
		}
	};
	if (!signedIn) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthShell, {
		eyebrow: "Professional Application",
		title: ROLE_TITLE,
		description: "Verify your email address first: searching the Beldium register and applying both need a signed-in account.",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				size: "lg",
				onClick: () => navigate({ to: "/onboarding/verify" }),
				children: authStatus === "loading" ? "Checking your session…" : "Verify your email"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				size: "lg",
				variant: "ghost",
				onClick: () => navigate({ to: "/signin" }),
				children: "Sign in"
			})]
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthShell, {
		eyebrow: `Professional Application · ${ROLE_TITLE} · Step ${step + 1} of ${steps.length}`,
		title: steps[step] ?? "",
		description: stepDescriptions[step] ?? "",
		width: "lg",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(FieldErrorProvider, {
			errors: fieldErrors,
			clear: clearFieldError,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProgressHeader, {
					step: step + 1,
					total: steps.length,
					onBack: () => step === 0 ? navigate({ to: "/onboarding/verify" }) : setStep(step - 1)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StepBar, {
					steps,
					current: step
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-7 space-y-5",
					children: [
						step === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "orgsearch",
									children: "Search organisation"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "orgsearch",
										className: "pl-9",
										value: query,
										onChange: (e) => setQuery(e.target.value),
										placeholder: "Name, city or type"
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-4 space-y-3",
								children: [
									directory.isPending && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "rounded-[18px] border border-dashed border-border p-6 text-center text-sm text-muted-foreground",
										children: "Loading the register…"
									}),
									directory.isError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "rounded-[18px] border border-dashed border-danger/50 p-6 text-center text-sm text-danger",
										children: directory.error instanceof ApiError ? directory.error.message : "The register could not be loaded."
									}),
									organisations.map((organisation) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OptionCard, {
										active: organisationId === organisation.id,
										title: organisation.name,
										description: [
											ORGANISATION_TYPE_LABELS[organisation.organisation_type],
											[organisation.state, organisation.country].filter(Boolean).join(", "),
											organisation.verification_status.replaceAll("_", " ")
										].filter(Boolean).join(" · "),
										onClick: () => {
											clearFieldError("organisation");
											setOrganisationId(organisation.id);
										}
									}, organisation.id)),
									directory.isSuccess && organisations.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "rounded-[18px] border border-dashed border-border p-6 text-center text-sm text-muted-foreground",
										children: search ? "No verified organisation matches that search." : "No verified organisations yet."
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldNote, { error: fieldErrors["organisation"] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-4 text-xs text-muted-foreground",
								children: "Your membership request is sent to the organisation administrator alongside this application."
							})
						] }),
						step === 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-4 sm:grid-cols-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									name: "full_legal_name",
									label: required("Full legal name"),
									value: personal.full_legal_name,
									onChange: (v) => setPersonal({
										...personal,
										full_legal_name: v
									}),
									className: "sm:col-span-2"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									name: "date_of_birth",
									label: required("Date of birth"),
									type: "date",
									value: personal.date_of_birth,
									onChange: (v) => setPersonal({
										...personal,
										date_of_birth: v
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									name: "national_id",
									label: required("National ID (NIN)"),
									value: personal.national_id,
									onChange: (v) => setPersonal({
										...personal,
										national_id: v
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									name: "job_title",
									label: required("Job title"),
									value: personal.job_title,
									onChange: (v) => setPersonal({
										...personal,
										job_title: v
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									name: "base_city",
									label: "Base city",
									value: personal.base_city,
									onChange: (v) => setPersonal({
										...personal,
										base_city: v
									})
								})
							]
						}),
						step === 2 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RowsField, {
							label: "Qualifications",
							columns: [
								{
									key: "qualification",
									label: "Qualification"
								},
								{
									key: "institution",
									label: "Institution"
								},
								{
									key: "year",
									label: "Year"
								}
							],
							rows: qualifications,
							onChange: setQualifications,
							addLabel: "Add qualification"
						}),
						step === 3 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RowsField, {
							label: "Certifications",
							columns: [
								{
									key: "name",
									label: "Certification",
									placeholder: "ISO 17025 Internal Auditor"
								},
								{
									key: "certificate_number",
									label: "Certificate number",
									placeholder: "CERT-88213"
								},
								{
									key: "expiry",
									label: "Expiry date",
									type: "date"
								}
							],
							rows: certifications,
							onChange: setCertifications,
							addLabel: "Add certification"
						}),
						step === 4 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-6",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChipToggleGroup, {
								label: required(flow.capabilityLabel),
								options: [...flow.capabilityOptions],
								selected: capability.capabilities,
								onToggle: (v) => {
									clearFieldError("capabilities");
									setCapability({
										...capability,
										capabilities: toggle(capability.capabilities, v)
									});
								}
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldNote, { error: fieldErrors["capabilities"] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChipToggleGroup, {
								label: required("Minerals / materials"),
								options: qualityMineralOptions,
								selected: capability.minerals,
								onToggle: (v) => {
									clearFieldError("minerals");
									setCapability({
										...capability,
										minerals: toggle(capability.minerals, v)
									});
								}
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldNote, { error: fieldErrors["minerals"] })] })]
						}),
						step === 5 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-4 sm:grid-cols-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									name: "years_experience",
									label: required("Years of experience"),
									type: "number",
									value: experience.years_experience,
									onChange: (v) => setExperience({
										...experience,
										years_experience: v
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									name: "previous_employer",
									label: "Previous employer",
									value: experience.previous_employer,
									onChange: (v) => setExperience({
										...experience,
										previous_employer: v
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AreaField, {
									name: "summary",
									label: required("Experience summary"),
									rows: 4,
									value: experience.summary,
									onChange: (v) => setExperience({
										...experience,
										summary: v
									}),
									className: "sm:col-span-2"
								})
							]
						}),
						step === 6 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted-foreground",
								children: "Uploading does not equal verification: each file is reviewed. After submission each moves to Under Review, then Verified, Information Required or Rejected."
							}), documentCatalogue.map((item) => {
								const file = files[item.type];
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DocumentRow, {
									title: item.title,
									required: item.required,
									detail: file ? `${file.name} · ${Math.max(1, Math.round(file.size / 1024))} KB · Uploaded` : "PDF, JPG, PNG or DOC up to 10 MB",
									children: [file && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										type: "button",
										variant: "ghost",
										size: "sm",
										onClick: () => setFiles((current) => {
											const next = { ...current };
											delete next[item.type];
											return next;
										}),
										children: "Remove"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "file",
										className: "hidden",
										accept: ".pdf,.doc,.docx,.jpg,.jpeg,.png",
										onChange: (event) => {
											const picked = event.target.files?.[0];
											event.target.value = "";
											if (!picked) return;
											if (picked.size > 10485760) {
												toast.error("File too large; the maximum size is 10 MB.");
												return;
											}
											clearFieldError(item.type);
											setFiles((current) => ({
												...current,
												[item.type]: picked
											}));
										}
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex cursor-pointer items-center gap-1.5 rounded-[10px] border border-border px-3 py-1.5 text-xs font-medium hover:bg-muted",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "size-3.5" }), file ? "Replace" : "Upload"]
									})] })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldNote, { error: fieldErrors[item.type] })] }, item.type);
							})]
						}),
						step === 7 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QualityDeclarationFields, {
							value: declaration,
							onChange: (value) => {
								clearFieldError("declaration");
								setDeclaration(value);
							},
							error: fieldErrors["declaration"],
							fullName: personal.full_legal_name
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-7 flex flex-wrap gap-3",
					children: [step < steps.length - 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "lg",
						onClick: () => {
							if (stepIsValid()) setStep(step + 1);
						},
						children: "Continue"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						size: "lg",
						disabled: submitting,
						onClick: () => void onSubmit(),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "mr-1 size-4" }),
							" ",
							submitting ? "Submitting…" : "Submit application"
						]
					}), step > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "lg",
						variant: "ghost",
						onClick: () => setStep(step - 1),
						children: "Back"
					})]
				})
			]
		})
	});
}
function ApplicationPage() {
	const { role, sector } = useOnboarding();
	const { step, flow } = Route.useSearch();
	if (flow === "logistics-company" || role === "logistics-company") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogisticsCompanyGate, {
		fromLink: flow === "logistics-company",
		startAtDocuments: step === "documents"
	});
	if (role === "independent") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProfessionalApplicationFlow, {});
	if (role === "regulator-org") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RegulatorAccessRequest, {});
	if (role === "regulator-officer") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RegulatorApplicationFlow, {});
	if (role === "participant") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ParticipantApplicationFlow, {});
	if (sector === "quality") {
		if (role === "compliance-officer" || role === "laboratory-analyst") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QualityProfessionalApplicationFlow, {});
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QualityOrgApplicationFlow, {});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OrgApplicationFlow, { startAtDocuments: step === "documents" });
}
/**
* The haulage company form is only for haulage companies. An account that
* already holds a compliance application on another kind of organisation (a
* compliance firm, however it got here) goes to its onboarding dashboard, or
* to its own application when it came from there to update it.
*/
function LogisticsCompanyGate({ fromLink, startAtDocuments }) {
	const { organisation, application, loading } = useApplicationContext();
	if (loading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthShell, {
		eyebrow: "Logistics Application",
		title: "Loading your application",
		width: "lg",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "flex items-center gap-2 text-sm text-muted-foreground",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }), " Reading what you have saved so far."]
		})
	});
	if (application && organisation?.organisation_type !== "logistics_company") return fromLink ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navigate, {
		to: "/onboarding/dashboard",
		replace: true
	}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OrgApplicationFlow, { startAtDocuments });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogisticsCompanyApplicationFlow, {});
}
//#endregion
export { ApplicationPage as component };
