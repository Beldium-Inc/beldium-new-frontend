import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { Q as useMyOrganisations } from "./queries-DekPZGz_.mjs";
import { n as useAuth } from "./auth-Vm7pVrJ0.mjs";
import { S as useNavigate, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { t as BeldiumLogo } from "./beldium-logo-Ct9i_Opf.mjs";
import { Bt as FileArchive, at as LogOut } from "../_libs/lucide-react.mjs";
import { t as GetHelpLink } from "./get-help-link-xUKMCp66.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/evidence-shell-Be3sgPvh.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var EVIDENCE_EXPORT_ROLES = /* @__PURE__ */ new Set([
	"owner",
	"admin",
	"compliance_manager",
	"mining_compliance_officer",
	"reviewer",
	"inspector"
]);
function canExportEvidence(user, organisations) {
	if (!user) return false;
	if (user.is_staff) return true;
	return organisations.some((org) => org.organisation_type === "compliance_partner" && org.verification_status === "verified" && org.my_role !== null && EVIDENCE_EXPORT_ROLES.has(org.my_role));
}
function useCanExportEvidence() {
	const { user, status } = useAuth();
	const organisations = useMyOrganisations();
	return {
		canExport: canExportEvidence(user, organisations.data?.results ?? []),
		isLoading: status === "loading" || !user?.is_staff && organisations.isLoading
	};
}
var ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
function parseIsoDate(value) {
	if (!ISO_DATE.test(value)) return null;
	const ms = Date.parse(`${value}T00:00:00Z`);
	if (Number.isNaN(ms)) return null;
	return new Date(ms).toISOString().slice(0, 10) === value ? ms : null;
}
/**
* Check a date range before sending it. Returns a message to show, or null
* when the range is fine. Same rules as the server: both dates YYYY-MM-DD,
* end on or after start, and no more than 92 calendar days including both ends.
*/
function checkEvidenceRange(startDate, endDate) {
	if (!startDate || !endDate) return "Choose a start date and an end date.";
	const start = parseIsoDate(startDate);
	const end = parseIsoDate(endDate);
	if (start === null || end === null) return "Dates must be real calendar dates.";
	if (end < start) return "The end date must be on or after the start date.";
	const days = Math.round((end - start) / 864e5) + 1;
	if (days > 92) return `The range is ${days} days. Choose 92 days or fewer.`;
	return null;
}
/**
* Page frame for the transaction evidence screens. They serve Beldium staff
* and verified compliance partners, who otherwise work inside different
* dashboards, so the frame stands on its own like the staff vetting desk.
*/
function EvidenceShell({ children }) {
	const { user, status, signOut } = useAuth();
	const navigate = useNavigate();
	const { canExport, isLoading } = useCanExportEvidence();
	(0, import_react.useEffect)(() => {
		if (status === "unauthenticated") navigate({ to: "/signin" });
	}, [status, navigate]);
	if (status === "loading" || status === "authenticated" && isLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center text-sm text-muted-foreground",
		children: "Loading…"
	});
	if (status === "unauthenticated") return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-muted/40",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "flex flex-wrap items-center justify-between gap-3 border-b border-border bg-surface px-4 py-4 sm:px-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/transactions",
				className: "flex items-center gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BeldiumLogo, { className: "size-9 rounded-2xl" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-display text-sm font-semibold",
					children: "Beldium"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[11px] uppercase tracking-wide text-muted-foreground",
					children: "Transaction evidence"
				})] })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "hidden text-sm text-muted-foreground sm:block",
						children: user?.email
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GetHelpLink, { compact: true }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "outline",
						size: "sm",
						onClick: () => void signOut().then(() => navigate({ to: "/signin" })),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "size-4" }), " Log out"]
					})
				]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
			className: "mx-auto max-w-6xl px-4 py-8",
			children: canExport ? children : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-md rounded-2xl border border-border bg-card p-8 text-center shadow-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display text-lg font-semibold",
					children: "Not available on this account"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Transaction evidence can be exported by Beldium staff and by members of a verified compliance partner firm."
				})]
			})
		})]
	});
}
/** A header link to the evidence screens, shown only to people who can export. */
function EvidenceExportLink({ className }) {
	const { canExport } = useCanExportEvidence();
	if (!canExport) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
		asChild: true,
		variant: "ghost",
		size: "sm",
		className: cn("gap-1.5", className),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/transactions",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileArchive, { className: "size-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "hidden md:inline",
				children: "Transaction evidence"
			})]
		})
	});
}
//#endregion
export { EvidenceShell as n, checkEvidenceRange as r, EvidenceExportLink as t };
