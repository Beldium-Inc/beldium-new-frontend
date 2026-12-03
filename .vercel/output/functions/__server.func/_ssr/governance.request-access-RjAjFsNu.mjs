import { i as __toESM } from "../_runtime.mjs";
import { n as COMPLIANCE_VERTICALS } from "./verticals-qj1aJwpj.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as useSignOut } from "./sign-out-CsvLx1AH.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { t as BeldiumLogo } from "./beldium-logo-Ct9i_Opf.mjs";
import { fn as Check } from "../_libs/lucide-react.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { R as useGovernanceMe, l as errorMessage, n as Field, q as useRequestGovernanceAccess } from "./ui-ndn5eUQo.mjs";
import { t as Checkbox } from "./checkbox-kt6FvQcE.mjs";
import { t as AccountGate } from "./account-gate-BFTdr0rM.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/governance.request-access-RjAjFsNu.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var SCOPES = [
	"Policy Development",
	"Regulatory Impact Assessment",
	"Risk Management",
	"Institutional Oversight",
	"ESG",
	"Internal Controls",
	"Compliance Intelligence",
	"Executive Reporting",
	...COMPLIANCE_VERTICALS.map((v) => v.name.replace(/ Compliance$/, ""))
];
var STEPS = [
	{
		title: "Professional identity",
		fields: [
			["phone", "Phone number"],
			["country", "Country"],
			["state", "State"],
			["job_title", "Job title"],
			["department", "Department"]
		]
	},
	{
		title: "Organisation",
		fields: [
			["organisation", "Organisation name"],
			["organisation_type", "Organisation type"],
			["registration_number", "Registration number"],
			["registered_address", "Registered address"],
			["website", "Website"],
			["authorised_representative", "Authorised representative"]
		]
	},
	{
		title: "Qualifications",
		fields: [
			["highest_qualification", "Highest qualification"],
			["specialisation", "Area of specialisation"],
			["certifications", "Professional certifications"],
			["years_experience", "Years of experience"],
			["membership", "Professional membership"],
			["previous_responsibilities", "Previous governance responsibilities"]
		]
	},
	{
		title: "Governance scope",
		fields: []
	},
	{
		title: "Declarations",
		fields: []
	},
	{
		title: "Review & submit",
		fields: []
	}
];
var REQUIRED = /* @__PURE__ */ new Set([
	"organisation",
	"job_title",
	"country"
]);
var DECLARATIONS = [
	["conflict_of_interest", "I have declared any conflict of interest relevant to this role."],
	["confidentiality", "I will keep governance records confidential and within my clearance."],
	["code_of_conduct", "I accept the Beldium governance code of conduct."]
];
function RequestAccessPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-4xl p-6 md:p-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-6 flex items-center gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BeldiumLogo, { className: "size-11" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "font-display font-semibold",
					children: "Beldium"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-xs text-muted-foreground",
					children: "Governance & Risk"
				})] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-3xl font-semibold",
				children: "Request governance access"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 max-w-2xl text-sm text-muted-foreground",
				children: "A request asks for an analyst, reviewer or viewer seat. A Super Administrator reviews it; executive and administrator roles are by invitation only."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccountGate, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RequestForm, {}) })
			})
		]
	});
}
function RequestForm() {
	const me = useGovernanceMe();
	const submit = useRequestGovernanceAccess();
	const signOut = useSignOut();
	const [step, setStep] = (0, import_react.useState)(0);
	const [profile, setProfile] = (0, import_react.useState)({});
	const [scope, setScope] = (0, import_react.useState)([]);
	const [role, setRole] = (0, import_react.useState)("analyst");
	const [declarations, setDeclarations] = (0, import_react.useState)({
		conflict_of_interest: false,
		confidentiality: false,
		code_of_conduct: false
	});
	if (me.isPending) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "text-sm text-muted-foreground",
		children: "Loading…"
	});
	if (me.data && me.data.status !== "none" && me.data.status !== "declined") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "max-w-md rounded-xl border bg-card p-8 text-center shadow-card",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mx-auto grid h-12 w-12 place-items-center rounded-full bg-success/15 text-success",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-4 font-display text-2xl font-semibold",
				children: me.data.status === "pending" ? "Request submitted" : me.data.status === "active" ? "You already have access" : "Access suspended"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-muted-foreground",
				children: me.data.status === "pending" ? "A Super Administrator will review it. Sign in to Governance & Risk once it is approved." : me.data.status === "active" ? "Sign in under Governance & Risk to open the workspace." : "Ask a Super Administrator to restore your access."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 flex justify-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/signin",
						children: "Go to sign in"
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "outline",
					onClick: signOut,
					children: "Sign out"
				})]
			})
		]
	});
	const current = STEPS[step];
	const missing = [...REQUIRED].filter((k) => !profile[k]?.trim());
	const allDeclared = Object.values(declarations).every(Boolean);
	const send = () => {
		if (missing.length) {
			toast.error("Fill in your organisation, job title and country first.");
			return;
		}
		submit.mutate({
			organisation: profile["organisation"] ?? "",
			job_title: profile["job_title"] ?? "",
			requested_role: role,
			profile,
			scope,
			declarations
		}, {
			onSuccess: () => toast.success("Access request submitted"),
			onError: (e) => toast.error(errorMessage(e))
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
			className: "grid grid-cols-3 gap-2 sm:grid-cols-6",
			children: STEPS.map((s, n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "text-xs",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `h-1.5 rounded-full ${n <= step ? "bg-primary" : "bg-border"}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: `mt-2 ${n === step ? "font-medium text-foreground" : "text-muted-foreground"}`,
					children: [
						n + 1,
						". ",
						s.title
					]
				})]
			}, s.title))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-8 rounded-xl border bg-card p-6 shadow-card",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mb-5 font-display text-xl font-semibold",
					children: current.title
				}),
				current.fields.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-4 md:grid-cols-2",
					children: current.fields.map(([key, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: REQUIRED.has(key) ? `${label} (required)` : label,
						htmlFor: `ra-${key}`,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: `ra-${key}`,
							value: profile[key] ?? "",
							maxLength: key.includes("address") || key.includes("responsibilities") ? 2e3 : 255,
							onChange: (e) => setProfile((p) => ({
								...p,
								[key]: e.target.value
							}))
						})
					}, key))
				}),
				step === 3 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Seat requested",
						htmlFor: "ra-role",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							id: "ra-role",
							className: `h-9 w-full rounded-md border border-input bg-background px-3 text-sm shadow-xs focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none max-w-sm`,
							value: role,
							onChange: (e) => setRole(e.target.value),
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "analyst",
									children: "Governance Analyst"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "reviewer",
									children: "Institutional Reviewer"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "viewer",
									children: "Oversight Viewer"
								})
							]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid gap-2 md:grid-cols-3",
						children: SCOPES.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex items-center gap-2 rounded-md border p-2.5 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
								checked: scope.includes(c),
								onCheckedChange: (v) => setScope((s) => v ? [...s, c] : s.filter((x) => x !== c))
							}), c]
						}, c))
					})]
				}),
				step === 4 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-3",
					children: [DECLARATIONS.map(([key, text]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "flex items-start gap-2 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
							className: "mt-0.5",
							checked: declarations[key],
							onCheckedChange: (v) => setDeclarations((d) => ({
								...d,
								[key]: Boolean(v)
							}))
						}), text]
					}, key)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: "Supporting credentials are requested by the reviewing administrator if needed, and filed on Documents & Reports once you have access."
					})]
				}),
				step === 5 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-3",
					children: STEPS.slice(0, 5).map((s, n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between rounded-md border p-3 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							n + 1,
							". ",
							s.title,
							n === 1 && missing.includes("organisation") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "ml-2 text-destructive",
								children: "Organisation missing"
							}),
							n === 0 && (missing.includes("job_title") || missing.includes("country")) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "ml-2 text-destructive",
								children: "Job title and country needed"
							}),
							n === 4 && !allDeclared && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "ml-2 text-destructive",
								children: "All declarations needed"
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "text-link hover:underline",
							onClick: () => setStep(n),
							children: "Edit"
						})]
					}, s.title))
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-6 flex justify-between",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "outline",
				disabled: step === 0,
				onClick: () => setStep(step - 1),
				children: "Back"
			}), step < STEPS.length - 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				onClick: () => setStep(step + 1),
				children: "Continue"
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				disabled: submit.isPending || !allDeclared || missing.length > 0,
				onClick: send,
				children: submit.isPending ? "Submitting…" : "Submit request"
			})]
		})
	] });
}
//#endregion
export { RequestAccessPage as component };
