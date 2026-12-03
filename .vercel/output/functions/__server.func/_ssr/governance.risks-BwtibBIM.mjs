import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Textarea } from "./textarea-kko37XEX.mjs";
import { t as GOVERNANCE_SECTORS } from "./governance-dZkCN9Oi.mjs";
import { C as useCreateGovernanceRisk, G as useGovernanceRisks, O as useEscalateGovernanceRisk, V as useGovernancePeople, X as useSetGovernanceRiskStatus, a as PageHeader, c as StatusBadge, et as useUpdateGovernanceRisk, f as humanise, i as Loading, j as useGovernanceCan, l as errorMessage, m as selectClass, n as Field, o as Panel, p as riskTone, r as LoadError, t as DataTable, u as formatDate } from "./ui-ndn5eUQo.mjs";
import { a as DialogHeader, n as DialogContent, o as DialogTitle, r as DialogDescription, t as Dialog } from "./dialog-DIo89e4g.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/governance.risks-BwtibBIM.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var CATEGORIES = [
	"governance",
	"fraud",
	"cybersecurity",
	"environmental",
	"counterparty",
	"operational",
	"regulatory",
	"reputational",
	"financial"
];
var CONTROLS = [
	"effective",
	"partial",
	"weak",
	"none"
];
function Risks() {
	const risks = useGovernanceRisks();
	const canAuthor = useGovernanceCan("author");
	const canEscalate = useGovernanceCan("escalate");
	const [cell, setCell] = (0, import_react.useState)(null);
	const [editing, setEditing] = (0, import_react.useState)(null);
	const [acting, setActing] = (0, import_react.useState)(null);
	const all = risks.data ?? [];
	const list = cell ? all.filter((r) => r.likelihood === cell[0] && r.impact === cell[1]) : all;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Enterprise Risk Register",
			desc: "Inherent score is likelihood times impact (1 to 5 each). Residual is the owner's assessment after controls, never more than inherent.",
			actions: canAuthor && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				onClick: () => setEditing("new"),
				children: "Register risk"
			})
		}),
		risks.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Loading, {}) : risks.error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadError, { error: risks.error }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-6 xl:grid-cols-[auto_1fr]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
				title: "Inherent risk heatmap",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex rotate-180 flex-col justify-between py-1 text-xs text-muted-foreground [writing-mode:vertical-rl]",
							children: "Likelihood →"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-5 gap-1",
							children: [
								5,
								4,
								3,
								2,
								1
							].flatMap((l) => [
								1,
								2,
								3,
								4,
								5
							].map((i) => {
								const n = all.filter((r) => r.likelihood === l && r.impact === i).length;
								const selected = cell?.[0] === l && cell?.[1] === i;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									"aria-label": `Likelihood ${l}, impact ${i}: ${n} risks`,
									onClick: () => setCell(selected ? null : [l, i]),
									className: `grid h-11 w-11 place-items-center rounded-md font-mono text-sm sm:h-12 sm:w-12 ${riskTone(l * i)} ${n ? "" : "opacity-35"} ${selected ? "ring-2 ring-ring ring-offset-2" : ""}`,
									children: n || ""
								}, `${l}${i}`);
							}))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-2 text-center text-xs text-muted-foreground",
						children: "Impact →"
					}),
					cell && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 text-center text-xs text-primary",
						children: [
							"Filtered L",
							cell[0],
							" × I",
							cell[1],
							" · click again to clear"
						]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				title: `Risks (${list.length})`,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
					cols: [
						"Ref",
						"Risk",
						"Category",
						"Sector",
						"Owner",
						"Inherent",
						"Controls",
						"Residual",
						"Due",
						"Status",
						""
					],
					empty: "No risks registered.",
					rows: list.map((r) => [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-mono text-xs",
							children: r.reference
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-medium",
							children: r.title
						}),
						humanise(r.category),
						GOVERNANCE_SECTORS.find((s) => s.value === r.sector)?.label ?? r.sector,
						r.owner_detail.name,
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: `rounded px-2 py-0.5 font-mono text-xs ${riskTone(r.inherent_score)}`,
							children: r.inherent_score
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { value: r.control_effectiveness }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: `rounded px-2 py-0.5 font-mono text-xs ${riskTone(r.residual_score)}`,
							children: r.residual_score
						}),
						formatDate(r.due_date),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, {
							value: r.status,
							label: r.status_label
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-1",
							children: [
								canAuthor && r.status !== "closed" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "sm",
									variant: "ghost",
									onClick: () => setEditing(r),
									children: "Edit"
								}),
								canEscalate && !["escalated", "closed"].includes(r.status) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "sm",
									variant: "ghost",
									onClick: () => setActing({
										risk: r,
										kind: "escalate"
									}),
									children: "Escalate"
								}),
								canEscalate && r.status === "escalated" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "sm",
									variant: "ghost",
									onClick: () => setActing({
										risk: r,
										kind: "monitor"
									}),
									children: "Monitor"
								}),
								canEscalate && r.status !== "closed" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "sm",
									variant: "ghost",
									onClick: () => setActing({
										risk: r,
										kind: "close"
									}),
									children: "Close"
								}),
								canEscalate && r.status === "closed" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "sm",
									variant: "ghost",
									onClick: () => setActing({
										risk: r,
										kind: "reopen"
									}),
									children: "Reopen"
								})
							]
						})
					])
				})
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RiskForm, {
			risk: editing,
			onClose: () => setEditing(null)
		}, editing === "new" ? "new" : editing?.id ?? "closed"),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RiskAction, {
			acting,
			onClose: () => setActing(null)
		}, acting ? `${acting.risk.id}-${acting.kind}` : "none")
	] });
}
function RiskAction({ acting, onClose }) {
	const escalate = useEscalateGovernanceRisk();
	const setStatus = useSetGovernanceRiskStatus();
	const [comment, setComment] = (0, import_react.useState)("");
	if (!acting) return null;
	const { risk, kind } = acting;
	const title = {
		escalate: "Escalate risk",
		close: "Close risk",
		monitor: "Move to monitoring",
		reopen: "Reopen risk"
	}[kind];
	const required = kind === "escalate" || kind === "close";
	const done = {
		onSuccess: () => {
			toast.success(`${risk.reference}: ${title.toLowerCase()} recorded`);
			onClose();
		},
		onError: (e) => toast.error(errorMessage(e))
	};
	const submit = () => {
		if (kind === "escalate") escalate.mutate({
			id: risk.id,
			comment
		}, done);
		else setStatus.mutate({
			id: risk.id,
			status: kind === "close" ? "closed" : kind === "monitor" ? "monitoring" : "open",
			comment
		}, done);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open: true,
		onOpenChange: (v) => !v && onClose(),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: title }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogDescription, { children: [
				risk.reference,
				" · ",
				risk.title
			] })] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: required ? "Reason (required)" : "Comment",
				htmlFor: "risk-comment",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
					id: "risk-comment",
					value: comment,
					onChange: (e) => setComment(e.target.value)
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex justify-end gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "outline",
					onClick: onClose,
					children: "Cancel"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					disabled: required && !comment.trim() || escalate.isPending || setStatus.isPending,
					onClick: submit,
					children: title
				})]
			})
		] })
	});
}
function Score({ id, label, value, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
		label,
		htmlFor: id,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
			id,
			required: true,
			className: selectClass,
			value: value ?? "",
			onChange: (e) => onChange(Number(e.target.value)),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
				value: "",
				children: "Choose…"
			}), [
				1,
				2,
				3,
				4,
				5
			].map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
				value: n,
				children: n
			}, n))]
		})
	});
}
function RiskForm({ risk, onClose }) {
	const people = useGovernancePeople();
	const create = useCreateGovernanceRisk();
	const update = useUpdateGovernanceRisk();
	const existing = risk && risk !== "new" ? risk : null;
	const [form, setForm] = (0, import_react.useState)(() => existing ? {
		title: existing.title,
		description: existing.description,
		category: existing.category,
		sector: existing.sector,
		owner: existing.owner,
		likelihood: existing.likelihood,
		impact: existing.impact,
		controls: existing.controls,
		control_effectiveness: existing.control_effectiveness,
		residual_likelihood: existing.residual_likelihood,
		residual_impact: existing.residual_impact,
		treatment_plan: existing.treatment_plan,
		due_date: existing.due_date
	} : {
		sector: "all",
		control_effectiveness: "none"
	});
	const set = (key, value) => setForm((f) => ({
		...f,
		[key]: value
	}));
	const inherent = (form.likelihood ?? 0) * (form.impact ?? 0);
	const residual = (form.residual_likelihood ?? 0) * (form.residual_impact ?? 0);
	const save = () => {
		const body = {
			...form,
			due_date: form.due_date || null
		};
		const done = {
			onSuccess: () => {
				toast.success(existing ? "Risk updated" : "Risk registered");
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open: risk !== null,
		onOpenChange: (v) => !v && onClose(),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "max-h-[90dvh] w-[calc(100%_-_2rem)] overflow-y-auto sm:max-w-2xl",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: existing ? `Edit ${existing.reference}` : "Register risk" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: "Scores run from 1 (low) to 5 (high)." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "space-y-3",
				onSubmit: (e) => {
					e.preventDefault();
					save();
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Risk title",
						htmlFor: "r-title",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "r-title",
							required: true,
							value: form.title ?? "",
							onChange: (e) => set("title", e.target.value)
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Description",
						htmlFor: "r-desc",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
							id: "r-desc",
							rows: 2,
							value: form.description ?? "",
							onChange: (e) => set("description", e.target.value)
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-3 sm:grid-cols-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Category",
								htmlFor: "r-cat",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									id: "r-cat",
									required: true,
									className: selectClass,
									value: form.category ?? "",
									onChange: (e) => set("category", e.target.value),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "",
										children: "Choose…"
									}), CATEGORIES.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: c,
										children: humanise(c)
									}, c))]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Sector",
								htmlFor: "r-sector",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									id: "r-sector",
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
								label: "Owner",
								htmlFor: "r-owner",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									id: "r-owner",
									required: true,
									className: selectClass,
									value: form.owner ?? "",
									onChange: (e) => set("owner", e.target.value),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "",
										children: "Choose…"
									}), (people.data ?? []).map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: p.id,
										children: p.name
									}, p.id))]
								})
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-3 sm:grid-cols-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Score, {
								id: "r-l",
								label: "Likelihood",
								value: form.likelihood,
								onChange: (v) => set("likelihood", v)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Score, {
								id: "r-i",
								label: "Impact",
								value: form.impact,
								onChange: (v) => set("impact", v)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Score, {
								id: "r-rl",
								label: "Residual likelihood",
								value: form.residual_likelihood,
								onChange: (v) => set("residual_likelihood", v)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Score, {
								id: "r-ri",
								label: "Residual impact",
								value: form.residual_impact,
								onChange: (v) => set("residual_impact", v)
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-muted-foreground",
						children: [
							"Inherent ",
							inherent || "?",
							" · Residual ",
							residual || "?",
							inherent > 0 && residual > inherent && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-destructive",
								children: " · residual cannot exceed inherent"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-3 sm:grid-cols-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Control effectiveness",
							htmlFor: "r-ctl",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								id: "r-ctl",
								className: selectClass,
								value: form.control_effectiveness ?? "none",
								onChange: (e) => set("control_effectiveness", e.target.value),
								children: CONTROLS.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: c,
									children: c === "none" ? "No control" : humanise(c)
								}, c))
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Treatment due",
							htmlFor: "r-due",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "r-due",
								type: "date",
								value: form.due_date ?? "",
								onChange: (e) => set("due_date", e.target.value)
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Controls in place",
						htmlFor: "r-controls",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
							id: "r-controls",
							rows: 2,
							value: form.controls ?? "",
							onChange: (e) => set("controls", e.target.value)
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Treatment plan",
						htmlFor: "r-plan",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
							id: "r-plan",
							rows: 2,
							value: form.treatment_plan ?? "",
							onChange: (e) => set("treatment_plan", e.target.value)
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex justify-end gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							variant: "outline",
							onClick: onClose,
							children: "Cancel"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "submit",
							disabled: create.isPending || update.isPending,
							children: "Save"
						})]
					})
				]
			})]
		})
	});
}
//#endregion
export { Risks as component };
