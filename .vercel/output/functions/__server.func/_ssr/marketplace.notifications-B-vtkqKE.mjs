import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { Z as MessageSquareText, nt as Mail, xn as Bell } from "../_libs/lucide-react.mjs";
import { a as fmtDateTime, c as useDemo } from "./store-YsM4WZo5.mjs";
import { i as SectionCard, t as AppShell } from "./AppShell-DV89S7qu.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/marketplace.notifications-B-vtkqKE.js
var import_jsx_runtime = require_jsx_runtime();
function Notifications() {
	const { state, markAllRead } = useDemo();
	const items = state.notifications.filter((n) => n.audience === state.role || n.audience === "all");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		title: "Notifications",
		subtitle: "Distributed via in-app, email and SMS",
		actions: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			variant: "outline",
			size: "sm",
			onClick: markAllRead,
			children: "Mark all read"
		}),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
			title: "Inbox",
			description: `${items.length} message(s)`,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
				className: "space-y-3",
				children: [items.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: `flex gap-3 rounded-md border p-3 ${n.read ? "border-border" : "border-primary/40 bg-secondary/30"}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-md bg-secondary text-primary",
						children: n.channel === "sms" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquareText, { className: "size-4" }) : n.channel === "email" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "size-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "size-4" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-medium",
							children: n.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted-foreground",
							children: n.body
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 text-xs text-muted-foreground",
							children: [
								n.channel === "in_app" ? "In-app" : n.channel.toUpperCase(),
								" ·",
								" ",
								fmtDateTime(n.at)
							]
						})
					] })]
				}, n.id)), items.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
					className: "text-sm text-muted-foreground",
					children: "Nothing here yet."
				})]
			})
		})
	});
}
//#endregion
export { Notifications as component };
