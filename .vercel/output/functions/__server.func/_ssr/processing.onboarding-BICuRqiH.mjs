import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { C as ShieldCheck, d as TriangleAlert, fn as Check, jt as FileStack, ln as ChevronRight, mt as Info, st as LoaderCircle } from "../_libs/lucide-react.mjs";
import { _ as useAppState, a as Panel, i as PageHeader, o as PanelHeader, r as PROCESSING_TYPES, s as Pill, u as SECTIONS } from "./store-CaqYDyqU.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/processing.onboarding-BICuRqiH.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var BASE_REQUIREMENTS = [
	"CAC Certificate of Incorporation and current Status Report",
	"FIRS Tax Identification Number (TIN) and Tax Clearance Certificate",
	"Mineral Processing Licence or equivalent authorisation",
	"Certificate of Occupancy or registered lease for the site",
	"Site layout and process flow drawing",
	"Environmental Management Plan",
	"HSE policy, PPE register and emergency response plan",
	"Equipment asset register and calibration certificates",
	"Standard operating procedures and batch traceability method",
	"Waste stream register and licensed handler contract"
];
function OnboardingPage() {
	const { startApplication } = useAppState();
	const [step, setStep] = import_react.useState(0);
	const [creating, setCreating] = import_react.useState(false);
	const [created, setCreated] = import_react.useState(null);
	const [failure, setFailure] = import_react.useState(null);
	const [type, setType] = import_react.useState(null);
	const [form, setForm] = import_react.useState({
		company: "",
		rc: "",
		tin: "",
		state: "",
		lga: "",
		facility: "",
		capacity: ""
	});
	const meta = PROCESSING_TYPES.find((p) => p.key === type);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			eyebrow: "Applicant onboarding",
			title: "Start a processing compliance application",
			description: "The evidence pack is assembled conditionally: the processing type selected determines which additional regulatory, environmental and safety requirements are surfaced."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex flex-wrap gap-2",
			children: [
				"Processing type",
				"Company & site",
				"Requirements",
				"Submit"
			].map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				onClick: () => setStep(i),
				className: cn("flex items-center gap-2 rounded-2xl border px-4 py-2.5 text-xs font-medium", i === step ? "border-primary bg-primary text-primary-foreground" : i < step ? "border-success bg-success/40 text-success-foreground" : "border-border bg-card text-muted-foreground"),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "flex size-5 items-center justify-center rounded-full border border-current text-[10px]",
					children: i < step ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-3" }) : i + 1
				}), s]
			}, s))
		}),
		step === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelHeader, {
				title: "What type of processing does the facility perform?",
				subtitle: "This drives the conditional requirement set",
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileStack, { className: "size-4" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-3 p-5 md:grid-cols-2",
				children: PROCESSING_TYPES.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					onClick: () => setType(p.key),
					className: cn("rounded-2xl border p-4 text-left transition-all", type === p.key ? "border-primary bg-accent" : "border-border hover:border-ring"),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-semibold",
								children: p.label
							}), type === p.key ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-4 text-primary" }) : null]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-xs text-muted-foreground",
							children: p.blurb
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-2 text-[11px] text-muted-foreground",
							children: [
								"Adds ",
								p.extra.length,
								" conditional requirement",
								p.extra.length > 1 ? "s" : ""
							]
						})
					]
				}, p.key))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex justify-end border-t border-border px-5 py-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					disabled: !type,
					onClick: () => setStep(1),
					className: "flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-xs font-medium text-primary-foreground disabled:opacity-40",
					children: ["Continue ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "size-3.5" })]
				})
			})
		] }) : null,
		step === 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelHeader, {
				title: "Corporate identity and site",
				subtitle: "CAC, FIRS and location details"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 p-5 sm:grid-cols-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						label: "Registered company name",
						v: form.company,
						set: (v) => setForm({
							...form,
							company: v
						}),
						ph: "e.g. Ilesa Mineral Processing Ltd"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						label: "CAC RC number",
						v: form.rc,
						set: (v) => setForm({
							...form,
							rc: v
						}),
						ph: "RC 1428907"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						label: "Tax Identification Number (TIN)",
						v: form.tin,
						set: (v) => setForm({
							...form,
							tin: v
						}),
						ph: "20418833-0001"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						label: "Facility name",
						v: form.facility,
						set: (v) => setForm({
							...form,
							facility: v
						}),
						ph: "Ilesa Refining Plant A"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						label: "State",
						v: form.state,
						set: (v) => setForm({
							...form,
							state: v
						}),
						ph: "Osun"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						label: "Local Government Area (LGA)",
						v: form.lga,
						set: (v) => setForm({
							...form,
							lga: v
						}),
						ph: "Ilesa East"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						label: "Installed capacity",
						v: form.capacity,
						set: (v) => setForm({
							...form,
							capacity: v
						}),
						ph: "180 t/month"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex justify-between border-t border-border px-5 py-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: () => setStep(0),
					className: "rounded-xl border border-border px-4 py-2 text-xs",
					children: "Back"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: () => setStep(2),
					className: "rounded-xl bg-primary px-4 py-2 text-xs font-medium text-primary-foreground",
					children: "Continue"
				})]
			})
		] }) : null,
		step === 2 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-6 lg:grid-cols-[1.2fr_1fr]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelHeader, {
				title: "Standard evidence pack",
				subtitle: "Required of every processing applicant"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "divide-y divide-border",
				children: BASE_REQUIREMENTS.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex items-start gap-3 px-5 py-3 text-xs",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "mt-0.5 flex size-4 shrink-0 items-center justify-center rounded border border-border" }), r]
				}, r))
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
						className: "border-warning/50",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelHeader, {
								title: "Conditional requirements",
								subtitle: meta ? `Triggered by: ${meta.label}` : "Select a processing type",
								icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "size-4" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "divide-y divide-border",
								children: (meta?.extra ?? []).map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex items-start gap-3 px-5 py-3 text-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "mt-0.5 flex size-4 shrink-0 items-center justify-center rounded border border-warning" }), r]
								}, r))
							}),
							type === "chemical_refining" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mx-5 mb-4 rounded-xl bg-warning/20 px-3 py-2 text-[11px] text-warning-foreground",
								children: "Chemical processing and refining attracts an elevated inherent risk weighting and a mandatory pre-approval physical inspection."
							}) : null
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelHeader, {
						title: "Sections in the application",
						subtitle: "Reviewed independently"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-wrap gap-1.5 p-5",
						children: SECTIONS.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
							tone: "info",
							children: s.short
						}, s.key))
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setStep(1),
							className: "rounded-xl border border-border px-4 py-2 text-xs",
							children: "Back"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => {
								if (!type) return;
								setCreating(true);
								setFailure(null);
								startApplication({
									company: form.company.trim(),
									processing_type: type,
									rc_number: form.rc.trim(),
									tin: form.tin.trim(),
									state: form.state.trim(),
									lga: form.lga.trim(),
									facility_name: form.facility.trim(),
									capacity: form.capacity.trim()
								}).then((reference) => {
									setCreated(reference);
									setStep(3);
								}).catch((cause) => setFailure(cause.message)).finally(() => setCreating(false));
							},
							disabled: creating || !type || form.company.trim() === "",
							className: "inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-xs font-medium text-primary-foreground disabled:opacity-40",
							children: [creating ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-3.5 animate-spin" }) : null, "Create application"]
						})]
					})
				]
			})]
		}) : null,
		failure ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
			className: "mt-4 border-destructive/50",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "flex items-center gap-2 px-5 py-4 text-xs text-destructive-foreground",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "size-4" }),
					" ",
					failure
				]
			})
		}) : null,
		step === 3 && created ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
			className: "p-8 text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mx-auto flex size-14 items-center justify-center rounded-2xl bg-success/50 text-success-foreground",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "size-7" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-lg font-semibold",
					children: "Application created"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mx-auto mt-1 max-w-md text-sm text-muted-foreground",
					children: [
						form.company,
						" · ",
						meta?.label ?? "processing",
						" · ",
						form.lga || "LGA",
						",",
						" ",
						form.state || "State",
						". The ten evidence sections are laid down and waiting for your answers; nothing reaches the compliance desk until you submit."
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-5 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
						tone: "info",
						children: created
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Pill, {
						tone: "warning",
						children: [(meta?.extra.length ?? 0) + BASE_REQUIREMENTS.length, " evidence items to supply"]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/processing/application",
					className: "mt-6 inline-block rounded-xl bg-primary px-4 py-2 text-xs font-medium text-primary-foreground",
					children: "Start filling it in"
				})
			]
		}) : null
	] });
}
function Input({ label, v, set, ph }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "block",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "mb-1.5 block text-[11px] font-medium text-muted-foreground",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			value: v,
			onChange: (e) => set(e.target.value),
			placeholder: ph,
			className: "w-full rounded-xl border border-border bg-muted/40 px-3 py-2 text-xs outline-none focus:border-ring"
		})]
	});
}
//#endregion
export { OnboardingPage as component };
