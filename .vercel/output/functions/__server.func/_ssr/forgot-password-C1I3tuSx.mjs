import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as ApiError } from "./client-CU6z9Orn.mjs";
import { S as requestPasswordReset, n as confirmPasswordReset } from "./queries-DekPZGz_.mjs";
import { t as useSignOut } from "./sign-out-CsvLx1AH.mjs";
import { S as useNavigate, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { t as PasswordInput } from "./password-input-CLrpMJyv.mjs";
import { t as Route } from "./forgot-password-7lcCJZgx.mjs";
import { t as AuthShell } from "./ui-DI3yY_7P.mjs";
import { n as InputOTPGroup, r as InputOTPSlot, t as InputOTP } from "./input-otp-D2NlmYm3.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/forgot-password-C1I3tuSx.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/**
* Password reset by emailed code. Step one asks for the address; step two
* takes the six-digit code from the email and the new password. The server
* replies the same way whether or not the address has an account, so this page
* never says which it was.
*/
function ForgotPasswordPage() {
	const search = Route.useSearch();
	const navigate = useNavigate();
	const signOut = useSignOut();
	const [step, setStep] = (0, import_react.useState)("email");
	const [email, setEmail] = (0, import_react.useState)(search.email ?? "");
	const [code, setCode] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [confirm, setConfirm] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [errors, setErrors] = (0, import_react.useState)({});
	const sendCode = async () => {
		const address = email.trim();
		if (!address.includes("@")) {
			setErrors({ email: "Enter the email address you sign in with." });
			return;
		}
		setBusy(true);
		setErrors({});
		try {
			await requestPasswordReset(address);
			setStep("reset");
			toast.success("If an account uses that address, we've emailed it a reset code.");
		} catch (error) {
			toast.error(error instanceof ApiError && error.status === 429 ? "Too many attempts. Wait a few minutes and try again." : "We couldn't send a reset code. Try again.");
		} finally {
			setBusy(false);
		}
	};
	const resetPassword = async () => {
		const next = {};
		if (code.length !== 6) next["code"] = "Enter the six-digit code from the email.";
		if (password.length < 8) next["new_password"] = "Use at least 8 characters.";
		if (password !== confirm) next["confirm_password"] = "The passwords don't match.";
		setErrors(next);
		if (Object.keys(next).length) return;
		setBusy(true);
		try {
			await confirmPasswordReset({
				email: email.trim(),
				code,
				new_password: password,
				confirm_password: confirm
			});
			signOut();
			toast.success("Password changed. Sign in with your new password.");
			navigate({ to: "/signin" });
		} catch (error) {
			if (error instanceof ApiError) {
				const fields = error.fieldErrors();
				if (error.code === "invalid_verification_code") setErrors({ code: "That code is wrong or has expired. Check the email or send a new one." });
				else if (Object.keys(fields).length) setErrors(fields);
				else if (error.status === 429) toast.error("Too many attempts. Wait a few minutes and try again.");
				else toast.error(error.message);
			} else toast.error("We couldn't reset your password. Try again.");
		} finally {
			setBusy(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AuthShell, {
		width: "sm",
		eyebrow: "Account recovery",
		title: "Reset your password",
		description: step === "email" ? "Enter the email address you sign in with. We'll email you a six-digit code." : `Enter the code we emailed to ${email.trim()} and choose a new password.`,
		children: [step === "email" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			className: "space-y-5",
			onSubmit: (e) => {
				e.preventDefault();
				sendCode();
			},
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-1.5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "email",
						children: "Email address"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "email",
						type: "email",
						autoComplete: "email",
						value: email,
						onChange: (e) => setEmail(e.target.value),
						autoFocus: true
					}),
					errors["email"] && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-danger",
						children: errors["email"]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				type: "submit",
				size: "lg",
				className: "w-full",
				disabled: busy,
				children: busy ? "Sending…" : "Email me a reset code"
			})]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			className: "space-y-5",
			onSubmit: (e) => {
				e.preventDefault();
				resetPassword();
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Reset code" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputOTP, {
							maxLength: 6,
							value: code,
							onChange: (v) => setCode(v.replace(/\D/g, "")),
							disabled: busy,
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
						errors["code"] && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-danger",
							children: errors["code"]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "new-password",
							children: "New password"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PasswordInput, {
							id: "new-password",
							autoComplete: "new-password",
							value: password,
							onChange: (e) => setPassword(e.target.value)
						}),
						errors["new_password"] && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-danger",
							children: errors["new_password"]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "confirm-password",
							children: "Confirm new password"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PasswordInput, {
							id: "confirm-password",
							autoComplete: "new-password",
							value: confirm,
							onChange: (e) => setConfirm(e.target.value)
						}),
						errors["confirm_password"] && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-danger",
							children: errors["confirm_password"]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "submit",
					size: "lg",
					className: "w-full",
					disabled: busy,
					children: busy ? "Saving…" : "Set new password"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs text-muted-foreground",
					children: [
						"No email?",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "font-medium text-brand underline",
							disabled: busy,
							onClick: () => void sendCode(),
							children: "Send a new code"
						}),
						" ",
						"or",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "font-medium text-brand underline",
							onClick: () => {
								setStep("email");
								setCode("");
								setErrors({});
							},
							children: "use a different address"
						}),
						". Signing in again is needed on every device afterwards."
					]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mt-7 text-center text-xs text-muted-foreground",
			children: [
				"Remembered it?",
				" ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/signin",
					className: "font-medium text-brand underline",
					children: "Back to sign in"
				})
			]
		})]
	});
}
//#endregion
export { ForgotPasswordPage as component };
