import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { n as useAuth } from "./auth-Vm7pVrJ0.mjs";
import { n as TwoStepSettings } from "./TwoStepSettings-BWd4M1ly.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/SecurityWorkspace-CxUaDEhW.js
var import_jsx_runtime = require_jsx_runtime();
function SecurityWorkspace() {
	const { user, status } = useAuth();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-[11px] font-semibold tracking-wider text-muted-foreground uppercase",
				children: "Your account"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-2xl font-semibold tracking-tight",
				children: "Security"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-muted-foreground",
				children: user ? `Signed in as ${user.email}` : "How you sign in to Beldium."
			})
		] }), status === "loading" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "py-10 text-center text-sm text-muted-foreground",
			children: "Loading…"
		}) : user ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "max-w-3xl",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TwoStepSettings, { email: user.email })
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted-foreground",
			children: "Sign in to manage your account security."
		})]
	});
}
//#endregion
export { SecurityWorkspace as t };
