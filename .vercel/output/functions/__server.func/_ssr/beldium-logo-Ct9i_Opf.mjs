import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/beldium-logo-Ct9i_Opf.js
var import_jsx_runtime = require_jsx_runtime();
/**
* Shared Beldium brand mark, used by the sign-in hub and every vertical shell.
*
* The artwork in public/logo.png is a navy mark on a transparent background, so
* it is always set on a light tile; most of the dashboard sidebars are dark navy
* and the mark would otherwise disappear into them.
*
* Sizing and corner radius come from `className` (tailwind-merge lets a caller's
* `size-*` / `rounded-*` win over the defaults here).
*/
function BeldiumLogo({ className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("grid size-9 shrink-0 place-items-center overflow-hidden rounded-xl bg-white", className),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: "/logo.png",
			alt: "",
			"aria-hidden": true,
			className: "size-[78%] object-contain"
		})
	});
}
//#endregion
export { BeldiumLogo as t };
