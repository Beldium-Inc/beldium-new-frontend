import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { u as useStore } from "./store-uSGHYJwz.mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { Sn as BellRing, in as CircleCheck, xn as Bell } from "../_libs/lucide-react.mjs";
import { t as AppShell } from "./AppShell-CRLYGzcs.mjs";
import { a as Panel, c as Stat, n as DisclaimerNote, o as Pill } from "./ui-kit-CtS9WLHF.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/export.monitoring-Du14Aldc.js
var import_jsx_runtime = require_jsx_runtime();
function MonitoringPage() {
	const { state, markNotificationRead } = useStore();
	const notifications = state.notifications;
	const unread = notifications.filter((n) => !n.read_at);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, {
		title: "Monitoring",
		subtitle: "Compliance notifications",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 sm:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Unread",
					value: unread.length,
					tone: unread.length ? "warning" : "success",
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BellRing, { className: "size-4" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Total",
					value: notifications.length,
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "size-4" })
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				title: "Notifications",
				bodyClassName: "p-0",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "divide-y divide-border",
					children: [notifications.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-start justify-between gap-3 px-5 py-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm font-medium",
										children: n.title
									}), !n.read_at && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
										tone: "info",
										children: "New"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-xs text-muted-foreground",
									children: n.body
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-0.5 text-[11px] text-muted-foreground",
									children: n.created_at
								})
							]
						}), !n.read_at && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "outline",
							size: "sm",
							onClick: () => markNotificationRead(n.id),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-4" }), "Mark read"]
						})]
					}, n.id)), notifications.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "px-5 py-8 text-center text-sm text-muted-foreground",
						children: "No notifications."
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DisclaimerNote, {})
		]
	});
}
//#endregion
export { MonitoringPage as component };
