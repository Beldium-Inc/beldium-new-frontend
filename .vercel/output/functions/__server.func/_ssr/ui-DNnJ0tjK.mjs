import "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
require_react();
var import_jsx_runtime = require_jsx_runtime();
function Surface({ className, children, ...rest }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		...rest,
		className: cn("rounded-[24px] border border-border bg-card shadow-[var(--shadow-card)]", className),
		children
	});
}
function SectionTitle({ title, hint, action }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-wrap items-end justify-between gap-3 border-b border-border px-6 py-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
			className: "text-sm font-semibold tracking-wide text-navy uppercase",
			children: title
		}), hint ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 text-xs text-muted-foreground",
			children: hint
		}) : null] }), action]
	});
}
var toneClass = {
	neutral: "bg-muted text-muted-foreground border-border",
	info: "bg-pale text-navy border-pale",
	success: "bg-success text-success-foreground border-transparent",
	warning: "bg-warning/25 text-warning-foreground border-warning/40",
	danger: "bg-danger/20 text-danger-foreground border-danger/40",
	navy: "bg-navy text-navy-foreground border-navy"
};
function Pill({ tone = "neutral", children, className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium whitespace-nowrap", toneClass[tone], className),
		children
	});
}
var statusTone = {
	submitted: "info",
	in_review: "warning",
	info_requested: "warning",
	approved: "success",
	rejected: "danger",
	verified: "success",
	pending: "info",
	flagged: "danger",
	expired: "danger",
	registered: "info",
	in_transit: "info",
	received: "info",
	testing: "warning",
	reviewed: "info",
	certified: "success",
	pass: "success",
	fail: "danger",
	conditional: "warning",
	active: "success",
	revoked: "danger",
	draft: "neutral",
	open: "danger",
	capa_submitted: "warning",
	closed: "success",
	complete: "success",
	in_progress: "warning",
	minor: "info",
	major: "warning",
	critical: "danger",
	low: "info",
	medium: "warning",
	high: "danger"
};
function StatusPill({ value, className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
		tone: statusTone[value] ?? "neutral",
		className,
		children: value.replace(/_/g, " ")
	});
}
function Stat({ label, value, sub, tone = "navy" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Surface, {
		className: cn("p-5", tone === "navy" ? "bg-card" : "border-pale bg-pale/50"),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-medium tracking-wide text-muted-foreground uppercase",
				children: label
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 font-display text-3xl font-semibold text-navy",
				children: value
			}),
			sub ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-xs text-muted-foreground",
				children: sub
			}) : null
		]
	});
}
function Field({ label, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
		className: "text-xs font-medium tracking-wide text-muted-foreground uppercase",
		children: label
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
		className: "mt-1 text-sm font-medium text-navy",
		children: value
	})] });
}
function PageHeader({ eyebrow, title, description, actions }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mb-6 flex flex-wrap items-start justify-between gap-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
			eyebrow ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-semibold tracking-[0.18em] text-link uppercase",
				children: eyebrow
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-1 font-display text-2xl font-semibold text-navy sm:text-3xl",
				children: title
			}),
			description ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 max-w-2xl text-sm text-muted-foreground",
				children: description
			}) : null
		] }), actions ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex flex-wrap gap-2",
			children: actions
		}) : null]
	});
}
function EmptyState({ title, hint }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "px-6 py-12 text-center",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm font-medium text-navy",
			children: title
		}), hint ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 text-xs text-muted-foreground",
			children: hint
		}) : null]
	});
}
//#endregion
export { SectionTitle as a, Surface as c, Pill as i, Field as n, Stat as o, PageHeader as r, StatusPill as s, EmptyState as t };
