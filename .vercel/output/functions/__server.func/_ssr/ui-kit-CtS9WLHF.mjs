import "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { w as ShieldAlert } from "../_libs/lucide-react.mjs";
require_react();
var import_jsx_runtime = require_jsx_runtime();
var DISCLAIMER = "Beldium issues an independent compliance verification record. It is not a government permit, licence, or customs clearance and does not replace any statutory approval.";
function Panel({ title, description, actions, children, className, bodyClassName }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: cn("card-surface overflow-hidden", className),
		children: [(title || actions) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "flex flex-wrap items-start justify-between gap-3 border-b border-border px-5 py-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [title && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "text-sm font-semibold tracking-tight",
				children: title
			}), description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-xs leading-relaxed text-muted-foreground",
				children: description
			})] }), actions && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-wrap items-center gap-2",
				children: actions
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: cn("px-5 py-4", bodyClassName),
			children
		})]
	});
}
function Stat({ label, value, hint, tone = "default", icon }) {
	const toneClass = {
		default: "text-foreground",
		success: "text-success",
		warning: "text-warning",
		danger: "text-destructive"
	}[tone];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "card-surface px-5 py-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-medium uppercase tracking-wider text-muted-foreground",
					children: label
				}), icon && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-muted-foreground",
					children: icon
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: cn("mt-2 font-display text-2xl font-semibold", toneClass),
				children: value
			}),
			hint && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-xs text-muted-foreground",
				children: hint
			})
		]
	});
}
var toneClasses = {
	neutral: "bg-secondary text-secondary-foreground border-border",
	info: "bg-accent text-accent-foreground border-transparent",
	success: "bg-success-soft text-success border-transparent",
	warning: "bg-warning-soft text-warning border-transparent",
	danger: "bg-danger-soft text-destructive border-transparent"
};
function Pill({ children, tone = "neutral", className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium whitespace-nowrap", toneClasses[tone], className),
		children
	});
}
var applicationStatusMap = {
	draft: {
		label: "Draft",
		tone: "neutral"
	},
	submitted: {
		label: "Submitted",
		tone: "info"
	},
	under_review: {
		label: "Under review",
		tone: "info"
	},
	awaiting_information: {
		label: "Awaiting information",
		tone: "warning"
	},
	conditionally_approved: {
		label: "Conditionally approved",
		tone: "warning"
	},
	approved: {
		label: "Approved",
		tone: "success"
	},
	rejected: {
		label: "Rejected",
		tone: "danger"
	}
};
function ApplicationStatusPill({ status }) {
	if (status === "not_started") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
		tone: "neutral",
		children: "Not started"
	});
	const s = applicationStatusMap[status];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
		tone: s.tone,
		children: s.label
	});
}
var docStatusMap = {
	pending: {
		label: "Pending review",
		tone: "neutral"
	},
	verified: {
		label: "Verified",
		tone: "success"
	},
	rejected: {
		label: "Rejected",
		tone: "danger"
	}
};
function DocStatusPill({ status }) {
	const s = docStatusMap[status];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
		tone: s.tone,
		children: s.label
	});
}
function FieldGrid({ fields }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
		className: "grid gap-x-8 gap-y-4 sm:grid-cols-2",
		children: fields.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-w-0",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
				className: "text-xs font-medium uppercase tracking-wider text-muted-foreground",
				children: f.label
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
				className: cn("mt-1 text-sm font-medium break-words", f.flag === "fail" && "text-destructive", f.flag === "warn" && "text-warning"),
				children: f.value
			})]
		}, f.label))
	});
}
function DisclaimerNote({ className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
		className: cn("flex items-start gap-2 rounded-lg border border-border bg-secondary px-3 py-2 text-xs leading-relaxed text-muted-foreground", className),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "mt-0.5 size-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: DISCLAIMER })]
	});
}
function ScoreBar({ value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "h-1.5 w-full overflow-hidden rounded-full bg-secondary",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: cn("h-full rounded-full", value >= 75 ? "bg-success" : value >= 55 ? "bg-warning" : "bg-destructive"),
			style: { width: `${value}%` }
		})
	});
}
//#endregion
export { Panel as a, Stat as c, FieldGrid as i, DisclaimerNote as n, Pill as o, DocStatusPill as r, ScoreBar as s, ApplicationStatusPill as t };
