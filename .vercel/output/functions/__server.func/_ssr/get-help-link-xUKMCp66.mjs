import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { n as buttonVariants } from "./button-BkEeRci-.mjs";
import { lt as LifeBuoy } from "../_libs/lucide-react.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/get-help-link-xUKMCp66.js
var import_jsx_runtime = require_jsx_runtime();
var SUPPORT_URL_PLACEHOLDER = "mailto:support@beldium.com?subject=Beldium%20help%20request";
function supportUrl() {
	const value = {
		"BASE_URL": "/",
		"DEV": false,
		"MODE": "production",
		"PROD": true,
		"SSR": true,
		"TSS_DEV_SERVER": "false",
		"TSS_DEV_SSR_STYLES_BASEPATH": "/",
		"TSS_DEV_SSR_STYLES_ENABLED": "true",
		"TSS_DISABLE_CSRF_MIDDLEWARE_WARNING": "false",
		"TSS_INLINE_CSS_ENABLED": "false",
		"TSS_ROUTER_BASEPATH": "",
		"TSS_SERVER_FN_BASE": "/_serverFn/",
		"VITE_API_URL": "https://api.beldium.com"
	}["VITE_SUPPORT_URL"]?.trim();
	if (value && /^(https?:|mailto:)/i.test(value)) return value;
	return SUPPORT_URL_PLACEHOLDER;
}
/**
* The one "Get help" link every portal header shows (OR-013). Its target is
* the single VITE_SUPPORT_URL value; see src/lib/support.ts.
* `compact` hides the label on narrow screens and keeps the icon.
*/
function GetHelpLink({ compact = false, className }) {
	const href = supportUrl();
	const external = /^https?:/i.test(href);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
		href,
		...external ? {
			target: "_blank",
			rel: "noopener noreferrer"
		} : {},
		className: cn(buttonVariants({
			variant: "ghost",
			size: "sm"
		}), "gap-1.5", className),
		"aria-label": compact ? "Get help" : void 0,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LifeBuoy, {
			className: "size-4",
			"aria-hidden": true
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: compact ? "hidden sm:inline" : void 0,
			children: "Get help"
		})]
	});
}
//#endregion
export { GetHelpLink as t };
