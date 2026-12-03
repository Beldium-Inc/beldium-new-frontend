import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { H as Paperclip, _n as CalendarClock, i as UserRound } from "../_libs/lucide-react.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { t as Textarea } from "./textarea-kko37XEX.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-Dg1urBTx.mjs";
import { a as DialogHeader, i as DialogFooter, n as DialogContent, o as DialogTitle, r as DialogDescription, s as DialogTrigger, t as Dialog } from "./dialog-DIo89e4g.mjs";
import { i as useStore } from "./store-klygm7QU.mjs";
import { i as StatusChip, t as Chip } from "./chips-Bi7SYxYa.mjs";
import { r as Field } from "./primitives-7svkKvkz.mjs";
import { d as useSiteNames } from "./listkit-pJapplLv.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/NonConformity-CyoISuG0.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var categories = [
	"Environmental",
	"Safety",
	"Licence",
	"Site & GPS",
	"Production",
	"Equipment",
	"Corporate",
	"Financial",
	"Quality"
];
/** YYYY-MM-DD, `n` days from today. Default due date for new requests. */
function inDays(n) {
	const d = /* @__PURE__ */ new Date();
	d.setDate(d.getDate() + n);
	return d.toISOString().slice(0, 10);
}
function CreateNonConformity({ siteId, trigger }) {
	const { raiseNonConformity } = useStore();
	const [open, setOpen] = (0, import_react.useState)(false);
	const [title, setTitle] = (0, import_react.useState)("");
	const [category, setCategory] = (0, import_react.useState)("Environmental");
	const [severity, setSeverity] = (0, import_react.useState)("Major");
	const [requiredAction, setRequiredAction] = (0, import_react.useState)("");
	const [responsiblePerson, setResponsiblePerson] = (0, import_react.useState)("");
	const [deadline, setDeadline] = (0, import_react.useState)(inDays(14));
	const [submitting, setSubmitting] = (0, import_react.useState)(false);
	const submit = async () => {
		if (!title.trim() || !requiredAction.trim() || !responsiblePerson.trim()) {
			toast.error("Title, required action and responsible person are all needed");
			return;
		}
		setSubmitting(true);
		try {
			await raiseNonConformity({
				siteId,
				title: title.trim(),
				category,
				severity,
				requiredAction: requiredAction.trim(),
				responsiblePerson: responsiblePerson.trim(),
				deadline
			});
			toast.success("Non-conformity raised", { description: `${severity} · due ${deadline}` });
			setTitle("");
			setRequiredAction("");
			setResponsiblePerson("");
			setOpen(false);
		} catch (err) {
			toast.error("Could not raise non-conformity", { description: err instanceof Error ? err.message : "Please try again." });
		} finally {
			setSubmitting(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
		open,
		onOpenChange: setOpen,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTrigger, {
			asChild: true,
			children: trigger ?? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "outline",
				size: "sm",
				children: "Raise non-conformity"
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "max-h-[90vh] overflow-y-auto sm:max-w-xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Raise non-conformity" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogDescription, { children: [
					"Recorded against ",
					siteId,
					" and issued to the responsible person with a corrective-action deadline."
				] })] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "nc-title",
								children: "Non-conformity title"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "nc-title",
								value: title,
								onChange: (e) => setTitle(e.target.value),
								placeholder: "e.g. Silt containment inadequate at discharge point"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-4 sm:grid-cols-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Category" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
									value: category,
									onValueChange: setCategory,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: categories.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: c,
										children: c
									}, c)) })]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Severity" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
									value: severity,
									onValueChange: (v) => setSeverity(v),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
											value: "Minor",
											children: "Minor"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
											value: "Major",
											children: "Major"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
											value: "Critical",
											children: "Critical"
										})
									] })]
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "nc-action",
								children: "Required corrective action"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
								id: "nc-action",
								rows: 4,
								value: requiredAction,
								onChange: (e) => setRequiredAction(e.target.value),
								placeholder: "Describe the action and the evidence expected on close-out."
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-4 sm:grid-cols-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "nc-person",
									children: "Responsible person"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "nc-person",
									value: responsiblePerson,
									onChange: (e) => setResponsiblePerson(e.target.value),
									placeholder: "e.g. Ibrahim Danladi (Managing Director)"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "nc-deadline",
									children: "Close-out deadline"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "nc-deadline",
									type: "date",
									value: deadline,
									onChange: (e) => setDeadline(e.target.value)
								})]
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "ghost",
					onClick: () => setOpen(false),
					children: "Cancel"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					onClick: () => void submit(),
					disabled: submitting,
					children: submitting ? "Issuing…" : "Issue non-conformity"
				})] })
			]
		})]
	});
}
function NonConformityCard({ nc, canDecide, canRespond }) {
	const { decideCorrectiveAction, submitCorrectiveAction } = useStore();
	const siteName = useSiteNames();
	const [note, setNote] = (0, import_react.useState)("");
	const [response, setResponse] = (0, import_react.useState)("");
	const [attachment, setAttachment] = (0, import_react.useState)("");
	const latest = nc.submissions[nc.submissions.length - 1];
	const awaiting = latest && !latest.decision;
	const decide = (decision) => {
		if (!latest) return;
		decideCorrectiveAction(nc.id, latest.id, decision, note.trim()).then(() => toast.success(`Corrective action ${decision.toLowerCase()}`)).catch((err) => toast.error("Could not record decision", { description: err instanceof Error ? err.message : "Please try again." }));
		setNote("");
	};
	const respond = () => {
		if (!response.trim()) {
			toast.error("Describe the corrective action taken");
			return;
		}
		submitCorrectiveAction(nc.id, response.trim(), attachment.trim() ? attachment.split(",").map((a) => a.trim()) : ["Evidence pack.pdf"]).then(() => toast.success("Corrective action submitted for review")).catch((err) => toast.error("Could not submit", { description: err instanceof Error ? err.message : "Please try again." }));
		setResponse("");
		setAttachment("");
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "rounded-lg border border-border bg-surface shadow-card",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "flex flex-wrap items-start justify-between gap-3 border-b border-border px-5 py-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-mono text-xs text-muted-foreground",
							children: nc.ref
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusChip, { value: nc.severity }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusChip, { value: nc.status }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
							tone: "info",
							children: nc.category
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "mt-1.5 font-display text-sm font-semibold",
					children: nc.title
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-right text-xs text-muted-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "inline-flex items-center gap-1.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarClock, { className: "size-3.5" }),
							" Due ",
							nc.deadline
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1",
						children: siteName(nc.siteId)
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-5 px-5 py-4 lg:grid-cols-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lg:col-span-2 space-y-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Required corrective action",
						value: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-normal text-muted-foreground",
							children: nc.requiredAction
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-3 sm:grid-cols-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Responsible person",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-1.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserRound, { className: "size-3.5 text-muted-foreground" }),
									" ",
									nc.responsiblePerson
								]
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Raised by",
							value: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-normal text-muted-foreground",
								children: `${nc.raisedBy} · ${nc.raisedAt}`
							})
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-3 rounded-md border border-border bg-background p-3.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] font-semibold uppercase tracking-wide text-muted-foreground",
							children: "Corrective action history"
						}),
						nc.submissions.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground",
							children: "No submission received yet."
						}),
						nc.submissions.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-md bg-surface p-3 text-xs shadow-card",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-semibold",
										children: s.by
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-muted-foreground",
										children: s.at
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-muted-foreground",
									children: s.message
								}),
								s.attachments.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "mt-2 space-y-1",
									children: s.attachments.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "inline-flex items-center gap-1.5 text-brand",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paperclip, { className: "size-3" }),
											" ",
											a
										]
									}, a))
								}),
								s.decision && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-2 rounded-sm bg-muted px-2 py-1.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusChip, { value: s.decision }),
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "ml-1 text-muted-foreground",
											children: s.decisionNote
										})
									]
								})
							]
						}, s.id))
					]
				})]
			}),
			canDecide && awaiting && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "border-t border-border bg-brand-soft/40 px-5 py-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] font-semibold uppercase tracking-wide text-brand",
						children: "Reviewer decision on submitted corrective action"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
						className: "mt-2 bg-surface",
						rows: 3,
						value: note,
						onChange: (e) => setNote(e.target.value),
						placeholder: "Decision note recorded in the audit trail."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 flex flex-wrap gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								onClick: () => decide("Accepted"),
								children: "Accept & close"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								variant: "outline",
								onClick: () => decide("Rejected"),
								children: "Reject & escalate"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								variant: "outline",
								onClick: () => decide("More Info Requested"),
								children: "Request more information"
							})
						]
					})
				]
			}),
			canRespond && nc.status !== "Closed" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "border-t border-border bg-background px-5 py-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] font-semibold uppercase tracking-wide text-muted-foreground",
						children: "Respond with corrective action evidence"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
						className: "mt-2 bg-surface",
						rows: 3,
						value: response,
						onChange: (e) => setResponse(e.target.value),
						placeholder: "Describe what was done, when, and by whom."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						className: "mt-2 bg-surface",
						value: attachment,
						onChange: (e) => setAttachment(e.target.value),
						placeholder: "Attach evidence file names, comma separated (demo upload)"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						className: "mt-3",
						size: "sm",
						onClick: respond,
						children: "Submit corrective action"
					})
				]
			})
		]
	});
}
//#endregion
export { NonConformityCard as n, CreateNonConformity as t };
