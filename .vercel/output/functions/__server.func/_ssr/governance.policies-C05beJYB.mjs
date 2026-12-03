import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { S as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Textarea } from "./textarea-kko37XEX.mjs";
import { h as downloadGovernanceReport, t as GOVERNANCE_SECTORS } from "./governance-dZkCN9Oi.mjs";
import { $ as useUpdateGovernancePolicy, H as useGovernancePolicies, S as useCreateGovernancePolicy, U as useGovernancePolicy, V as useGovernancePeople, Z as useTransitionGovernancePolicy, a as PageHeader, c as StatusBadge, d as formatDateTime, f as humanise, i as Loading, j as useGovernanceCan, l as errorMessage, m as selectClass, n as Field, o as Panel, r as LoadError, t as DataTable, u as formatDate } from "./ui-ndn5eUQo.mjs";
import { t as Route } from "./governance.policies-BxupdFaz.mjs";
import { a as SheetHeader, n as SheetContent, o as SheetTitle, r as SheetDescription, t as Sheet } from "./sheet-DpxynhRe.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/governance.policies-C05beJYB.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var FLOW = [
	{
		value: "draft",
		label: "Draft"
	},
	{
		value: "submitted",
		label: "Submitted for Review"
	},
	{
		value: "under_review",
		label: "Under Review"
	},
	{
		value: "revision_requested",
		label: "Revision Requested"
	},
	{
		value: "recommended",
		label: "Recommended"
	},
	{
		value: "approved",
		label: "Approved"
	},
	{
		value: "published",
		label: "Published"
	},
	{
		value: "archived",
		label: "Archived"
	}
];
var ACTION_LABEL = {
	submit: "Submit for review",
	start_review: "Start review",
	request_revision: "Request revision",
	recommend: "Recommend for approval",
	approve: "Approve",
	reject: "Reject",
	publish: "Publish",
	archive: "Archive"
};
var NEEDS_COMMENT = /* @__PURE__ */ new Set([
	"request_revision",
	"reject",
	"archive"
]);
function Policies() {
	const { open } = Route.useSearch();
	const navigate = useNavigate({ from: "/governance/policies" });
	const policies = useGovernancePolicies();
	const canAuthor = useGovernanceCan("author");
	const canReport = useGovernanceCan("report");
	const [editing, setEditing] = (0, import_react.useState)(null);
	const setOpen = (id) => navigate({ search: id ? { open: id } : {} });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Policy Briefing",
			desc: "Create, review and approve governance policies within assigned authority. Every step is recorded against the version it was taken on.",
			actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [canReport && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "outline",
				onClick: () => downloadGovernanceReport("policy", "pdf").catch((e) => toast.error(errorMessage(e))),
				children: "Export dossier"
			}), canAuthor && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				onClick: () => setEditing("new"),
				children: "New policy"
			})] })
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, { children: policies.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Loading, {}) : policies.error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadError, { error: policies.error }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
			cols: [
				"Reference",
				"Title",
				"Domain",
				"Owner",
				"Version",
				"Review date",
				"Status"
			],
			empty: "No policies yet.",
			rows: policies.data.map((p) => [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-mono text-xs",
					children: p.reference
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "text-left font-medium hover:text-primary",
					onClick: () => setOpen(p.id),
					children: p.title
				}),
				p.domain,
				p.owner_detail.name,
				p.version,
				formatDate(p.review_date),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, {
					value: p.status,
					label: p.status_label
				})
			])
		}) }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PolicySheet, {
			id: open ?? null,
			onClose: () => setOpen(null),
			onEdit: (p) => {
				setOpen(null);
				setEditing(p);
			},
			canAuthor
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PolicyForm, {
			policy: editing,
			onClose: () => setEditing(null)
		}, editing === "new" ? "new" : editing?.id ?? "closed")
	] });
}
function PolicySheet({ id, onClose, onEdit, canAuthor }) {
	const { data: policy, isPending, error } = useGovernancePolicy(id);
	const transition = useTransitionGovernancePolicy();
	const [comment, setComment] = (0, import_react.useState)("");
	const act = (action) => {
		if (!policy) return;
		if (NEEDS_COMMENT.has(action) && !comment.trim()) {
			toast.error("Add a comment explaining this decision first.");
			return;
		}
		transition.mutate({
			id: policy.id,
			action,
			comment
		}, {
			onSuccess: (updated) => {
				toast.success(`${ACTION_LABEL[action]}: ${updated.status_label}, ${updated.version}`);
				setComment("");
			},
			onError: (e) => toast.error(errorMessage(e))
		});
	};
	const editable = policy && ["draft", "revision_requested"].includes(policy.status) && canAuthor;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sheet, {
		open: Boolean(id),
		onOpenChange: (v) => !v && onClose(),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetContent, {
			className: "w-full overflow-y-auto sm:max-w-xl",
			children: isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Loading, {}) : error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadError, { error })
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetTitle, {
				className: "font-display text-2xl",
				children: policy.title
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetDescription, {
				className: "font-mono text-xs",
				children: [
					policy.reference,
					" · ",
					policy.version,
					" · Owner ",
					policy.owner_detail.name
				]
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-5 px-4 pb-8 text-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mb-2 font-medium",
						children: "Approval workflow"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-wrap gap-1.5",
						children: [...FLOW, ...policy.status === "rejected" ? [{
							value: "rejected",
							label: "Rejected"
						}] : []].map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: `rounded-full border px-2.5 py-1 text-xs ${f.value === policy.status ? "border-primary bg-primary text-primary-foreground" : "text-muted-foreground"}`,
							children: f.label
						}, f.value))
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
						className: "grid grid-cols-2 gap-3 text-xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-muted-foreground",
								children: "Domain"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: policy.domain })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-muted-foreground",
								children: "Sector"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: GOVERNANCE_SECTORS.find((s) => s.value === policy.sector)?.label })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-muted-foreground",
								children: "Jurisdiction"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: policy.jurisdiction || "Not set" })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-muted-foreground",
								children: "Review date"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: formatDate(policy.review_date) || "Not set" })] })
						]
					}),
					[
						["Executive summary", policy.executive_summary],
						["Strategic context", policy.strategic_context],
						["Policy objectives", policy.objectives],
						["Stakeholders", policy.stakeholders],
						["Applicable regulatory instruments", policy.regulatory_instruments],
						["Expected outcomes", policy.expected_outcomes]
					].filter(([, text]) => text).map(([label, text]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "font-medium",
						children: label
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 whitespace-pre-line text-muted-foreground",
						children: text
					})] }, label)),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mb-1 font-medium",
						children: "History"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "space-y-2 text-xs",
						children: (policy.events ?? []).map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "border-l-2 border-border pl-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-medium",
										children: humanise(e.action)
									}),
									" · ",
									e.version,
									" ·",
									" ",
									e.actor.name
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-muted-foreground",
									children: formatDateTime(e.created_at)
								}),
								e.comment && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-0.5 italic",
									children: [
										"“",
										e.comment,
										"”"
									]
								})
							]
						}, e.id))
					})] }),
					policy.allowed_actions.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: "policy-comment",
							className: "font-medium",
							children: "Reviewer comment"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
							id: "policy-comment",
							value: comment,
							onChange: (e) => setComment(e.target.value),
							placeholder: "Required for a revision request, rejection or archive"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap gap-2",
						children: [editable && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "outline",
							onClick: () => onEdit(policy),
							children: "Edit"
						}), policy.allowed_actions.map((action) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: action === "reject" ? "destructive" : action === "request_revision" || action === "archive" ? "outline" : "default",
							disabled: transition.isPending,
							onClick: () => act(action),
							children: ACTION_LABEL[action]
						}, action))]
					}),
					policy.allowed_actions.length === 0 && !editable && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: "No action is open to your role at this stage."
					})
				]
			})] })
		})
	});
}
var TEXT_FIELDS = [
	["executive_summary", "Executive summary"],
	["strategic_context", "Strategic context"],
	["objectives", "Policy objectives"],
	["stakeholders", "Stakeholders"],
	["regulatory_instruments", "Applicable regulatory instruments"],
	["expected_outcomes", "Expected outcomes"]
];
function PolicyForm({ policy, onClose }) {
	const people = useGovernancePeople();
	const create = useCreateGovernancePolicy();
	const update = useUpdateGovernancePolicy();
	const existing = policy && policy !== "new" ? policy : null;
	const [form, setForm] = (0, import_react.useState)(() => existing ? {
		title: existing.title,
		domain: existing.domain,
		sector: existing.sector,
		responsible_organisation: existing.responsible_organisation,
		jurisdiction: existing.jurisdiction,
		owner: existing.owner,
		review_date: existing.review_date,
		executive_summary: existing.executive_summary,
		strategic_context: existing.strategic_context,
		objectives: existing.objectives,
		stakeholders: existing.stakeholders,
		regulatory_instruments: existing.regulatory_instruments,
		expected_outcomes: existing.expected_outcomes
	} : {
		sector: "all",
		responsible_organisation: "Beldium Inc.",
		jurisdiction: "Nigeria"
	});
	const set = (key, value) => setForm((f) => ({
		...f,
		[key]: value
	}));
	const busy = create.isPending || update.isPending;
	const save = () => {
		const body = {
			...form,
			review_date: form.review_date || null
		};
		const done = {
			onSuccess: () => {
				toast.success(existing ? "Policy saved" : "Draft created. Submit it for review when ready.");
				onClose();
			},
			onError: (e) => toast.error(errorMessage(e))
		};
		if (existing) update.mutate({
			id: existing.id,
			body
		}, done);
		else create.mutate(body, done);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sheet, {
		open: policy !== null,
		onOpenChange: (v) => !v && onClose(),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetContent, {
			className: "w-full overflow-y-auto sm:max-w-xl",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetTitle, {
				className: "font-display text-2xl",
				children: existing ? `Edit ${existing.reference}` : "New policy"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetDescription, { children: "Saved as a draft. Nothing is reviewed until you submit it." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "space-y-3 px-4 pb-8",
				onSubmit: (e) => {
					e.preventDefault();
					save();
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Policy title",
						htmlFor: "p-title",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "p-title",
							required: true,
							value: form.title ?? "",
							onChange: (e) => set("title", e.target.value)
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-3 sm:grid-cols-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Policy domain",
								htmlFor: "p-domain",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "p-domain",
									required: true,
									value: form.domain ?? "",
									onChange: (e) => set("domain", e.target.value)
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Sector",
								htmlFor: "p-sector",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									id: "p-sector",
									className: selectClass,
									value: form.sector ?? "all",
									onChange: (e) => set("sector", e.target.value),
									children: GOVERNANCE_SECTORS.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: s.value,
										children: s.label
									}, s.value))
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Responsible organisation",
								htmlFor: "p-org",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "p-org",
									value: form.responsible_organisation ?? "",
									onChange: (e) => set("responsible_organisation", e.target.value)
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Jurisdiction",
								htmlFor: "p-jur",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "p-jur",
									value: form.jurisdiction ?? "",
									onChange: (e) => set("jurisdiction", e.target.value)
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Policy owner",
								htmlFor: "p-owner",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									id: "p-owner",
									required: true,
									className: selectClass,
									value: form.owner ?? "",
									onChange: (e) => set("owner", e.target.value),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "",
										children: "Choose…"
									}), (people.data ?? []).map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
										value: p.id,
										children: [
											p.name,
											" (",
											p.role_label,
											")"
										]
									}, p.id))]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Review date",
								htmlFor: "p-review",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "p-review",
									type: "date",
									value: form.review_date ?? "",
									onChange: (e) => set("review_date", e.target.value)
								})
							})
						]
					}),
					TEXT_FIELDS.map(([key, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label,
						htmlFor: `p-${key}`,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
							id: `p-${key}`,
							rows: 2,
							value: form[key] ?? "",
							onChange: (e) => set(key, e.target.value)
						})
					}, key)),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: "Attach supporting evidence on Documents & Reports after saving."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-2 pt-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							variant: "outline",
							onClick: onClose,
							children: "Cancel"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "submit",
							disabled: busy,
							children: busy ? "Saving…" : "Save draft"
						})]
					})
				]
			})]
		})
	});
}
//#endregion
export { Policies as component };
