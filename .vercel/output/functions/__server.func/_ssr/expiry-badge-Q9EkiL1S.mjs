import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/expiry-badge-Q9EkiL1S.js
var import_jsx_runtime = require_jsx_runtime();
var DAY_MS = 864e5;
/** Whole days from today to `date` (negative once it has passed). */
function daysUntil(date, today = /* @__PURE__ */ new Date()) {
	if (!date) return null;
	const target = Date.parse(date.length === 10 ? `${date}T00:00:00` : date);
	if (Number.isNaN(target)) return null;
	const start = new Date(today.getFullYear(), today.getMonth(), today.getDate()).getTime();
	return Math.round((target - start) / DAY_MS);
}
function expiryBand(days) {
	if (days === null) return "none";
	if (days < 0) return "expired";
	if (days <= 7) return "urgent";
	if (days <= 30) return "warning";
	if (days <= 90) return "notice";
	return "ok";
}
var bandClass = {
	expired: "border-danger/60 bg-danger/20 text-danger-foreground",
	urgent: "border-danger/60 bg-danger/20 text-danger-foreground",
	warning: "border-warning/60 bg-warning/25 text-warning-foreground",
	notice: "border-border bg-muted text-foreground",
	ok: "border-success/60 bg-success/30 text-success-foreground",
	none: "border-border bg-muted text-muted-foreground"
};
function expiryLabel(days, mode = "expiry") {
	if (mode === "due") {
		if (days === null) return "No due date";
		if (days < 0) return `Overdue by ${Math.abs(days)} day${days === -1 ? "" : "s"}`;
		if (days === 0) return "Due today";
		return `Due in ${days} day${days === 1 ? "" : "s"}`;
	}
	if (days === null) return "No expiry date";
	if (days < 0) return `Expired ${Math.abs(days)} day${days === -1 ? "" : "s"} ago`;
	if (days === 0) return "Expires today";
	return `Expires in ${days} day${days === 1 ? "" : "s"}`;
}
/**
* Pass either the expiry date or, when the server already worked it out,
* `days` (for example `days_to_expiry`). The server's figure wins.
*/
function ExpiryBadge({ date, days, className, compact = false, mode = "expiry" }) {
	const value = days ?? daysUntil(date);
	const band = expiryBand(value);
	const text = compact ? value === null ? "n/a" : value < 0 ? mode === "due" ? "Overdue" : "Expired" : `${value}d` : expiryLabel(value, mode);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		title: date ? `${mode === "due" ? "Due" : "Expiry"} date: ${date}` : void 0,
		className: cn("inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium whitespace-nowrap tabular-nums", bandClass[band], className),
		children: text
	});
}
//#endregion
export { daysUntil as n, ExpiryBadge as t };
