import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Textarea } from "./textarea-kko37XEX.mjs";
import { K as useGovernanceStakeholders, T as useCreateGovernanceStakeholder, V as useGovernancePeople, a as PageHeader, f as humanise, i as Loading, j as useGovernanceCan, l as errorMessage, m as selectClass, n as Field, o as Panel, r as LoadError, t as DataTable, tt as useUpdateGovernanceStakeholder, u as formatDate } from "./ui-ndn5eUQo.mjs";
import { a as DialogHeader, n as DialogContent, o as DialogTitle, r as DialogDescription, t as Dialog } from "./dialog-DIo89e4g.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/governance.stakeholders-DIvMwhrf.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var CATEGORIES = [
	"regulator",
	"government",
	"community",
	"financier",
	"commercial",
	"ngo",
	"industry",
	"research"
];
var quadrant = (s) => s.influence > 5 ? s.interest > 5 ? "Manage closely" : "Keep satisfied" : s.interest > 5 ? "Keep informed" : "Monitor";
function Stakeholders() {
	const stakeholders = useGovernanceStakeholders();
	const canAuthor = useGovernanceCan("author");
	const [editing, setEditing] = (0, import_react.useState)(null);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Stakeholder Intelligence",
			desc: "Power and interest matrix and engagement ownership.",
			actions: canAuthor && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				onClick: () => setEditing("new"),
				children: "Add stakeholder"
			})
		}),
		stakeholders.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Loading, {}) : stakeholders.error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadError, { error: stakeholders.error }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-6 xl:grid-cols-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
				title: "Power and interest matrix",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative aspect-square w-full overflow-hidden rounded-lg border bg-muted/40",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "absolute inset-0 grid grid-cols-2 grid-rows-2 text-[11px] tracking-wide text-muted-foreground uppercase",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "border-r border-b p-2",
								children: "Keep satisfied"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "border-b p-2 text-right",
								children: "Manage closely"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex items-end border-r p-2",
								children: "Monitor"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex items-end justify-end p-2",
								children: "Keep informed"
							})
						]
					}), stakeholders.data.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "absolute -translate-x-1/2 translate-y-1/2",
						style: {
							left: `${Math.min(Math.max(s.interest * 10 - 5, 6), 94)}%`,
							bottom: `${Math.min(Math.max(s.influence * 10 - 5, 6), 94)}%`
						},
						title: `${s.name}: influence ${s.influence}, interest ${s.interest}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mx-auto h-3 w-3 rounded-full bg-primary ring-4 ring-primary/20" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-1 max-w-28 truncate text-center text-xs font-medium",
							children: s.name
						})]
					}, s.id))]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-2 flex justify-between text-xs text-muted-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "↑ Influence" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Interest →" })]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				title: "Stakeholders",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
					cols: [
						"Name",
						"Category",
						"Influence",
						"Interest",
						"Strategy",
						"Owner",
						"Last engaged",
						""
					],
					empty: "No stakeholders mapped yet.",
					rows: stakeholders.data.map((s) => [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-medium",
							children: s.name
						}),
						humanise(s.category),
						s.influence,
						s.interest,
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs",
							children: quadrant(s)
						}),
						s.owner_detail.name,
						formatDate(s.last_engaged_on),
						canAuthor ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "sm",
							variant: "ghost",
							onClick: () => setEditing(s),
							children: "Edit"
						}) : null
					])
				})
			})]
		}),
		editing && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StakeholderForm, {
			stakeholder: editing,
			onClose: () => setEditing(null)
		}, editing === "new" ? "new" : editing.id)
	] });
}
function StakeholderForm({ stakeholder, onClose }) {
	const people = useGovernancePeople();
	const create = useCreateGovernanceStakeholder();
	const update = useUpdateGovernanceStakeholder();
	const existing = stakeholder === "new" ? null : stakeholder;
	const [form, setForm] = (0, import_react.useState)(() => existing ? {
		name: existing.name,
		category: existing.category,
		influence: existing.influence,
		interest: existing.interest,
		owner: existing.owner,
		engagement_plan: existing.engagement_plan,
		last_engaged_on: existing.last_engaged_on
	} : {
		influence: 5,
		interest: 5
	});
	const set = (key, value) => setForm((f) => ({
		...f,
		[key]: value
	}));
	const done = {
		onSuccess: () => {
			toast.success("Stakeholder saved");
			onClose();
		},
		onError: (e) => toast.error(errorMessage(e))
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open: true,
		onOpenChange: (v) => !v && onClose(),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "max-h-[90dvh] w-[calc(100%_-_2rem)] overflow-y-auto sm:max-w-lg",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: existing ? `Edit ${existing.name}` : "Add stakeholder" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: "Influence and interest run from 1 (low) to 10 (high)." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "space-y-3",
				onSubmit: (e) => {
					e.preventDefault();
					const body = {
						...form,
						last_engaged_on: form.last_engaged_on || null
					};
					if (existing) update.mutate({
						id: existing.id,
						body
					}, done);
					else create.mutate(body, done);
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Name",
						htmlFor: "s-name",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "s-name",
							required: true,
							value: form.name ?? "",
							onChange: (e) => set("name", e.target.value)
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-3 sm:grid-cols-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Category",
								htmlFor: "s-cat",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									id: "s-cat",
									required: true,
									className: selectClass,
									value: form.category ?? "",
									onChange: (e) => set("category", e.target.value),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "",
										children: "Choose…"
									}), CATEGORIES.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: c,
										children: c === "ngo" ? "NGO" : humanise(c)
									}, c))]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Engagement owner",
								htmlFor: "s-owner",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									id: "s-owner",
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
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Influence (1 to 10)",
								htmlFor: "s-inf",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "s-inf",
									type: "number",
									min: 1,
									max: 10,
									required: true,
									value: form.influence ?? "",
									onChange: (e) => set("influence", Number(e.target.value))
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Interest (1 to 10)",
								htmlFor: "s-int",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "s-int",
									type: "number",
									min: 1,
									max: 10,
									required: true,
									value: form.interest ?? "",
									onChange: (e) => set("interest", Number(e.target.value))
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Last engaged",
								htmlFor: "s-last",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "s-last",
									type: "date",
									value: form.last_engaged_on ?? "",
									onChange: (e) => set("last_engaged_on", e.target.value)
								})
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Engagement plan",
						htmlFor: "s-plan",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
							id: "s-plan",
							rows: 3,
							value: form.engagement_plan ?? "",
							onChange: (e) => set("engagement_plan", e.target.value)
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap justify-between gap-2",
						children: [existing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							variant: "ghost",
							className: "text-destructive",
							onClick: () => update.mutate({
								id: existing.id,
								body: { is_active: false }
							}, done),
							children: "Retire stakeholder"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-2",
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
						})]
					})
				]
			})]
		})
	});
}
//#endregion
export { Stakeholders as component };
