import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { B as Plus } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { r as useBeldium } from "./store-CTEtNGpf.mjs";
import { t as AppShell } from "./shell-DFL8kWJu.mjs";
import { a as SectionTitle, c as Surface, i as Pill, o as Stat, r as PageHeader, s as StatusPill, t as EmptyState } from "./ui-DNnJ0tjK.mjs";
import { t as usePendingActions } from "./pending-actions-U4FGZO_Y.mjs";
import { t as ReasonDialog } from "./reason-dialog-DxdbI1MK.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/quality.nonconformities-CBqg4x0r.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function NonConformitiesPage() {
	const { state, role, raiseNonConformity, addCorrectiveAction, advanceCorrectiveAction, closeNonConformity } = useBeldium();
	const [open, setOpen] = import_react.useState(false);
	const [form, setForm] = import_react.useState({
		title: "",
		against: "Antwerp Assay Laboratories NV",
		severity: "major",
		detail: ""
	});
	const [capaDraft, setCapaDraft] = import_react.useState({});
	const actions = usePendingActions();
	const [closing, setClosing] = import_react.useState(null);
	const canRaise = role === "operator";
	const canRespond = role === "partner" || role === "operator";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			eyebrow: "Assurance",
			title: "Non-conformities & corrective actions",
			description: "Findings never disappear quietly. Each non-conformity carries an owner, a due date and evidence of closure before the partner's standing is restored.",
			actions: canRaise ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => setOpen((v) => !v),
				className: "inline-flex items-center gap-2 rounded-xl bg-navy px-4 py-2.5 text-sm font-semibold text-navy-foreground hover:bg-navy/90",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }), " Raise non-conformity"]
			}) : null
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-4 sm:grid-cols-2 xl:grid-cols-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Open",
					value: state.nonConformities.filter((n) => n.status === "open").length
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "CAPA submitted",
					value: state.nonConformities.filter((n) => n.status === "capa_submitted").length,
					tone: "pale"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Closed",
					value: state.nonConformities.filter((n) => n.status === "closed").length
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Actions overdue",
					value: state.nonConformities.flatMap((n) => n.capa).filter((c) => c.status !== "complete").length,
					sub: "pending completion"
				})
			]
		}),
		open && canRaise ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Surface, {
			className: "mt-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, { title: "New non-conformity" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-4 px-6 py-5 sm:grid-cols-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block sm:col-span-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-medium tracking-wide text-muted-foreground uppercase",
								children: "Title"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: form.title,
								onChange: (e) => setForm({
									...form,
									title: e.target.value
								}),
								placeholder: "e.g. Sample seal broken before laboratory receipt",
								className: "mt-1.5 w-full rounded-xl border border-border bg-background px-3 py-2 text-sm outline-none focus:border-link"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-medium tracking-wide text-muted-foreground uppercase",
								children: "Against"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: form.against,
								onChange: (e) => setForm({
									...form,
									against: e.target.value
								}),
								className: "mt-1.5 w-full rounded-xl border border-border bg-background px-3 py-2 text-sm outline-none focus:border-link"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-medium tracking-wide text-muted-foreground uppercase",
								children: "Severity"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: form.severity,
								onChange: (e) => setForm({
									...form,
									severity: e.target.value
								}),
								className: "mt-1.5 w-full rounded-xl border border-border bg-background px-3 py-2 text-sm outline-none focus:border-link",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "minor",
										children: "Minor"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "major",
										children: "Major"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "critical",
										children: "Critical"
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block sm:col-span-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-medium tracking-wide text-muted-foreground uppercase",
								children: "Detail"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								rows: 3,
								value: form.detail,
								onChange: (e) => setForm({
									...form,
									detail: e.target.value
								}),
								className: "mt-1.5 w-full rounded-2xl border border-border bg-background p-3 text-sm outline-none focus:border-link"
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "px-6 pb-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						disabled: actions.isBusy("raise"),
						onClick: async () => {
							if (!form.title.trim()) {
								toast.error("A title is required");
								return;
							}
							if (!await actions.run("raise", () => raiseNonConformity(form), "Non-conformity raised")) return;
							setForm((prev) => ({
								...prev,
								title: "",
								detail: ""
							}));
							setOpen(false);
						},
						className: "disabled:opacity-50 rounded-xl bg-navy px-4 py-2.5 text-sm font-semibold text-navy-foreground hover:bg-navy/90",
						children: "Raise finding"
					})
				})
			]
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-6 space-y-6",
			children: state.nonConformities.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Surface, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { title: "No non-conformities recorded" }) }) : state.nonConformities.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Surface, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
				title: `${n.ref} · ${n.title}`,
				hint: `Raised ${n.raisedAt} by ${n.raisedBy} against ${n.against}`,
				action: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, { value: n.severity }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, { value: n.status })]
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "px-6 py-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted-foreground",
						children: n.detail
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-5 text-xs font-semibold tracking-wide text-navy uppercase",
						children: "Corrective & preventive actions"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-2 divide-y divide-border rounded-2xl border border-border",
						children: n.capa.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "px-4 py-4 text-sm text-muted-foreground",
							children: "No actions submitted yet."
						}) : n.capa.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-2 px-4 py-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-medium text-navy",
								children: c.action
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-muted-foreground",
								children: [
									c.owner,
									" · due ",
									c.due
								]
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, { value: c.status }), canRespond && c.status !== "complete" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: actions.isBusy(`advance:${c.id}`),
									onClick: () => void actions.run(`advance:${c.id}`, () => advanceCorrectiveAction(n.id, c.id), "Action progressed"),
									className: "disabled:opacity-50 rounded-lg border border-border px-2.5 py-1.5 text-xs font-medium text-navy hover:border-link hover:text-link",
									children: "Advance"
								}) : null]
							})]
						}, c.id))
					}),
					canRespond && n.status !== "closed" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 flex flex-wrap gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: capaDraft[n.id] ?? "",
								onChange: (e) => setCapaDraft({
									...capaDraft,
									[n.id]: e.target.value
								}),
								placeholder: "Describe a corrective action",
								className: "min-w-[240px] flex-1 rounded-xl border border-border bg-background px-3 py-2 text-sm outline-none focus:border-link"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: actions.isBusy(`capa:${n.id}`),
								onClick: async () => {
									const text = (capaDraft[n.id] ?? "").trim();
									if (!text) {
										toast.error("Describe the action first");
										return;
									}
									if (await actions.run(`capa:${n.id}`, () => addCorrectiveAction(n.id, {
										action: text,
										owner: "Assigned partner",
										due: "2026-09-15",
										status: "open"
									}), "Corrective action submitted")) setCapaDraft((prev) => ({
										...prev,
										[n.id]: ""
									}));
								},
								className: "disabled:opacity-50 rounded-xl bg-navy px-4 py-2 text-sm font-semibold text-navy-foreground hover:bg-navy/90",
								children: "Submit action"
							}),
							role === "operator" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setClosing(n),
								disabled: actions.isBusy(`close:${n.id}`),
								className: "disabled:opacity-50 rounded-xl border border-success bg-success/40 px-4 py-2 text-sm font-semibold text-success-foreground",
								children: "Verify & close"
							}) : null
						]
					}) : null,
					n.status === "closed" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
						tone: "success",
						className: "mt-4",
						children: "Closure verified by the compliance operator"
					}) : null
				]
			})] }, n.id))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReasonDialog, {
			open: closing !== null,
			onOpenChange: (next) => {
				if (!next) setClosing(null);
			},
			title: "Close this non-conformity?",
			description: "Closing records that the corrective actions were verified. The reason is kept on the record.",
			confirmLabel: "Verify and close",
			busy: closing !== null && actions.isBusy(`close:${closing.id}`),
			onConfirm: async (reason) => {
				if (!closing) return false;
				const ok = await actions.run(`close:${closing.id}`, () => closeNonConformity(closing.id, reason), "Non-conformity closed");
				if (ok) setClosing(null);
				return ok;
			}
		})
	] });
}
var SplitComponent = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NonConformitiesPage, {}) });
//#endregion
export { SplitComponent as component };
