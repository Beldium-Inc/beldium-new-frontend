import { i as __toESM } from "../_runtime.mjs";
import { a as homeFor } from "./verticals-qj1aJwpj.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { r as useSession } from "./session-kMVJ3CWi.mjs";
import { A as useAcceptInvitation, J as useHasTokens, U as useCurrentUser, c as getOrganisation } from "./queries-DekPZGz_.mjs";
import { S as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { in as CircleCheck, it as MailOpen } from "../_libs/lucide-react.mjs";
import { i as MEMBERSHIP_ROLE_LABELS } from "./types-CcAr6ZJC.mjs";
import { t as AuthShell } from "./ui-DI3yY_7P.mjs";
import { i as useOnboarding } from "./store-CUZIKR3c.mjs";
import { t as Route } from "./onboarding.invite-DfhClUHg.mjs";
import { r as rememberInvitation, t as clearInvitation } from "./invite-BRA8WgmP.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/onboarding.invite-CUbHAWJn.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/**
* Where an email invitation lands. Accepting adds the person to the company
* with the role the administrator chose, with no second approval (decision
* D8). The invitation is tied to one email address, so the person must be
* signed in as that address.
*/
function InvitePage() {
	const { token } = Route.useSearch();
	const navigate = useNavigate();
	const hasTokens = useHasTokens();
	const me = useCurrentUser();
	const { session } = useSession();
	const { sector: onboardingSector } = useOnboarding();
	const sector = onboardingSector ?? session?.vertical ?? null;
	const accept = useAcceptInvitation();
	const [joined, setJoined] = (0, import_react.useState)(null);
	const [error, setError] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		if (token) rememberInvitation(token);
	}, [token]);
	if (!token) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthShell, {
		title: "This invitation link is incomplete",
		width: "sm",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted-foreground",
			children: "Open the link from the invitation email again, or ask your company administrator to send a new invitation."
		})
	});
	const doAccept = async () => {
		setError(null);
		try {
			const result = await accept.mutateAsync({
				token,
				sector
			});
			clearInvitation();
			const organisation = await getOrganisation(result.organisation_id).catch(() => null);
			setJoined({
				name: organisation?.name ?? "the company",
				role: result.role
			});
		} catch (err) {
			const message = err instanceof Error ? err.message : "";
			setError(/email|match/i.test(message) ? `This invitation was sent to a different email address than ${me.data?.email ?? "the one you are signed in with"}. Sign out, then sign in or create an account with the invited address.` : /expired|no longer|invalid|revoked|not found/i.test(message) ? "This invitation has expired or was withdrawn. Ask your company administrator to send a new one." : message || "The invitation could not be accepted. Please try again.");
		}
	};
	if (joined) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AuthShell, {
		title: `You have joined ${joined.name}`,
		width: "sm",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-start gap-3 rounded-lg border border-success/60 bg-success/20 px-4 py-3 text-sm",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "mt-0.5 size-5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
				"You are now a ",
				MEMBERSHIP_ROLE_LABELS[joined.role],
				" of ",
				joined.name,
				". You can open the company's workspace straight away."
			] })]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-6",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				size: "lg",
				onClick: () => session ? navigate({ to: homeFor(session.vertical, session.role) }) : navigate({ to: "/signin" }),
				children: session ? "Open my workspace" : "Sign in to your workspace"
			})
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AuthShell, {
		eyebrow: "Join an existing company",
		title: "You have been invited to a company on Beldium",
		description: "Accepting adds you to the company with the role your administrator chose. No further approval is needed.",
		width: "sm",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start gap-3 rounded-lg border border-border bg-card px-4 py-3 text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MailOpen, { className: "mt-0.5 size-5 shrink-0 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: hasTokens ? `You are signed in as ${me.data?.email ?? "…"}. The invitation must have been sent to this address.` : "Sign in, or create an account with the email address the invitation was sent to. You will come back here to accept." })]
			}),
			error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 rounded-lg border border-danger/50 bg-danger/10 px-4 py-3 text-sm",
				children: error
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6 flex flex-wrap gap-3",
				children: hasTokens ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					size: "lg",
					disabled: accept.isPending,
					onClick: doAccept,
					children: accept.isPending ? "Accepting…" : "Accept invitation"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					size: "lg",
					onClick: () => navigate({ to: "/signin" }),
					children: "Sign in"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					size: "lg",
					variant: "outline",
					onClick: () => navigate({ to: "/onboarding/account" }),
					children: "Create an account"
				})] })
			})
		]
	});
}
//#endregion
export { InvitePage as component };
