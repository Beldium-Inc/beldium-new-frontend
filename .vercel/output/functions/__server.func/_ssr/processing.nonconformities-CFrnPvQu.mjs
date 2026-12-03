import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { At as FileText, Ht as Eye, d as TriangleAlert, t as X } from "../_libs/lucide-react.mjs";
import { _ as useAppState, a as Panel, c as RegisterState, g as statusTone, h as sectionLabel, i as PageHeader, s as Pill } from "./store-CaqYDyqU.mjs";
import { t as Route } from "./processing.nonconformities-DDFBKIoq.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/processing.nonconformities-CFrnPvQu.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function NCPage() {
	const { nonConformities, closeNonConformity, submitEvidence, capabilities, isLoading, error } = useAppState();
	const readOnly = !capabilities?.can_decide;
	const isApplicant = capabilities?.audience === "processor";
	const [filter, setFilter] = import_react.useState("All");
	const { ref } = Route.useSearch();
	const [open, setOpen] = import_react.useState(ref ?? null);
	import_react.useEffect(() => {
		if (ref) setOpen(ref);
	}, [ref]);
	const rows = nonConformities.filter((n) => filter === "All" || n.status === filter);
	const active = nonConformities.find((n) => n.id === open);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			eyebrow: readOnly ? "Regulatory oversight" : "Compliance operations",
			title: "Non-conformity register",
			description: readOnly ? "Read-only view of findings raised by the Beldium compliance partner across registered processors." : "Findings raised during review and inspection, with corrective-action deadlines and evidence assessment."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex flex-wrap gap-1.5 border-b border-border px-5 py-4",
			children: [
				"All",
				"Open",
				"Evidence Submitted",
				"Closed"
			].map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				onClick: () => setFilter(f),
				className: cn("rounded-full border px-3 py-1.5 text-xs font-medium", filter === f ? "border-primary bg-primary text-primary-foreground" : "border-border hover:bg-accent"),
				children: f
			}, f))
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "divide-y divide-border",
			children: [rows.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "px-5 py-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "size-4 text-warning-foreground" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-semibold",
								children: n.id
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
								tone: statusTone(n.severity),
								children: n.severity
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
								tone: statusTone(n.status),
								children: n.status
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "ml-auto text-[11px] text-muted-foreground",
								children: [
									"raised ",
									n.raised,
									" · due ",
									n.due
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1.5 text-sm font-medium",
						children: n.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-0.5 text-xs text-muted-foreground",
						children: n.detail
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-2 flex flex-wrap items-center gap-3 text-[11px] text-muted-foreground",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: n.company }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "·" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: sectionLabel(n.section) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "·" }),
							n.applicationId ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/processing/applications/$id",
								params: { id: n.applicationId },
								className: "text-primary hover:underline",
								children: n.applicationId
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Raised against the register" }),
							n.evidence || isApplicant && n.status !== "Closed" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => setOpen(n.id),
								className: "ml-auto inline-flex items-center gap-1.5 rounded-lg border border-border px-2.5 py-1.5 font-medium text-foreground hover:bg-accent",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "size-3" }), n.evidence ? "View evidence" : "Respond"]
							}) : null
						]
					})
				]
			}, n.id)), rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RegisterState, {
				isLoading,
				error,
				empty: {
					title: "No findings on the register",
					body: "Non-conformities raised during review or inspection appear here."
				}
			}) : null]
		})] }),
		active ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "fixed inset-0 z-50 flex items-center justify-center p-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute inset-0 bg-primary/45 backdrop-blur-sm",
				onClick: () => setOpen(null)
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative w-full max-w-xl rounded-3xl border border-border bg-card p-6 shadow-[0_30px_80px_-30px_rgba(16,30,61,0.7)]",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-4 flex items-start justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-base font-semibold",
							children: "Corrective-action evidence"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-muted-foreground",
							children: [
								active.id,
								" · ",
								active.company
							]
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setOpen(null),
							className: "rounded-lg p-1 hover:bg-accent",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
						})]
					}),
					active.evidence ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-border p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "flex size-9 items-center justify-center rounded-xl bg-muted",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "size-4 text-primary" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-medium",
								children: active.evidence.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[11px] text-muted-foreground",
								children: ["Submitted ", active.evidence.submitted]
							})] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-[11px] text-muted-foreground",
							children: active.evidence.note
						})]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-dashed border-border p-4 text-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-medium",
							children: active.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 text-[11px] text-muted-foreground",
							children: [
								"No corrective-action evidence has been submitted yet. Due ",
								active.due,
								"."
							]
						})]
					}),
					isApplicant && active.status !== "Closed" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EvidenceForm, {
						onSubmit: (input) => submitEvidence(active.id, input),
						onDone: () => setOpen(null)
					}) : null,
					readOnly && !isApplicant ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 rounded-xl bg-secondary/50 px-3 py-2 text-[11px] text-secondary-foreground",
						children: "Oversight role: evidence is visible for monitoring purposes. Acceptance decisions rest with the Beldium compliance partner."
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 flex justify-end gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => {
								closeNonConformity(active.id, false, "Evidence deemed insufficient.");
								setOpen(null);
							},
							className: "rounded-xl border border-destructive/50 bg-destructive/15 px-4 py-2 text-xs font-medium text-destructive-foreground",
							children: "Insufficient"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => {
								closeNonConformity(active.id, true, "Corrective action accepted.");
								setOpen(null);
							},
							className: "rounded-xl bg-primary px-4 py-2 text-xs font-medium text-primary-foreground",
							children: "Accept and close"
						})]
					})
				]
			})]
		}) : null
	] });
}
/**
* The applicant's answer to a finding: what was done, and the evidence for it.
* The file is optional; some corrective actions are a written explanation,
* but the description never is, because the desk rules on it.
*/
function EvidenceForm({ onSubmit, onDone }) {
	const [name, setName] = import_react.useState("");
	const [note, setNote] = import_react.useState("");
	const [file, setFile] = import_react.useState(null);
	const [busy, setBusy] = import_react.useState(false);
	const [failure, setFailure] = import_react.useState(null);
	const submit = () => {
		setBusy(true);
		setFailure(null);
		onSubmit({
			name: name.trim(),
			note: note.trim(),
			file
		}).then(onDone).catch((cause) => setFailure(cause.message)).finally(() => setBusy(false));
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-4 space-y-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "block",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "text-[11px] font-medium text-muted-foreground",
					children: ["What was done ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-destructive",
						children: "*"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					value: name,
					onChange: (event) => setName(event.target.value),
					placeholder: "Slag relocated to the lined containment cell",
					className: "mt-1 w-full rounded-xl border border-border bg-background px-3 py-2 text-sm outline-none focus:border-ring"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "block",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-[11px] font-medium text-muted-foreground",
					children: "Detail"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
					value: note,
					onChange: (event) => setNote(event.target.value),
					rows: 3,
					placeholder: "Manifest WM-2026-0912 attached for the 42t removed off-site.",
					className: "mt-1 w-full rounded-xl border border-border bg-background px-3 py-2 text-sm outline-none focus:border-ring"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "flex cursor-pointer items-center gap-2 text-[11px] font-medium text-muted-foreground",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "rounded-xl border border-border px-3 py-1.5 hover:bg-accent",
						children: file ? "Change file" : "Attach evidence"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: file ? file.name : "Optional · PDF, Word, JPEG or PNG, up to 10 MB" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "file",
						className: "hidden",
						accept: ".pdf,.doc,.docx,.jpg,.jpeg,.png",
						onChange: (event) => setFile(event.target.files?.[0] ?? null)
					})
				]
			}),
			failure ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-[11px] text-destructive-foreground",
				children: failure
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex justify-end",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: submit,
					disabled: busy || name.trim() === "",
					className: "rounded-xl bg-primary px-4 py-2 text-xs font-medium text-primary-foreground disabled:opacity-40",
					children: busy ? "Submitting…" : "Submit evidence"
				})
			})
		]
	});
}
//#endregion
export { NCPage as component };
