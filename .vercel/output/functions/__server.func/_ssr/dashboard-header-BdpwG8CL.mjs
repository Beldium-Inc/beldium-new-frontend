import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { $ as Menu } from "../_libs/lucide-react.mjs";
import { t as GetHelpLink } from "./get-help-link-xUKMCp66.mjs";
import { t as EvidenceExportLink } from "./evidence-shell-Be3sgPvh.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/dashboard-header-BdpwG8CL.js
var import_jsx_runtime = require_jsx_runtime();
/**
* The one header every sector dashboard renders inside its AppShell. Actions
* drop to their own row under the title on narrow screens instead of being
* squeezed beside a truncating heading (the layout that was cramming a menu
* button, title, and a wide action button onto one line on mobile).
*/
function DashboardHeader({ title, subtitle, actions, onOpenNav, className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
		className: cn("sticky top-0 z-20 border-b border-border bg-card/90 backdrop-blur", className),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-6 sm:py-4 lg:px-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex min-w-0 items-start gap-3",
				children: [
					onOpenNav && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "mt-0.5 shrink-0 lg:hidden",
						onClick: onOpenNav,
						"aria-label": "Open navigation",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "size-5" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "truncate text-lg font-semibold sm:text-xl",
							children: title
						}), subtitle && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-0.5 text-sm text-muted-foreground",
							children: subtitle
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GetHelpLink, {
						compact: true,
						className: "-mr-2 shrink-0 sm:hidden"
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: cn("flex-wrap items-center gap-2 sm:flex sm:shrink-0 sm:justify-end", actions ? "flex" : "hidden"),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EvidenceExportLink, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GetHelpLink, { className: "hidden sm:inline-flex" }),
					actions
				]
			})]
		})
	});
}
//#endregion
export { DashboardHeader as t };
