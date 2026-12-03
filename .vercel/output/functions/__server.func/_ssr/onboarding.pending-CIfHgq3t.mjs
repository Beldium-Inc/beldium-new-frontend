import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { F as useCancelJoinRequest, Z as useMyJoinRequests } from "./queries-DekPZGz_.mjs";
import { t as useSignOut } from "./sign-out-CsvLx1AH.mjs";
import { S as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { Jt as Clock } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { i as MEMBERSHIP_ROLE_LABELS } from "./types-CcAr6ZJC.mjs";
import { t as AuthShell } from "./ui-DI3yY_7P.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/onboarding.pending-CIfHgq3t.js
var import_jsx_runtime = require_jsx_runtime();
/**
* The one screen a pending member sees (backend plan section 2): their
* request to join a company is waiting for the company administrator. No
* company data is shown until it is approved.
*/
function PendingPage() {
	const navigate = useNavigate();
	const requests = useMyJoinRequests();
	const cancel = useCancelJoinRequest();
	const signOut = useSignOut();
	const pending = (requests.data?.results ?? []).find((r) => r.status === "pending");
	if (requests.isPending) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthShell, {
		title: "Checking your request…",
		width: "sm",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted-foreground",
			children: "One moment."
		})
	});
	if (!pending) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AuthShell, {
		title: "No request is waiting",
		width: "sm",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted-foreground",
			children: "You have no pending request to join a company. If it was approved, sign in again to open the workspace. If it was declined or you were removed, you can ask to join again or register your own company."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-6 flex flex-wrap gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				size: "lg",
				onClick: () => navigate({ to: "/signin" }),
				children: "Sign in"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				size: "lg",
				variant: "outline",
				onClick: () => navigate({ to: "/onboarding/join" }),
				children: "Use a join code"
			})]
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AuthShell, {
		eyebrow: "Join an existing company",
		title: `Your request to join ${pending.organisation_name} is waiting for approval`,
		width: "sm",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-start gap-3 rounded-lg border border-warning/60 bg-warning/15 px-4 py-3 text-sm",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "mt-0.5 size-5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
				"You asked on ",
				new Date(pending.created_at).toLocaleDateString("en-GB"),
				" to join as",
				" ",
				MEMBERSHIP_ROLE_LABELS[pending.requested_role],
				". The company's administrator approves or declines it. You will get an email either way, and you will see nothing of the company until it is approved."
			] })]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-6 flex flex-wrap gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				size: "lg",
				variant: "outline",
				disabled: cancel.isPending,
				onClick: () => {
					if (!window.confirm(`Withdraw your request to join ${pending.organisation_name}?`)) return;
					cancel.mutateAsync(pending.id).then(() => toast.success("Request withdrawn")).catch((err) => toast.error("The request could not be withdrawn", { description: err instanceof Error ? err.message : "Please try again." }));
				},
				children: "Withdraw request"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				size: "lg",
				variant: "ghost",
				onClick: () => {
					signOut();
					navigate({ to: "/signin" });
				},
				children: "Sign out"
			})]
		})]
	});
}
//#endregion
export { PendingPage as component };
