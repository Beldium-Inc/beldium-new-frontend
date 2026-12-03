import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as ApiError } from "./client-CU6z9Orn.mjs";
import { n as useAuth } from "./auth-Vm7pVrJ0.mjs";
import { S as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { t as PasswordInput } from "./password-input-CLrpMJyv.mjs";
import { i as ProgressHeader, t as AuthShell } from "./ui-DI3yY_7P.mjs";
import { t as Checkbox } from "./checkbox-kt6FvQcE.mjs";
import { n as passwordProblem, t as PasswordGuide } from "./password-guide-DO52AZ8n.mjs";
import { i as useOnboarding } from "./store-CUZIKR3c.mjs";
import { r as joinsWithCode } from "./data-CUA4ob17.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/onboarding.account-BDftsVaP.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var DEFAULT_COUNTRY_CODE = "234";
/**
* Turn a phone number typed in any common format into E.164.
*  - "08012345678" (11-digit local, leading 0)      -> "+2348012345678"
*  - "8012345678" (10-digit local, no leading 0)     -> "+2348012345678"
*  - "2348012345678" (country code, no +)            -> "+2348012345678"
*  - "+2348012345678" (already E.164)                -> unchanged
* Anything else is returned with non-digits stripped and a leading "+",
* since the backend only ever rejects a missing "+" or a leading zero.
*/
function formatPhoneNumber(raw) {
	const hadPlus = raw.trim().startsWith("+");
	const digits = raw.replace(/\D/g, "");
	if (!digits) return "";
	if (hadPlus) return `+${digits.replace(/^0+/, "")}`;
	if (digits.length === 11 && digits.startsWith("0")) return `+${DEFAULT_COUNTRY_CODE}${digits.slice(1)}`;
	if (digits.length === 10) return `+${DEFAULT_COUNTRY_CODE}${digits}`;
	if (digits.startsWith(DEFAULT_COUNTRY_CODE) && digits.length === 13) return `+${digits}`;
	if (digits.length >= 8 && digits.length <= 15) return `+${digits}`;
	return `+${digits}`;
}
/** True once the value matches the backend's E.164 rule. */
function isValidPhoneNumber(value) {
	return /^\+[1-9]\d{7,14}$/.test(value);
}
/**
* A phone field that accepts whatever format the user types (local, with or
* without a leading zero, with or without a country code) and normalises it
* to E.164 once they leave the field, so the backend's strict format check
* never surfaces as an error for a number entered by local convention.
* Formatting on blur (not every keystroke) avoids fighting the cursor while
* the user is still typing a partial number.
*/
var PhoneInput = import_react.forwardRef(({ value, onChange, onBlur, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
		type: "tel",
		inputMode: "tel",
		ref,
		value,
		onChange: (e) => {
			const raw = e.target.value;
			onChange(raw.replace(/(?!^)\+|[^\d+\s]/g, ""));
		},
		onBlur: (e) => {
			if (e.target.value.trim()) onChange(formatPhoneNumber(e.target.value));
			onBlur?.(e);
		},
		...props
	});
});
PhoneInput.displayName = "PhoneInput";
var BACKEND_FIELD_TO_INPUT = {
	email: "email",
	password: "password",
	confirm_password: "confirmPassword",
	agreed_terms: "terms",
	phone_number: "phone",
	first_name: "fullName",
	last_name: "fullName"
};
function AccountPage() {
	const { account, updateAccount, orgPath, sector, role } = useOnboarding();
	const joining = orgPath === "existing" && joinsWithCode(sector, role);
	const { signUp } = useAuth();
	const navigate = useNavigate();
	const [errors, setErrors] = (0, import_react.useState)({});
	const [submitting, setSubmitting] = (0, import_react.useState)(false);
	const [confirmPassword, setConfirmPassword] = (0, import_react.useState)("");
	const submit = async () => {
		if (submitting) return;
		const e = {};
		if (account.fullName.trim().length < 3) e["fullName"] = "Enter your full name.";
		if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(account.email.trim())) e["email"] = "Enter a valid work email address.";
		if (!isValidPhoneNumber(formatPhoneNumber(account.phone))) e["phone"] = "Enter the number in international format, including the country code, e.g. +234 803 000 0000.";
		const weak = passwordProblem(account.password);
		if (weak) e["password"] = weak;
		if (confirmPassword !== account.password) e["confirmPassword"] = "Both passwords must match.";
		if (!account.acceptedTerms) e["terms"] = "You must accept the platform terms.";
		setErrors(e);
		if (Object.keys(e).length > 0) return;
		const parts = account.fullName.trim().split(/\s+/);
		const email = account.email.trim();
		setSubmitting(true);
		try {
			await signUp({
				email,
				password: account.password,
				confirm_password: confirmPassword,
				agreed_terms: account.acceptedTerms,
				first_name: parts[0] ?? "",
				last_name: parts.slice(1).join(" "),
				phone_number: formatPhoneNumber(account.phone)
			});
			updateAccount({ emailVerified: false });
			toast.success("Account created. We emailed you a six-digit code.");
			navigate({
				to: "/onboarding/verify",
				search: { email }
			});
		} catch (error) {
			if (!(error instanceof ApiError)) {
				toast.error("Could not create your account. Please try again.");
				return;
			}
			const fromApi = {};
			for (const [field, message] of Object.entries(error.fieldErrors())) {
				const input = BACKEND_FIELD_TO_INPUT[field.split(".")[0] ?? ""];
				if (input) fromApi[input] = message;
			}
			if (Object.keys(fromApi).length > 0) setErrors(fromApi);
			toast.error(error.message);
			if (fromApi["email"]?.toLowerCase().includes("already exists")) setErrors({ email: "That email already has an account. Verify it or sign in instead." });
		} finally {
			setSubmitting(false);
		}
	};
	const strength = Math.min(4, [
		account.password.length >= 8,
		/[A-Z]/.test(account.password),
		/[0-9]/.test(account.password),
		/[^A-Za-z0-9]/.test(account.password)
	].filter(Boolean).length);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AuthShell, {
		title: "Create your account",
		description: joining ? "These details identify you as a user. Once your email is verified, your request goes to the organisation's administrators for approval." : "These details identify you as a user. Organisation information is captured in the next stage.",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProgressHeader, {
				step: joining ? 5 : 4,
				total: joining ? 7 : 6,
				onBack: () => navigate({ to: joining ? "/onboarding/join" : "/onboarding/role" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-5 sm:grid-cols-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "fullName",
								children: "Full name"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "fullName",
								value: account.fullName,
								onChange: (ev) => updateAccount({ fullName: ev.target.value }),
								placeholder: "Amina Bello",
								autoComplete: "name"
							}),
							errors["fullName"] && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-danger",
								children: errors["fullName"]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "jobTitle",
							children: "Job title"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "jobTitle",
							value: account.jobTitle,
							onChange: (ev) => updateAccount({ jobTitle: ev.target.value }),
							placeholder: "Compliance Manager"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "email",
								children: "Work email"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "email",
								type: "email",
								value: account.email,
								onChange: (ev) => updateAccount({
									email: ev.target.value,
									emailVerified: false
								}),
								placeholder: "you@company.com",
								autoComplete: "email"
							}),
							errors["email"] && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-danger",
								children: errors["email"]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "phone",
								children: "Mobile number"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhoneInput, {
								id: "phone",
								value: account.phone,
								onChange: (v) => updateAccount({
									phone: v,
									phoneVerified: false
								}),
								placeholder: "08030000000",
								autoComplete: "tel"
							}),
							errors["phone"] && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-danger",
								children: errors["phone"]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "password",
								children: "Password"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PasswordInput, {
								id: "password",
								value: account.password,
								onChange: (ev) => updateAccount({ password: ev.target.value }),
								autoComplete: "new-password",
								"aria-describedby": "password-guide"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex gap-1.5 pt-1",
								"aria-hidden": true,
								children: [
									0,
									1,
									2,
									3
								].map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `h-1.5 flex-1 rounded-full ${i < strength ? strength >= 3 ? "bg-success" : "bg-warning" : "bg-muted"}` }, i))
							}),
							errors["password"] && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-danger",
								children: errors["password"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PasswordGuide, {
								id: "password-guide",
								password: account.password,
								identity: [account.fullName, account.email]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "confirmPassword",
								children: "Confirm password"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PasswordInput, {
								id: "confirmPassword",
								value: confirmPassword,
								onChange: (ev) => setConfirmPassword(ev.target.value),
								autoComplete: "new-password"
							}),
							errors["confirmPassword"] && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-danger",
								children: errors["confirmPassword"]
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "mt-6 flex items-start gap-3 rounded-[14px] border border-border bg-muted/40 p-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
					checked: account.acceptedTerms,
					onCheckedChange: (v) => updateAccount({ acceptedTerms: Boolean(v) })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-xs leading-relaxed text-muted-foreground",
					children: "I confirm the information I provide is accurate and I accept the Beldium platform terms, data-processing notice and compliance code of conduct."
				})]
			}),
			errors["terms"] && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-xs text-danger",
				children: errors["terms"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-7 flex flex-wrap gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					size: "lg",
					onClick: () => void submit(),
					disabled: submitting,
					children: submitting ? "Creating account…" : "Create account & send code"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					size: "lg",
					variant: "ghost",
					onClick: () => navigate({ to: "/onboarding/path" }),
					children: "Back"
				})]
			})
		]
	});
}
//#endregion
export { AccountPage as component };
