import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { r as useSession } from "./session-kMVJ3CWi.mjs";
import { n as useAuth } from "./auth-Vm7pVrJ0.mjs";
import { t as useSignOut } from "./sign-out-CsvLx1AH.mjs";
import { S as useNavigate, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { t as BeldiumLogo } from "./beldium-logo-Ct9i_Opf.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { I as useGovernanceInvitationPreview, h as useAcceptGovernanceInvitation, l as errorMessage, r as LoadError, u as formatDate } from "./ui-ndn5eUQo.mjs";
import { t as Route } from "./governance.invitation-DUMEodxN.mjs";
import { t as AccountGate } from "./account-gate-BFTdr0rM.mjs";
import { i as rememberGovernanceInvitation, n as governanceSeat, t as clearGovernanceInvitation } from "./access-Bxzy_Xir.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/governance.invitation-DoauJfz1.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function InvitationPage() {
	const { token = "" } = Route.useSearch();
	const preview = useGovernanceInvitationPreview(token);
	const { user } = useAuth();
	const accept = useAcceptGovernanceInvitation();
	const { signIn: startSession } = useSession();
	const signOut = useSignOut();
	const navigate = useNavigate();
	(0, import_react.useEffect)(() => {
		if (token) rememberGovernanceInvitation(token);
	}, [token]);
	const invitation = preview.data;
	const wrongAccount = invitation && user && user.email.toLowerCase() !== invitation.email.toLowerCase();
	const acceptNow = () => accept.mutate(token, {
		onSuccess: (member) => {
			clearGovernanceInvitation();
			startSession("governance", governanceSeat(member.role));
			toast.success(`Welcome. You joined as ${member.role_label}.`);
			navigate({ to: "/governance/dashboard" });
		},
		onError: (e) => toast.error(errorMessage(e))
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center p-6",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-md space-y-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BeldiumLogo, { className: "h-12 w-12" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "font-display text-xl font-semibold",
					children: "Beldium"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-sm text-muted-foreground",
					children: "Governance & Risk"
				})] })]
			}), !token ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Unavailable, { message: "This page needs the link from your invitation email." }) : preview.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted-foreground",
				children: "Checking your invitation…"
			}) : preview.error || !invitation ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Unavailable, { message: preview.error ? errorMessage(preview.error) : "This invitation link is not valid." }) : invitation.status !== "pending" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Unavailable, {
				message: `This invitation is ${invitation.status}. Ask your administrator for a new one if you still need access.`,
				clear: true
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display text-2xl font-semibold",
					children: "You’re invited"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1 border-y py-4 text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: invitation.email }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-medium",
							children: invitation.role_label
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-muted-foreground",
							children: invitation.organisation
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-muted-foreground",
							children: ["Expires ", formatDate(invitation.expires_at)]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccountGate, {
					email: invitation.email,
					onSignInClick: () => rememberGovernanceInvitation(token),
					children: wrongAccount ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadError, { error: /* @__PURE__ */ new Error(`You are signed in as ${user.email}. This invitation is for ${invitation.email}.`) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "outline",
							onClick: signOut,
							children: "Sign out and switch account"
						})]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						className: "w-full",
						disabled: accept.isPending,
						onClick: acceptNow,
						children: accept.isPending ? "Accepting…" : "Accept invitation"
					})
				})
			] })]
		})
	});
}
function Unavailable({ message, clear }) {
	(0, import_react.useEffect)(() => {
		if (clear) clearGovernanceInvitation();
	}, [clear]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "font-display text-2xl font-semibold",
			children: "Invitation unavailable"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted-foreground",
			children: message
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			asChild: true,
			variant: "outline",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/signin",
				children: "Back to sign in"
			})
		})
	] });
}
//#endregion
export { InvitationPage as component };
