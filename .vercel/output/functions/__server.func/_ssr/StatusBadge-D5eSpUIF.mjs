import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/StatusBadge-D5eSpUIF.js
var import_jsx_runtime = require_jsx_runtime();
var MAP = {
	pending: {
		label: "Pending",
		className: "bg-secondary text-secondary-foreground"
	},
	under_review: {
		label: "Under review",
		className: "bg-info/12 text-info border-info/30"
	},
	info_requested: {
		label: "Info requested",
		className: "bg-warning/15 text-warning-foreground border-warning/40"
	},
	flagged: {
		label: "Flagged",
		className: "bg-destructive/10 text-destructive border-destructive/30"
	},
	escalated: {
		label: "Escalated",
		className: "bg-primary text-primary-foreground border-primary"
	},
	verified: {
		label: "Verified",
		className: "bg-success/12 text-success border-success/30"
	},
	restricted: {
		label: "Restricted",
		className: "bg-warning/20 text-warning-foreground border-warning/50"
	},
	rejected: {
		label: "Rejected",
		className: "bg-destructive text-destructive-foreground border-destructive"
	},
	open: {
		label: "Open",
		className: "bg-destructive/10 text-destructive border-destructive/30"
	},
	remediation: {
		label: "In remediation",
		className: "bg-warning/15 text-warning-foreground border-warning/40"
	},
	closed: {
		label: "Closed",
		className: "bg-success/12 text-success border-success/30"
	},
	expired: {
		label: "Expired",
		className: "bg-destructive/10 text-destructive border-destructive/30"
	},
	clear: {
		label: "Clear",
		className: "bg-success/12 text-success border-success/30"
	},
	review: {
		label: "Review",
		className: "bg-warning/15 text-warning-foreground border-warning/40"
	},
	hit: {
		label: "Match",
		className: "bg-destructive text-destructive-foreground border-destructive"
	}
};
function StatusBadge({ status, className }) {
	const entry = MAP[status] ?? {
		label: status.replace(/_/g, " "),
		className: "bg-secondary text-secondary-foreground"
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("inline-flex items-center rounded-full border border-transparent px-2.5 py-0.5 text-xs font-medium capitalize whitespace-nowrap", entry.className, className),
		children: entry.label
	});
}
//#endregion
export { StatusBadge as t };
