import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Textarea } from "./textarea-kko37XEX.mjs";
import { a as PageHeader, f as humanise, i as Loading, j as useGovernanceCan, k as useGovernanceAssessments, l as errorMessage, n as Field, o as Panel, r as LoadError, t as DataTable, v as useCreateGovernanceAssessment, w as useCreateGovernanceScenario } from "./ui-ndn5eUQo.mjs";
import { a as DialogHeader, n as DialogContent, o as DialogTitle, r as DialogDescription, t as Dialog } from "./dialog-DIo89e4g.mjs";
import { t as Checkbox } from "./checkbox-kt6FvQcE.mjs";
import { i as SliderTrack, n as SliderRange, r as SliderThumb, t as Slider$1 } from "../_libs/radix-ui__react-slider.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/governance.impact-ChtoTbrI.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Slider = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Slider$1, {
	ref,
	className: cn("relative flex w-full touch-none select-none items-center", className),
	...props,
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SliderTrack, {
		className: "relative h-1.5 w-full grow overflow-hidden rounded-full bg-primary/20",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SliderRange, { className: "absolute h-full bg-primary" })
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SliderThumb, { className: "block h-4 w-4 rounded-full border border-primary/50 bg-background shadow transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50" })]
}));
Slider.displayName = Slider$1.displayName;
function Impact() {
	const assessments = useGovernanceAssessments();
	const canAuthor = useGovernanceCan("author");
	const [selected, setSelected] = (0, import_react.useState)(null);
	const [costAdj, setCostAdj] = (0, import_react.useState)(0);
	const [benAdj, setBenAdj] = (0, import_react.useState)(0);
	const [creating, setCreating] = (0, import_react.useState)(false);
	const [addingScenario, setAddingScenario] = (0, import_react.useState)(false);
	const list = assessments.data ?? [];
	const current = list.find((a) => a.id === selected) ?? list[0];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Regulatory Impact Assessment",
			desc: current ? `${current.reference} · ${current.title} · ${current.currency} ${current.unit}, NPV over ${current.horizon_years} years at ${Number(current.discount_rate)}% discount rate.` : "Compare policy scenarios with cost benefit and sensitivity analysis.",
			actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				list.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
					"aria-label": "Assessment",
					className: `h-9 w-full rounded-md border border-input bg-background px-3 text-sm shadow-xs focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none w-64`,
					value: current?.id ?? "",
					onChange: (e) => setSelected(e.target.value),
					children: list.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
						value: a.id,
						children: [
							a.reference,
							" ",
							a.title
						]
					}, a.id))
				}),
				canAuthor && current && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "outline",
					onClick: () => setAddingScenario(true),
					children: "Add scenario"
				}),
				canAuthor && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					onClick: () => setCreating(true),
					children: "New assessment"
				})
			] })
		}),
		assessments.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Loading, {}) : assessments.error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadError, { error: assessments.error }) : !current ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "py-6 text-center text-sm text-muted-foreground",
			children: "No impact assessments yet."
		}) }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-6 lg:grid-cols-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
					title: "Scenario comparison",
					className: "lg:col-span-2",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
						cols: [
							"Scenario",
							"Cost",
							"Benefit",
							"Net",
							"BCR",
							"Data"
						],
						empty: "Add a scenario to compare.",
						rows: current.scenarios.map((s) => {
							const c = Number(s.cost) * (1 + costAdj / 100);
							const b = Number(s.benefit) * (1 + benAdj / 100);
							return [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-medium",
									children: s.name
								}),
								c.toFixed(1),
								b.toFixed(1),
								(b - c).toFixed(1),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-mono",
									children: c ? (b / c).toFixed(2) : "N/A"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `text-xs ${s.verified ? "text-success" : "text-warning"}`,
									children: s.verified ? "Verified" : "Estimated"
								})
							];
						})
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
					title: "Sensitivity analysis",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-6 text-sm",
						children: [[[
							"Implementation cost",
							costAdj,
							setCostAdj
						], [
							"Estimated benefits",
							benAdj,
							setBenAdj
						]].map(([label, value, setter]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-2 flex justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-mono",
								children: [
									value > 0 ? "+" : value < 0 ? "−" : "",
									Math.abs(value),
									"%"
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
							min: -30,
							max: 30,
							value: [value],
							onValueChange: (v) => setter(v[0] ?? 0),
							"aria-label": label
						})] }, label)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-muted-foreground",
							children: [current.assumptions || "No assumptions recorded.", " Adjustments here are a what-if view only and are not saved."]
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
					title: "Impact matrix (1 low to 5 high)",
					className: "lg:col-span-3",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
						cols: ["Category", ...current.scenarios.filter((s) => !s.is_baseline).map((s) => s.name)],
						rows: current.categories.map((category) => [humanise(category), ...current.scenarios.filter((s) => !s.is_baseline).map((s) => {
							const score = s.scores[category] ?? 0;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex gap-1",
								"aria-label": `${score} of 5`,
								children: [
									1,
									2,
									3,
									4,
									5
								].map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `h-2 w-6 rounded-sm ${n <= score ? "bg-primary" : "bg-muted"}` }, n))
							});
						})])
					})
				})
			]
		}),
		creating && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AssessmentForm, { onClose: (created) => {
			setCreating(false);
			if (created) setSelected(created.id);
		} }),
		addingScenario && current && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScenarioForm, {
			assessment: current,
			onClose: () => setAddingScenario(false)
		})
	] });
}
function AssessmentForm({ onClose }) {
	const create = useCreateGovernanceAssessment();
	const [form, setForm] = (0, import_react.useState)({
		currency: "USD",
		unit: "millions",
		horizon_years: 10,
		discount_rate: "8"
	});
	const set = (key, value) => setForm((f) => ({
		...f,
		[key]: value
	}));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open: true,
		onOpenChange: (v) => !v && onClose(),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "max-h-[90dvh] w-[calc(100%_-_2rem)] overflow-y-auto sm:max-w-lg",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "New impact assessment" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: "Add scenarios once the assessment exists." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "space-y-3",
				onSubmit: (e) => {
					e.preventDefault();
					create.mutate(form, {
						onSuccess: (a) => {
							toast.success(`${a.reference} created`);
							onClose(a);
						},
						onError: (err) => toast.error(errorMessage(err))
					});
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Title",
						htmlFor: "a-title",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "a-title",
							required: true,
							value: form.title ?? "",
							onChange: (e) => set("title", e.target.value)
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-3 sm:grid-cols-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Currency",
								htmlFor: "a-cur",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "a-cur",
									value: form.currency ?? "",
									onChange: (e) => set("currency", e.target.value)
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Unit",
								htmlFor: "a-unit",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "a-unit",
									value: form.unit ?? "",
									onChange: (e) => set("unit", e.target.value)
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Years",
								htmlFor: "a-years",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "a-years",
									type: "number",
									min: 1,
									max: 50,
									value: form.horizon_years ?? 10,
									onChange: (e) => set("horizon_years", Number(e.target.value))
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Discount %",
								htmlFor: "a-rate",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "a-rate",
									type: "number",
									step: "0.01",
									min: 0,
									max: 100,
									value: form.discount_rate ?? "",
									onChange: (e) => set("discount_rate", e.target.value)
								})
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Assumptions",
						htmlFor: "a-ass",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
							id: "a-ass",
							rows: 3,
							value: form.assumptions ?? "",
							onChange: (e) => set("assumptions", e.target.value)
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex justify-end gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							variant: "outline",
							onClick: () => onClose(),
							children: "Cancel"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "submit",
							disabled: create.isPending,
							children: "Create"
						})]
					})
				]
			})]
		})
	});
}
function ScenarioForm({ assessment, onClose }) {
	const create = useCreateGovernanceScenario();
	const [name, setName] = (0, import_react.useState)("");
	const [cost, setCost] = (0, import_react.useState)("");
	const [benefit, setBenefit] = (0, import_react.useState)("");
	const [verified, setVerified] = (0, import_react.useState)(false);
	const [baseline, setBaseline] = (0, import_react.useState)(false);
	const [scores, setScores] = (0, import_react.useState)({});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open: true,
		onOpenChange: (v) => !v && onClose(),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "max-h-[90dvh] w-[calc(100%_-_2rem)] overflow-y-auto sm:max-w-lg",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Add scenario" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogDescription, { children: [
				assessment.reference,
				" · ",
				assessment.currency,
				" ",
				assessment.unit
			] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "space-y-3",
				onSubmit: (e) => {
					e.preventDefault();
					create.mutate({
						assessment: assessment.id,
						name,
						cost: cost || "0",
						benefit: benefit || "0",
						verified,
						is_baseline: baseline,
						scores: baseline ? {} : scores,
						position: assessment.scenarios.length
					}, {
						onSuccess: () => {
							toast.success("Scenario added");
							onClose();
						},
						onError: (err) => toast.error(errorMessage(err))
					});
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Scenario name",
						htmlFor: "sc-name",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "sc-name",
							required: true,
							value: name,
							onChange: (e) => setName(e.target.value)
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Cost",
							htmlFor: "sc-cost",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "sc-cost",
								type: "number",
								step: "0.01",
								min: 0,
								value: cost,
								onChange: (e) => setCost(e.target.value)
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Benefit",
							htmlFor: "sc-ben",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "sc-ben",
								type: "number",
								step: "0.01",
								min: 0,
								value: benefit,
								onChange: (e) => setBenefit(e.target.value)
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "flex items-center gap-2 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
							checked: verified,
							onCheckedChange: (v) => setVerified(Boolean(v))
						}), " Figures come from verified data"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "flex items-center gap-2 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
							checked: baseline,
							onCheckedChange: (v) => setBaseline(Boolean(v))
						}), " This is the baseline (status quo)"]
					}),
					!baseline && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-2 gap-3 sm:grid-cols-3",
						children: assessment.categories.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: humanise(c),
							htmlFor: `sc-${c}`,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								id: `sc-${c}`,
								className: "h-9 w-full rounded-md border border-input bg-background px-3 text-sm shadow-xs focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
								value: scores[c] ?? "",
								onChange: (e) => setScores((s) => {
									const next = { ...s };
									if (e.target.value) next[c] = Number(e.target.value);
									else delete next[c];
									return next;
								}),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "",
									children: "Not scored"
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
						}, c))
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
							disabled: create.isPending,
							children: "Add"
						})]
					})
				]
			})]
		})
	});
}
//#endregion
export { Impact as component };
