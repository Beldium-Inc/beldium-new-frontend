import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as ApiError } from "./client-CU6z9Orn.mjs";
import { n as useAuth } from "./auth-Vm7pVrJ0.mjs";
import { S as useNavigate, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { nt as Mail, pt as KeyRound } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as AuthenticatorSetup } from "./TwoStepSettings-BWd4M1ly.mjs";
import { i as ProgressHeader, t as AuthShell } from "./ui-DI3yY_7P.mjs";
import { n as InputOTPGroup, r as InputOTPSlot, t as InputOTP } from "./input-otp-D2NlmYm3.mjs";
import { i as useOnboarding } from "./store-CUZIKR3c.mjs";
import { r as joinsWithCode } from "./data-CUA4ob17.mjs";
import { n as pendingInvitation } from "./invite-BRA8WgmP.mjs";
import { t as Route } from "./onboarding.verify-DQWuLdXC.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/onboarding.verify-DkRpaFI4.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var RESEND_COOLDOWN_SECONDS = 45;
function ChannelShell({ icon, title, target, verified, dimmed, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: dimmed ? "rounded-[18px] border border-border bg-surface/40 p-5 opacity-60" : "rounded-[18px] border border-border bg-surface p-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-center justify-between gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "grid size-9 place-items-center rounded-[12px] bg-brand-soft text-brand",
					children: icon
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-display text-sm font-semibold",
					children: title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-muted-foreground",
					children: target || "Not provided"
				})] })]
			}), dimmed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "rounded-full border border-border bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground",
				children: "Unavailable"
			}) : verified ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "rounded-full border border-success/50 bg-success/30 px-2.5 py-1 text-xs font-medium",
				children: "Verified"
			}) : null]
		}), !verified && children]
	});
}
function EmailChannel({ email, verified, onVerified }) {
	const { confirmEmail, resendCode } = useAuth();
	const [code, setCode] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)(null);
	const [checking, setChecking] = (0, import_react.useState)(false);
	const [resending, setResending] = (0, import_react.useState)(false);
	const [seconds, setSeconds] = (0, import_react.useState)(RESEND_COOLDOWN_SECONDS);
	const [offerSignIn, setOfferSignIn] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (verified || seconds === 0) return;
		const timer = setTimeout(() => setSeconds((s) => s - 1), 1e3);
		return () => clearTimeout(timer);
	}, [seconds, verified]);
	const check = async (value) => {
		if (checking) return;
		setChecking(true);
		try {
			await confirmEmail({
				email,
				code: value
			});
			setError(null);
			setOfferSignIn(false);
			onVerified();
			toast.success("Email address confirmed.");
		} catch (cause) {
			setCode("");
			setError(cause instanceof ApiError ? cause.message : "That code could not be checked. Please try again.");
			if (cause instanceof ApiError && cause.code === "invalid_verification_code") setOfferSignIn(true);
		} finally {
			setChecking(false);
		}
	};
	const onChange = (value) => {
		setCode(value);
		if (error) setError(null);
		if (value.length === 6) check(value);
	};
	const resend = async () => {
		if (resending || seconds > 0) return;
		setResending(true);
		try {
			const { message } = await resendCode(email);
			toast.info(message);
			setSeconds(RESEND_COOLDOWN_SECONDS);
		} catch (cause) {
			toast.error(cause instanceof ApiError ? cause.message : "Could not send another code.");
		} finally {
			setResending(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChannelShell, {
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "size-4" }),
		title: "Email address",
		target: email,
		verified,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 space-y-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputOTP, {
					maxLength: 6,
					value: code,
					onChange,
					disabled: checking,
					containerClassName: "justify-start",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputOTPGroup, { children: [
						0,
						1,
						2,
						3,
						4,
						5
					].map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputOTPSlot, { index: i }, i)) })
				}),
				checking && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-muted-foreground",
					children: "Checking your code…"
				}),
				error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-danger",
					children: error
				}),
				offerSignIn && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs text-muted-foreground",
					children: [
						"Already verified this address?",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/signin",
							className: "font-medium text-brand underline",
							children: "Sign in instead"
						}),
						"."
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-3 text-xs text-muted-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "The code expires 10 minutes after it is sent." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "link",
						size: "sm",
						className: "h-auto p-0 text-xs",
						disabled: seconds > 0 || resending,
						onClick: () => void resend(),
						children: seconds > 0 ? `Resend code in ${seconds}s` : resending ? "Sending…" : "Resend code"
					})]
				})
			]
		})
	});
}
/**
* Two-step sign-in with an authenticator app, in place of the old SMS step.
* Setting up needs a signed-in account, and the token pair only arrives when
* the email code is consumed, so this stays locked until then.
*/
function AuthenticatorChannel({ email, enabled, emailVerified, later, onLater, onEnabled }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChannelShell, {
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, { className: "size-4" }),
		title: "Authenticator app",
		target: "Google Authenticator, Microsoft Authenticator, Authy or similar",
		verified: enabled,
		dimmed: !emailVerified,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-4 space-y-3",
			children: !emailVerified ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-muted-foreground",
				children: "Confirm your email address first. Setting up the app needs a signed-in account."
			}) : enabled ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-muted-foreground",
				children: "Two-step sign-in is on. Sign-in will ask for a code from the app after your password."
			}) : later ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-muted-foreground",
				children: "You can turn it on any time from the Security page of your dashboard."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground",
					children: "After your password, sign-in will ask for a 6-digit code from the app on your phone, so a stolen password alone cannot get into your account."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthenticatorSetup, {
					email,
					onDone: onEnabled
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "block text-xs text-muted-foreground underline-offset-4 hover:underline",
					onClick: onLater,
					children: "Set it up later from the Security page"
				})
			] })
		})
	});
}
function VerifyPage() {
	const { account, updateAccount, verifyChannel, role, orgPath, sector } = useOnboarding();
	const joining = orgPath === "existing" && joinsWithCode(sector, role);
	const { user, refetchUser } = useAuth();
	const navigate = useNavigate();
	const search = Route.useSearch();
	const email = (search.email ?? account.email).trim();
	const emailVerified = user ? Boolean(user.email_verified_at) : account.emailVerified;
	const mfaEnabled = Boolean(user?.mfa_enabled);
	const [setUpLater, setSetUpLater] = (0, import_react.useState)(false);
	const readyToContinue = emailVerified && (mfaEnabled || setUpLater);
	(0, import_react.useEffect)(() => {
		if (emailVerified && !account.emailVerified) verifyChannel("email");
	}, [
		emailVerified,
		account.emailVerified,
		verifyChannel
	]);
	(0, import_react.useEffect)(() => {
		if (search.email && search.email !== account.email) updateAccount({ email: search.email });
	}, [
		search.email,
		account.email,
		updateAccount
	]);
	const next = () => {
		const invitation = pendingInvitation();
		if (invitation) {
			navigate({
				to: "/onboarding/invite",
				search: { token: invitation }
			});
			return;
		}
		if (role === "independent" || sector === "quality" && role === "compliance-officer") navigate({ to: "/onboarding/application" });
		else if (orgPath === "existing") navigate({ to: "/onboarding/join" });
		else navigate({ to: "/onboarding/application" });
	};
	if (!email) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthShell, {
		title: "Verify your email",
		description: "We don't have an address to verify. Go back and create your account first.",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			size: "lg",
			onClick: () => navigate({ to: "/onboarding/account" }),
			children: "Back to account details"
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AuthShell, {
		title: "Verify your email address",
		description: "We sent a six-digit code to your email. Confirming it activates your account and signs you in. Then protect your account with an authenticator app.",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProgressHeader, {
				step: joining ? 6 : 5,
				total: joining ? 7 : 6,
				onBack: () => navigate({ to: "/onboarding/account" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmailChannel, {
					email,
					verified: emailVerified,
					onVerified: () => {
						verifyChannel("email");
						refetchUser();
					}
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthenticatorChannel, {
					email,
					enabled: mfaEnabled,
					emailVerified,
					later: setUpLater,
					onLater: () => setSetUpLater(true),
					onEnabled: () => void refetchUser()
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-7 flex flex-wrap gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					size: "lg",
					disabled: !readyToContinue,
					onClick: next,
					children: !emailVerified ? "Verify your email to continue" : readyToContinue ? "Continue" : "Set up your authenticator app to continue"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					size: "lg",
					variant: "ghost",
					onClick: () => navigate({ to: "/onboarding/account" }),
					children: "Change details"
				})]
			})
		]
	});
}
//#endregion
export { VerifyPage as component };
