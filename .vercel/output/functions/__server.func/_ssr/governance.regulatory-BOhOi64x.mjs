import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { n as useAuth } from "./auth-Vm7pVrJ0.mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Textarea } from "./textarea-kko37XEX.mjs";
import { t as GOVERNANCE_SECTORS } from "./governance-dZkCN9Oi.mjs";
import { D as useEscalateGovernanceFinding, F as useGovernanceFindings, _ as useCloseGovernanceFinding, a as PageHeader, c as StatusBadge, i as Loading, j as useGovernanceCan, l as errorMessage, m as selectClass, n as Field, o as Panel, r as LoadError, rt as useVerifyGovernanceFinding, t as DataTable, u as formatDate, y as useCreateGovernanceFinding } from "./ui-ndn5eUQo.mjs";
import { a as DialogHeader, n as DialogContent, o as DialogTitle, r as DialogDescription, t as Dialog } from "./dialog-DIo89e4g.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/governance.regulatory-BOhOi64x.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Regulatory() {
	const findings = useGovernanceFindings();
	const { user } = useAuth();
	const canAuthor = useGovernanceCan("author");
	const canReview = useGovernanceCan("review");
	const [creating, setCreating] = (0, import_react.useState)(false);
	const [acting, setActing] = (0, import_react.useState)(null);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Regulatory Analysis & Review",
			desc: "Each finding records its source, who recorded it, who verified it and when. A finding is verified by someone other than the person who recorded it.",
			actions: canAuthor && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				onClick: () => setCreating(true),
				children: "Register requirement"
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, { children: findings.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Loading, {}) : findings.error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadError, { error: findings.error }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
			cols: [
				"Ref",
				"Requirement",
				"Authority",
				"Gap / finding",
				"Recorded by",
				"Verified by",
				"Date",
				"Status",
				""
			],
			empty: "No regulatory requirements registered.",
			rows: findings.data.map((f) => [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-mono text-xs",
					children: f.reference
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "font-medium",
					children: f.requirement
				}), f.instrument && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-xs text-muted-foreground",
					children: f.instrument
				})] }),
				f.authority,
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-xs",
					children: [f.gap || /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-muted-foreground",
						children: "None identified"
					}), f.resolution && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-1 text-xs text-success",
						children: ["Resolved: ", f.resolution]
					})]
				}),
				f.recorded_by.name,
				f.verified_by?.name ?? "",
				formatDate(f.created_at),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, {
					value: f.status,
					label: f.status_label
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex gap-1",
					children: [
						canReview && f.status === "pending_verification" && f.recorded_by.id !== user?.id && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "sm",
							variant: "ghost",
							onClick: () => setActing({
								finding: f,
								kind: "verify"
							}),
							children: "Verify"
						}),
						(canReview || canAuthor) && !["escalated", "closed"].includes(f.status) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "sm",
							variant: "ghost",
							onClick: () => setActing({
								finding: f,
								kind: "escalate"
							}),
							children: "Escalate"
						}),
						canReview && ["verified", "escalated"].includes(f.status) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "sm",
							variant: "ghost",
							onClick: () => setActing({
								finding: f,
								kind: "close"
							}),
							children: "Close"
						})
					]
				})
			])
		}) }),
		creating && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FindingForm, { onClose: () => setCreating(false) }),
		acting && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FindingAction, {
			acting,
			onClose: () => setActing(null)
		}, `${acting.finding.id}-${acting.kind}`)
	] });
}
function FindingAction({ acting, onClose }) {
	const verify = useVerifyGovernanceFinding();
	const escalate = useEscalateGovernanceFinding();
	const close = useCloseGovernanceFinding();
	const [text, setText] = (0, import_react.useState)("");
	const { finding, kind } = acting;
	const title = {
		verify: "Verify finding",
		escalate: "Escalate finding",
		close: "Close finding"
	}[kind];
	const required = kind !== "verify";
	const done = {
		onSuccess: () => {
			toast.success(`${finding.reference}: ${title.toLowerCase()} recorded`);
			onClose();
		},
		onError: (e) => toast.error(errorMessage(e))
	};
	const submit = () => {
		if (kind === "verify") verify.mutate({
			id: finding.id,
			comment: text
		}, done);
		else if (kind === "escalate") escalate.mutate({
			id: finding.id,
			comment: text
		}, done);
		else close.mutate({
			id: finding.id,
			resolution: text
		}, done);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open: true,
		onOpenChange: (v) => !v && onClose(),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: title }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogDescription, { children: [
				finding.reference,
				" · ",
				finding.requirement
			] })] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: kind === "close" ? "How the gap was resolved (required)" : kind === "escalate" ? "Reason (required)" : "Verification note",
				htmlFor: "finding-text",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
					id: "finding-text",
					value: text,
					onChange: (e) => setText(e.target.value)
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex justify-end gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "outline",
					onClick: onClose,
					children: "Cancel"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					disabled: required && !text.trim() || verify.isPending || escalate.isPending || close.isPending,
					onClick: submit,
					children: title
				})]
			})
		] })
	});
}
function FindingForm({ onClose }) {
	const create = useCreateGovernanceFinding();
	const [form, setForm] = (0, import_react.useState)({ sector: "all" });
	const set = (key, value) => setForm((f) => ({
		...f,
		[key]: value
	}));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open: true,
		onOpenChange: (v) => !v && onClose(),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "max-h-[90dvh] w-[calc(100%_-_2rem)] overflow-y-auto sm:max-w-lg",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Register requirement" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: "Record the requirement, its authority and any gap found. It stays pending until another reviewer verifies it." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "space-y-3",
				onSubmit: (e) => {
					e.preventDefault();
					create.mutate(form, {
						onSuccess: (f) => {
							toast.success(`${f.reference} registered`);
							onClose();
						},
						onError: (err) => toast.error(errorMessage(err))
					});
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Requirement",
						htmlFor: "f-req",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "f-req",
							required: true,
							value: form.requirement ?? "",
							onChange: (e) => set("requirement", e.target.value),
							placeholder: "Mining Act s.42: Community Development Agreement"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Instrument",
						htmlFor: "f-inst",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "f-inst",
							value: form.instrument ?? "",
							onChange: (e) => set("instrument", e.target.value)
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-3 sm:grid-cols-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Authority",
							htmlFor: "f-auth",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "f-auth",
								required: true,
								value: form.authority ?? "",
								onChange: (e) => set("authority", e.target.value)
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Sector",
							htmlFor: "f-sector",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								id: "f-sector",
								className: selectClass,
								value: form.sector ?? "all",
								onChange: (e) => set("sector", e.target.value),
								children: GOVERNANCE_SECTORS.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: s.value,
									children: s.label
								}, s.value))
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Gap or finding",
						htmlFor: "f-gap",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
							id: "f-gap",
							rows: 2,
							value: form.gap ?? "",
							onChange: (e) => set("gap", e.target.value)
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Source",
						htmlFor: "f-src",
						hint: "Where the requirement or gap was found: a document, link or meeting.",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "f-src",
							value: form.source ?? "",
							onChange: (e) => set("source", e.target.value)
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
							disabled: create.isPending,
							children: "Register"
						})]
					})
				]
			})]
		})
	});
}
//#endregion
export { Regulatory as component };
