import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { Qt as Circle, fn as Check, t as X } from "../_libs/lucide-react.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/password-guide-DO52AZ8n.js
var import_jsx_runtime = require_jsx_runtime();
/** Name and email fragments long enough to be worth warning about. */
function identityTokens(identity) {
	return identity.flatMap((value) => value.toLowerCase().split(/[\s@._-]+/)).filter((token) => token.length >= 4);
}
function passwordRules(password, identity = []) {
	const typed = password.length > 0;
	const lower = password.toLowerCase();
	const resembles = typed && identityTokens(identity).some((token) => lower.includes(token));
	return [
		{
			label: "At least 8 characters",
			state: !typed ? "advice" : password.length >= 8 ? "met" : "unmet"
		},
		{
			label: "Includes letters, not numbers only",
			state: !typed ? "advice" : /^\d+$/.test(password) ? "unmet" : "met"
		},
		{
			label: "Not a common password, such as “password123” or “qwerty123”",
			state: "advice"
		},
		{
			label: "Not based on your name or email address",
			state: resembles ? "unmet" : "advice"
		}
	];
}
/** The first rule the form can be sure the API will refuse, or null. */
function passwordProblem(password) {
	if (password.length < 8) return "Use at least 8 characters.";
	if (/^\d+$/.test(password)) return "Add some letters: a password cannot be numbers only.";
	return null;
}
var ICON = {
	met: Check,
	unmet: X,
	advice: Circle
};
function PasswordGuide({ password, identity, id, className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		id,
		className: cn("space-y-1.5 text-xs text-muted-foreground", className),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-medium text-foreground",
				children: "Your password needs to be:"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "space-y-1",
				children: passwordRules(password, identity).map((rule) => {
					const Icon = ICON[rule.state];
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: cn("flex items-start gap-1.5", rule.state === "met" && "text-success", rule.state === "unmet" && "text-destructive"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
							"aria-hidden": true,
							className: cn("mt-0.5 size-3 shrink-0", rule.state === "advice" && "size-2 mt-1 mx-0.5")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [rule.label, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "sr-only",
							children: rule.state === "met" ? " (met)" : rule.state === "unmet" ? " (not met)" : ""
						})] })]
					}, rule.label);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Tip: a short phrase with a capital letter, a number and a symbol is strong and easier to remember than a single word." })
		]
	});
}
//#endregion
export { passwordProblem as n, PasswordGuide as t };
