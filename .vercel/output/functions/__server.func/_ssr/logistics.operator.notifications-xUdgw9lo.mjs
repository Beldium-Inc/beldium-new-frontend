import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { pn as CheckCheck } from "../_libs/lucide-react.mjs";
import { r as useApp } from "./store-CYv43-VL.mjs";
import { o as PageHeader, t as AppShell } from "./AppShell-Bs0XCgDv.mjs";
import { t as NotificationList } from "./notification-list-BLslxAr0.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/logistics.operator.notifications-xUdgw9lo.js
var import_jsx_runtime = require_jsx_runtime();
function NotificationsPage() {
	const { markAllRead } = useApp();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, {
		role: "operator",
		breadcrumbs: [{
			label: "Compliance Operations",
			to: "/logistics/operator"
		}, { label: "Notifications" }],
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Notifications",
			description: "New applications, new uploads, responses and monitoring alerts. Open one to go straight to it.",
			actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: markAllRead,
				className: "inline-flex items-center gap-1.5 rounded-lg border border-border bg-white px-3 py-2 text-xs font-medium text-[var(--brand)] hover:border-[var(--link)]/50",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckCheck, { className: "h-3.5 w-3.5" }), " Mark all read"]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NotificationList, { side: "operator" })]
	});
}
//#endregion
export { NotificationsPage as component };
