import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { Ht as Eye, Ut as EyeOff } from "../_libs/lucide-react.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/password-input-CLrpMJyv.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var PasswordInput = import_react.forwardRef(({ className, ...props }, ref) => {
	const [visible, setVisible] = import_react.useState(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
			type: visible ? "text" : "password",
			className: cn("pr-10", className),
			ref,
			...props
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			tabIndex: -1,
			onClick: () => setVisible((v) => !v),
			className: "absolute inset-y-0 right-0 flex items-center px-3 text-muted-foreground hover:text-foreground",
			"aria-label": visible ? "Hide password" : "Show password",
			children: visible ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "h-4 w-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "h-4 w-4" })
		})]
	});
});
PasswordInput.displayName = "PasswordInput";
//#endregion
export { PasswordInput as t };
