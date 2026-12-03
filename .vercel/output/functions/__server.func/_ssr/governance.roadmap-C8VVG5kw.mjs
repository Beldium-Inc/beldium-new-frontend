import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { B as useGovernanceMilestones, H as useGovernancePolicies, Q as useUpdateGovernanceMilestone, V as useGovernancePeople, a as PageHeader, c as StatusBadge, f as humanise, i as Loading, j as useGovernanceCan, l as errorMessage, m as selectClass, n as Field, o as Panel, r as LoadError, t as DataTable, u as formatDate, x as useCreateGovernanceMilestone } from "./ui-ndn5eUQo.mjs";
import { a as DialogHeader, n as DialogContent, o as DialogTitle, r as DialogDescription, t as Dialog } from "./dialog-DIo89e4g.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/governance.roadmap-C8VVG5kw.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var PHASES = [
	"design",
	"pilot",
	"rollout",
	"review"
];
var STATUSES = [
	"not_started",
	"on_track",
	"delayed",
	"complete"
];
var monthIndex = (iso) => {
	const [y, m] = iso.split("-").map(Number);
	return (y ?? 0) * 12 + ((m ?? 1) - 1);
};
function Roadmap() {
	const milestones = useGovernanceMilestones();
	const canAuthor = useGovernanceCan("author");
	const [view, setView] = (0, import_react.useState)("timeline");
	const [editing, setEditing] = (0, import_react.useState)(null);
	const window = (0, import_react.useMemo)(() => {
		const now = /* @__PURE__ */ new Date();
		const current = now.getFullYear() * 12 + now.getMonth();
		const first = Math.min(current, ...(milestones.data ?? []).map((m) => monthIndex(m.start_date)));
		return Array.from({ length: 12 }, (_, i) => first + i);
	}, [milestones.data]);
	const label = (index) => new Date(Math.floor(index / 12), index % 12, 1).toLocaleDateString("en-GB", {
		month: "short",
		year: "2-digit"
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Policy Roadmap & Implementation",
			desc: `${label(window[0])} to ${label(window[11])}`,
			actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex rounded-md border p-0.5",
				children: ["timeline", "table"].map((v) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					size: "sm",
					variant: view === v ? "default" : "ghost",
					onClick: () => setView(v),
					className: "capitalize",
					children: v
				}, v))
			}), canAuthor && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				onClick: () => setEditing("new"),
				children: "Add milestone"
			})] })
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, { children: milestones.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Loading, {}) : milestones.error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadError, { error: milestones.error }) : milestones.data.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "py-6 text-center text-sm text-muted-foreground",
			children: "No milestones yet."
		}) : view === "timeline" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "overflow-x-auto",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-[800px]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-[220px_repeat(12,1fr)] border-b pb-2 text-xs text-muted-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {}), window.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: label(m) }, m))]
				}), milestones.data.map((m) => {
					const start = Math.max(monthIndex(m.start_date) - window[0], 0);
					const end = Math.min(monthIndex(m.end_date) - window[0] + 1, 12);
					const visible = end > 0 && start < 12;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-[220px_repeat(12,1fr)] items-center border-b py-3 last:border-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							className: "pr-3 text-left text-sm disabled:cursor-default",
							disabled: !canAuthor,
							onClick: () => setEditing(m),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-medium",
								children: m.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-mono text-xs text-muted-foreground",
								children: m.policy_reference
							})]
						}), visible ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative h-6 rounded bg-muted",
							style: { gridColumn: `${start + 2} / ${end + 2}` },
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: `h-6 rounded ${m.status === "delayed" ? "bg-warning" : "bg-primary"}`,
								style: { width: `${Math.max(m.progress, 3)}%` }
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: `absolute inset-0 grid place-items-center text-xs font-medium ${m.progress >= 50 && m.status !== "delayed" ? "text-primary-foreground" : ""}`,
								children: [m.progress, "%"]
							})]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "col-span-12 text-xs text-muted-foreground",
							children: "Outside this window"
						})]
					}, m.id);
				})]
			})
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
			cols: [
				"Policy",
				"Phase",
				"Milestone",
				"Owner",
				"Start",
				"End",
				"KPI",
				"Progress",
				"Status",
				""
			],
			rows: milestones.data.map((m) => [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-mono text-xs",
					children: m.policy_reference
				}),
				humanise(m.phase),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-medium",
					children: m.name
				}),
				m.owner_detail.name,
				formatDate(m.start_date),
				formatDate(m.end_date),
				m.kpi,
				`${m.progress}%`,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { value: m.status }),
				canAuthor ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					size: "sm",
					variant: "ghost",
					onClick: () => setEditing(m),
					children: "Update"
				}) : null
			])
		}) }),
		editing && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MilestoneForm, {
			milestone: editing,
			onClose: () => setEditing(null)
		}, editing === "new" ? "new" : editing.id)
	] });
}
function MilestoneForm({ milestone, onClose }) {
	const people = useGovernancePeople();
	const policies = useGovernancePolicies();
	const create = useCreateGovernanceMilestone();
	const update = useUpdateGovernanceMilestone();
	const existing = milestone === "new" ? null : milestone;
	const [form, setForm] = (0, import_react.useState)(() => existing ? {
		policy: existing.policy,
		name: existing.name,
		phase: existing.phase,
		owner: existing.owner,
		start_date: existing.start_date,
		end_date: existing.end_date,
		progress: existing.progress,
		kpi: existing.kpi,
		status: existing.status
	} : {
		progress: 0,
		status: "not_started"
	});
	const set = (key, value) => setForm((f) => ({
		...f,
		[key]: value
	}));
	const done = {
		onSuccess: () => {
			toast.success("Milestone saved");
			onClose();
		},
		onError: (e) => toast.error(errorMessage(e))
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open: true,
		onOpenChange: (v) => !v && onClose(),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "max-h-[90dvh] w-[calc(100%_-_2rem)] overflow-y-auto sm:max-w-lg",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: existing ? "Update milestone" : "Add milestone" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: "A complete milestone is at 100 percent; one not started is at 0." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "space-y-3",
				onSubmit: (e) => {
					e.preventDefault();
					if (existing) update.mutate({
						id: existing.id,
						body: form
					}, done);
					else create.mutate(form, done);
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Policy",
						htmlFor: "m-policy",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							id: "m-policy",
							required: true,
							className: selectClass,
							value: form.policy ?? "",
							onChange: (e) => set("policy", e.target.value),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "",
								children: "Choose…"
							}), (policies.data ?? []).map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
								value: p.id,
								children: [
									p.reference,
									" ",
									p.title
								]
							}, p.id))]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Milestone",
						htmlFor: "m-name",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "m-name",
							required: true,
							value: form.name ?? "",
							onChange: (e) => set("name", e.target.value)
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-3 sm:grid-cols-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Phase",
								htmlFor: "m-phase",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									id: "m-phase",
									required: true,
									className: selectClass,
									value: form.phase ?? "",
									onChange: (e) => set("phase", e.target.value),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "",
										children: "Choose…"
									}), PHASES.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: p,
										children: humanise(p)
									}, p))]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Owner",
								htmlFor: "m-owner",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									id: "m-owner",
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
								label: "Start",
								htmlFor: "m-start",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "m-start",
									type: "date",
									required: true,
									value: form.start_date ?? "",
									onChange: (e) => set("start_date", e.target.value)
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "End",
								htmlFor: "m-end",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "m-end",
									type: "date",
									required: true,
									value: form.end_date ?? "",
									onChange: (e) => set("end_date", e.target.value)
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Status",
								htmlFor: "m-status",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									id: "m-status",
									className: selectClass,
									value: form.status ?? "not_started",
									onChange: (e) => set("status", e.target.value),
									children: STATUSES.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: s,
										children: humanise(s)
									}, s))
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Progress (%)",
								htmlFor: "m-progress",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "m-progress",
									type: "number",
									min: 0,
									max: 100,
									value: form.progress ?? 0,
									onChange: (e) => set("progress", Number(e.target.value))
								})
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "KPI",
						htmlFor: "m-kpi",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "m-kpi",
							value: form.kpi ?? "",
							onChange: (e) => set("kpi", e.target.value)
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
export { Roadmap as component };
