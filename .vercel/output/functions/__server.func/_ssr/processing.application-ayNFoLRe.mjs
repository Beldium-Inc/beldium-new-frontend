import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { C as ShieldCheck, D as Send, Y as MessageSquare, d as TriangleAlert, in as CircleCheck, kt as FileUp, mt as Info, st as LoaderCircle } from "../_libs/lucide-react.mjs";
import { _ as useAppState, a as Panel, c as RegisterState, d as ScoreBar, i as PageHeader, o as PanelHeader, p as outstandingFromError, s as Pill, u as SECTIONS, v as useApplicationDetail, y as useProcessingChecklist } from "./store-CaqYDyqU.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/processing.application-ayNFoLRe.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var REVIEW_TONE = {
	pending: {
		tone: "neutral",
		label: "Not yet reviewed"
	},
	verified: {
		tone: "success",
		label: "Verified"
	},
	rejected: {
		tone: "danger",
		label: "Rejected"
	},
	info_requested: {
		tone: "warning",
		label: "Information requested"
	},
	flagged: {
		tone: "info",
		label: "Flagged for inspection"
	}
};
function ApplicationWorkspace() {
	const { myApplication, applications, isLoading, error } = useAppState();
	const [chosen, setChosen] = import_react.useState(null);
	const active = applications.find((row) => row.id === chosen) ?? myApplication;
	if (!myApplication) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		eyebrow: "Applicant",
		title: "My application",
		description: "Your processing compliance application lives here once you have started one."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RegisterState, {
		isLoading,
		error,
		empty: {
			title: "No application yet",
			body: "Start one to begin answering the ten evidence sections."
		}
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "border-t border-border px-5 py-4 text-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/processing/onboarding",
			className: "rounded-xl bg-primary px-4 py-2 text-xs font-medium text-primary-foreground",
			children: "Start an application"
		})
	})] })] });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [applications.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mb-3 flex flex-wrap items-center gap-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-[11px] font-medium text-muted-foreground",
			children: "My applications"
		}), applications.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			onClick: () => setChosen(row.id),
			className: cn("rounded-full border px-3 py-1.5 text-[11px] font-medium", active?.id === row.id ? "border-primary bg-primary text-primary-foreground" : "border-border hover:bg-accent"),
			children: [
				row.facility || row.company,
				" · ",
				row.stage
			]
		}, row.id))]
	}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Workspace, { reference: active.id }, active.id)] });
}
function Workspace({ reference }) {
	const { saveSection, uploadDocument, submitApplication } = useAppState();
	const { application, isLoading, error } = useApplicationDetail(reference);
	const checklist = useProcessingChecklist(application?.processingType ?? null);
	const [tab, setTab] = import_react.useState("corporate");
	const [toast, setToast] = import_react.useState(null);
	const [submitting, setSubmitting] = import_react.useState(false);
	const [refusedWith, setRefusedWith] = import_react.useState(null);
	const notify = (message) => {
		setToast(message);
		window.setTimeout(() => setToast(null), 4e3);
	};
	if (!application) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
		className: "p-10",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RegisterState, {
			isLoading,
			error,
			empty: {
				title: "Application not found",
				body: "It may have been withdrawn."
			}
		})
	});
	const section = application.sections[tab];
	const gaps = application.outstanding.find((row) => row.section === tab);
	const checklistSection = checklist.data?.sections.find((row) => row.key === tab);
	const locked = application.stage !== "New" && application.stage !== "Awaiting Info";
	const submittable = application.outstanding.length === 0;
	const submit = () => {
		setSubmitting(true);
		setRefusedWith(null);
		submitApplication(application.id).then(() => notify("Submitted for review")).catch((cause) => {
			const outstanding = outstandingFromError(cause);
			if (outstanding.length) setRefusedWith(outstanding.map((row) => `${row.label}: ${[...row.missingPrompts, ...row.missingDocuments].join(", ")}`));
			notify(cause.message);
		}).finally(() => setSubmitting(false));
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		toast ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "fixed top-20 right-6 z-50 max-w-sm rounded-2xl border border-border bg-card px-4 py-3 text-sm shadow-[0_18px_50px_-20px_rgba(16,30,61,0.5)]",
			children: toast
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			eyebrow: "Applicant",
			title: application.company,
			description: `${application.id} · ${application.facility || "Facility not named"} · ${application.state} State`,
			actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				onClick: submit,
				disabled: locked || submitting || !submittable,
				title: locked ? "The desk has your application; you cannot edit it right now." : submittable ? "Send to the compliance desk" : "Answer every required question and upload every required document first",
				className: "inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-sm font-medium text-primary-foreground disabled:opacity-40",
				children: [submitting ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "size-4" }), "Submit for review"]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0 space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex gap-1 overflow-x-auto border-b border-border px-3 py-2",
					children: SECTIONS.map((entry) => {
						const outstanding = application.outstanding.some((row) => row.section === entry.key);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => setTab(entry.key),
							className: cn("flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium whitespace-nowrap", tab === entry.key ? "bg-primary text-primary-foreground" : "hover:bg-accent"),
							children: [outstanding ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "size-3" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-3" }), entry.short]
						}, entry.key);
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionForm, {
					sectionKey: tab,
					answers: section.fields,
					checklist: checklistSection,
					locked,
					onSave: (fields) => saveSection(application.id, tab, fields).then(() => notify(`${SECTIONS.find((s) => s.key === tab)?.short} saved`)).catch((cause) => notify(cause.message))
				}, tab)] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Documents, {
					docs: section.docs,
					required: checklistSection?.required_documents ?? [],
					missing: gaps?.missingDocuments ?? [],
					locked,
					onUpload: (name, file) => uploadDocument(application.id, {
						section: tab,
						name,
						file
					}).then(() => notify(`${name} uploaded`)).catch((cause) => notify(cause.message))
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelHeader, {
						title: "Progress",
						subtitle: "Toward a submittable application"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "px-5 py-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-baseline justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-3xl font-semibold",
									children: [application.completeness, "%"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
									tone: submittable ? "success" : "warning",
									children: submittable ? "Ready to submit" : `${application.outstanding.length} sections open`
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-3",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScoreBar, {
									value: application.completeness,
									tone: submittable ? "success" : "warning"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-3 text-[11px] text-muted-foreground",
								children: [
									"Stage: ",
									application.stage,
									locked ? ". The desk has your application; you can edit again if they request information." : "."
								]
							})
						]
					})] }),
					section.reviewState !== "pending" || section.reviewNote ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelHeader, {
						title: "Reviewer response",
						subtitle: SECTIONS.find((s) => s.key === tab)?.label ?? "",
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { className: "size-4" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "px-5 py-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
							tone: REVIEW_TONE[section.reviewState].tone,
							children: REVIEW_TONE[section.reviewState].label
						}), section.reviewNote ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-xs text-muted-foreground",
							children: section.reviewNote
						}) : null]
					})] }) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelHeader, {
						title: "Still outstanding",
						subtitle: "Everything blocking submission"
					}), application.outstanding.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "flex items-center gap-2 px-5 py-6 text-xs text-success-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "size-4" }), " Nothing outstanding. You can submit."]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "divide-y divide-border",
						children: application.outstanding.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => setTab(row.section),
							className: "w-full px-5 py-3 text-left hover:bg-accent/60",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-medium",
								children: row.label
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-0.5 text-[11px] text-muted-foreground",
								children: [
									row.missingPrompts.length,
									" unanswered · ",
									row.missingDocuments.length,
									" ",
									"document",
									row.missingDocuments.length === 1 ? "" : "s",
									" missing"
								]
							})]
						}) }, row.section))
					})] }),
					refusedWith ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
						className: "border-destructive/50",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelHeader, {
							title: "Submission refused",
							subtitle: "Reported by the compliance API"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "space-y-1 px-5 py-4 text-[11px] text-muted-foreground",
							children: refusedWith.map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: line }, line))
						})]
					}) : null
				]
			})]
		})
	] });
}
/**
* One section's questions. The prompts come from the server's checklist, so a
* change to the compliance requirements shows up here without a frontend
* release; answers already on record are matched to them by label.
*/
function SectionForm({ sectionKey, answers, checklist, locked, onSave }) {
	const initial = import_react.useMemo(() => {
		const map = {};
		for (const field of answers) map[field.label] = field.value ?? "";
		return map;
	}, [answers]);
	const [draft, setDraft] = import_react.useState(initial);
	const [saving, setSaving] = import_react.useState(false);
	const dirty = import_react.useMemo(() => Object.keys(draft).some((label) => (draft[label] ?? "") !== (initial[label] ?? "")), [draft, initial]);
	if (!checklist) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "px-5 py-8 text-center text-xs text-muted-foreground",
		children: "Loading the checklist…"
	});
	const save = () => {
		setSaving(true);
		onSave(checklist.prompts.map((prompt) => ({
			label: prompt.label,
			value: (draft[prompt.label] ?? "").trim()
		})).filter((field) => field.value !== "")).finally(() => setSaving(false));
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "px-5 py-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-4 sm:grid-cols-2",
				children: checklist.prompts.map((prompt) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "flex items-center gap-1.5 text-[11px] font-medium text-muted-foreground",
						children: [prompt.label, prompt.required ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-destructive",
							children: "*"
						}) : null]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: draft[prompt.label] ?? "",
						disabled: locked,
						onChange: (event) => setDraft((previous) => ({
							...previous,
							[prompt.label]: event.target.value
						})),
						className: "mt-1 w-full rounded-xl border border-border bg-background px-3 py-2 text-sm outline-none focus:border-ring disabled:opacity-60"
					})]
				}, prompt.label))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-5 flex items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "flex items-center gap-1.5 text-[11px] text-muted-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "size-3" }), "Saving returns this section to the review queue."]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					onClick: save,
					disabled: locked || saving || !dirty,
					className: "inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-xs font-medium text-primary-foreground disabled:opacity-40",
					children: [saving ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-3.5 animate-spin" }) : null, "Save section"]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				type: "hidden",
				value: sectionKey,
				readOnly: true
			})
		]
	});
}
function Documents({ docs, required, missing, locked, onUpload }) {
	const [busy, setBusy] = import_react.useState(null);
	const supplied = new Map(docs.map((doc) => [doc.name, doc]));
	const pick = (name, file) => {
		if (!file) return;
		setBusy(name);
		onUpload(name, file).finally(() => setBusy(null));
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelHeader, {
		title: "Supporting evidence",
		subtitle: "PDF, Word, JPEG or PNG, up to 10 MB",
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileUp, { className: "size-4" })
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "divide-y divide-border",
		children: [required.map((name) => {
			const doc = supplied.get(name);
			const outstanding = missing.includes(name);
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center gap-3 px-5 py-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-medium",
							children: name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-muted-foreground",
							children: doc?.url ? `Uploaded${doc.expires ? ` · expires ${doc.expires}` : ""}` : "Not yet supplied"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
						tone: outstanding ? "warning" : "success",
						children: outstanding ? "Required" : doc?.status ?? "valid"
					}),
					!locked ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "cursor-pointer rounded-xl border border-border px-3 py-1.5 text-[11px] font-medium hover:bg-accent",
						children: [busy === name ? "Uploading…" : doc?.url ? "Replace" : "Upload", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "file",
							className: "hidden",
							accept: ".pdf,.doc,.docx,.jpg,.jpeg,.png",
							onChange: (event) => pick(name, event.target.files?.[0])
						})]
					}) : null
				]
			}, name);
		}), required.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "px-5 py-6 text-center text-xs text-muted-foreground",
			children: "No documents are required for this section."
		}) : null]
	})] });
}
//#endregion
export { ApplicationWorkspace as component };
