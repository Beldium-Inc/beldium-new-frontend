import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as ApiError } from "./client-CU6z9Orn.mjs";
import { n as useAuth } from "./auth-Vm7pVrJ0.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as PasswordInput } from "./password-input-CLrpMJyv.mjs";
import { l as errorMessage, n as Field } from "./ui-ndn5eUQo.mjs";
import { t as Checkbox } from "./checkbox-kt6FvQcE.mjs";
import { n as passwordProblem, t as PasswordGuide } from "./password-guide-DO52AZ8n.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/account-gate-BFTdr0rM.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/**
* Governance pages reached from outside the workspace need a signed-in Beldium
* account. Someone who already has one goes through the shared sign-in;
* someone who does not creates one here, without the sector onboarding,
* because governance seats come from an invitation or an approved request,
* never from an organisation application.
*/
function AccountGate({ email: fixedEmail, onSignInClick, children }) {
	const { status } = useAuth();
	if (status === "loading") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "text-sm text-muted-foreground",
		children: "Checking your sign-in…"
	});
	if (status === "authenticated") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreateAccount, {
		fixedEmail,
		onSignInClick
	});
}
function CreateAccount({ fixedEmail, onSignInClick }) {
	const { signUp, confirmEmail, resendCode } = useAuth();
	const [stage, setStage] = import_react.useState("choose");
	const [email, setEmail] = import_react.useState(fixedEmail ?? "");
	const [first, setFirst] = import_react.useState("");
	const [last, setLast] = import_react.useState("");
	const [password, setPassword] = import_react.useState("");
	const [confirm, setConfirm] = import_react.useState("");
	const [terms, setTerms] = import_react.useState(false);
	const [code, setCode] = import_react.useState("");
	const [busy, setBusy] = import_react.useState(false);
	if (stage === "choose") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "text-sm text-muted-foreground",
			children: [
				"Sign in with your Beldium account",
				fixedEmail ? ` for ${fixedEmail}` : "",
				", or create one to continue."
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				asChild: true,
				onClick: onSignInClick,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/signin",
					children: "I have an account"
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "outline",
				onClick: () => setStage("register"),
				children: "Create an account"
			})]
		})]
	});
	if (stage === "verify") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		className: "space-y-4",
		onSubmit: async (e) => {
			e.preventDefault();
			setBusy(true);
			try {
				await confirmEmail({
					email,
					code: code.trim()
				});
				toast.success("Email verified");
			} catch (error) {
				toast.error(errorMessage(error));
			} finally {
				setBusy(false);
			}
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-sm text-muted-foreground",
				children: [
					"We sent a six digit code to ",
					email,
					". Enter it to finish creating your account."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Verification code",
				htmlFor: "gate-code",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					id: "gate-code",
					inputMode: "numeric",
					autoComplete: "one-time-code",
					maxLength: 6,
					className: "font-mono tracking-[0.35em]",
					value: code,
					onChange: (e) => setCode(e.target.value.replace(/\D/g, "")),
					required: true
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "submit",
					disabled: busy || code.length !== 6,
					children: busy ? "Checking…" : "Verify email"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "button",
					variant: "ghost",
					onClick: () => resendCode(email).then(() => toast.success("A new code is on its way"), (error) => toast.error(errorMessage(error))),
					children: "Send a new code"
				})]
			})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		className: "space-y-3",
		onSubmit: async (e) => {
			e.preventDefault();
			const problem = passwordProblem(password);
			if (problem) {
				toast.error(problem);
				return;
			}
			if (password !== confirm) {
				toast.error("The passwords do not match.");
				return;
			}
			setBusy(true);
			try {
				await signUp({
					email: email.trim(),
					password,
					confirm_password: confirm,
					agreed_terms: terms,
					first_name: first.trim(),
					last_name: last.trim()
				});
				setStage("verify");
			} catch (error) {
				if (error instanceof ApiError && error.isNetworkError) toast.error("The Beldium service could not be reached.");
				else toast.error(errorMessage(error));
			} finally {
				setBusy(false);
			}
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3 sm:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "First name",
					htmlFor: "gate-first",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "gate-first",
						required: true,
						autoComplete: "given-name",
						value: first,
						onChange: (e) => setFirst(e.target.value)
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Last name",
					htmlFor: "gate-last",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "gate-last",
						required: true,
						autoComplete: "family-name",
						value: last,
						onChange: (e) => setLast(e.target.value)
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Work email",
				htmlFor: "gate-email",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					id: "gate-email",
					type: "email",
					required: true,
					autoComplete: "email",
					readOnly: Boolean(fixedEmail),
					value: email,
					onChange: (e) => setEmail(e.target.value)
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Password",
				htmlFor: "gate-password",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PasswordInput, {
					id: "gate-password",
					required: true,
					autoComplete: "new-password",
					value: password,
					"aria-describedby": "gate-password-guide",
					onChange: (e) => setPassword(e.target.value)
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PasswordGuide, {
				id: "gate-password-guide",
				password,
				identity: [
					first,
					last,
					email
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Confirm password",
				htmlFor: "gate-confirm",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PasswordInput, {
					id: "gate-confirm",
					required: true,
					autoComplete: "new-password",
					value: confirm,
					onChange: (e) => setConfirm(e.target.value)
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "flex items-start gap-2 text-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
						className: "mt-0.5",
						checked: terms,
						onCheckedChange: (v) => setTerms(Boolean(v))
					}),
					" ",
					"I accept the Beldium terms and privacy notice."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "submit",
					disabled: busy || !terms,
					children: busy ? "Creating…" : "Create account"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "button",
					variant: "ghost",
					onClick: () => setStage("choose"),
					children: "Back"
				})]
			})
		]
	});
}
//#endregion
export { AccountGate as t };
