import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/compliance-ui-Dowmjn2B.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Card = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	ref,
	className: cn("rounded-xl border bg-card text-card-foreground shadow", className),
	...props
}));
Card.displayName = "Card";
var CardHeader = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	ref,
	className: cn("flex flex-col space-y-1.5 p-6", className),
	...props
}));
CardHeader.displayName = "CardHeader";
var CardTitle = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	ref,
	className: cn("font-semibold leading-none tracking-tight", className),
	...props
}));
CardTitle.displayName = "CardTitle";
var CardDescription = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	ref,
	className: cn("text-sm text-muted-foreground", className),
	...props
}));
CardDescription.displayName = "CardDescription";
var CardContent = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	ref,
	className: cn("p-6 pt-0", className),
	...props
}));
CardContent.displayName = "CardContent";
var CardFooter = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	ref,
	className: cn("flex items-center p-6 pt-0", className),
	...props
}));
CardFooter.displayName = "CardFooter";
function StatCard({ label, value, hint, tone = "default", icon }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
		className: "rounded-2xl border-border/70 shadow-card",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
			className: "flex items-start justify-between gap-3 p-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-medium uppercase tracking-wide text-muted-foreground",
						children: label
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 font-heading text-3xl font-semibold text-primary",
						children: value
					}),
					hint ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-xs text-muted-foreground",
						children: hint
					}) : null
				]
			}), icon ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: cn("flex size-10 shrink-0 items-center justify-center rounded-xl", {
					default: "bg-muted text-foreground",
					success: "bg-success text-success-foreground",
					warning: "bg-warning/40 text-warning-foreground",
					danger: "bg-danger/25 text-danger-foreground",
					info: "bg-brand-soft text-brand"
				}[tone]),
				children: icon
			}) : null]
		})
	});
}
function Panel({ title, description, actions, children, className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
		className: cn("rounded-2xl border-border/70 shadow-card", className),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
			className: "flex flex-row flex-wrap items-start justify-between gap-3 pb-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
				className: "font-heading text-base font-semibold text-primary",
				children: title
			}), description ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-muted-foreground",
				children: description
			}) : null] }), actions]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
			className: "pt-0",
			children
		})]
	});
}
var STATUS_TONES = {
	neutral: "bg-muted text-muted-foreground",
	info: "bg-brand-soft text-brand",
	success: "bg-success text-success-foreground",
	warning: "bg-warning/40 text-warning-foreground",
	danger: "bg-danger/25 text-danger-foreground",
	brand: "bg-primary text-primary-foreground"
};
function StatusPill({ children, tone = "neutral" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium", STATUS_TONES[tone]),
		children
	});
}
function toneForStatus(status) {
	const s = status.toLowerCase();
	if ([
		"approved",
		"authorised",
		"active",
		"valid",
		"closed",
		"completed",
		"available",
		"verified"
	].includes(s)) return "success";
	if ([
		"pending",
		"under review",
		"pending authorisation",
		"scheduled",
		"in progress",
		"under investigation",
		"info-requested",
		"conditional",
		"expiring",
		"quarantine",
		"allocated",
		"action required",
		"attention",
		"minor",
		"medium"
	].includes(s)) return "warning";
	if ([
		"rejected",
		"suspended",
		"declined",
		"overdue",
		"open",
		"critical",
		"major",
		"high",
		"missing"
	].includes(s)) return "danger";
	return "info";
}
function Field({ label, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-xl bg-muted/60 px-4 py-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-xs uppercase tracking-wide text-muted-foreground",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 text-sm font-medium text-foreground",
			children: value
		})]
	});
}
//#endregion
export { toneForStatus as a, StatusPill as i, Panel as n, StatCard as r, Field as t };
