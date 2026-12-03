import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/chips-Bi7SYxYa.js
var import_jsx_runtime = require_jsx_runtime();
var toneClass = {
	neutral: "bg-muted text-muted-foreground border-border",
	info: "bg-brand-soft text-brand border-brand-soft",
	success: "bg-success/50 text-success-foreground border-success",
	warning: "bg-warning/30 text-warning-foreground border-warning/60",
	danger: "bg-danger/25 text-danger-foreground border-danger/60",
	brand: "bg-brand text-brand-foreground border-brand"
};
function Chip({ tone = "neutral", children, className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium whitespace-nowrap", toneClass[tone], className),
		children
	});
}
var map = {
	Verified: "success",
	Approved: "success",
	Active: "success",
	Cleared: "success",
	Closed: "success",
	Operational: "success",
	Pass: "success",
	"Within Limit": "success",
	Certified: "success",
	Responded: "success",
	Completed: "success",
	Low: "success",
	Accepted: "success",
	Pending: "neutral",
	Queued: "neutral",
	Intake: "neutral",
	Scheduled: "info",
	"Under Review": "info",
	"In Progress": "info",
	"Care & Maintenance": "info",
	Minor: "info",
	Normal: "neutral",
	Expiring: "warning",
	Watch: "warning",
	Medium: "warning",
	"Info Requested": "warning",
	"Inspection Requested": "warning",
	"Awaiting Review": "warning",
	"Pass with Observations": "warning",
	"Due Inspection": "warning",
	Open: "warning",
	Major: "warning",
	High: "warning",
	Investigating: "warning",
	"Under Query": "warning",
	"More Info Requested": "warning",
	Requested: "warning",
	Rejected: "danger",
	Flagged: "danger",
	Expired: "danger",
	Suspended: "danger",
	Breach: "danger",
	Fail: "danger",
	Critical: "danger",
	Escalated: "danger",
	Overdue: "danger",
	Disputed: "danger",
	"Out of Service": "danger"
};
function StatusChip({ value, className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
		tone: map[value] ?? "neutral",
		className,
		children: value
	});
}
function RiskChip({ value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Chip, {
		tone: value === "Low" ? "success" : value === "Medium" ? "warning" : "danger",
		children: [value, " risk"]
	});
}
function ScorePill({ score }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Chip, {
		tone: score >= 80 ? "success" : score >= 60 ? "warning" : "danger",
		className: "font-semibold tabular-nums",
		children: [score, "/100"]
	});
}
//#endregion
export { StatusChip as i, RiskChip as n, ScorePill as r, Chip as t };
