import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { xn as Bell } from "../_libs/lucide-react.mjs";
import { r as useApp } from "./store-CYv43-VL.mjs";
import { c as Pill, s as Panel } from "./AppShell-Bs0XCgDv.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/notification-list-BLslxAr0.js
var import_jsx_runtime = require_jsx_runtime();
var TONE = {
	critical: "danger",
	warning: "warning",
	success: "success",
	info: "info"
};
var TONE_LABEL = {
	critical: "Action needed",
	warning: "Action needed",
	success: "Decision",
	info: "Update"
};
var PARTNER_TAB_TO = {
	requests: "/logistics/partner/requests",
	documents: "/logistics/partner/documents",
	decision: "/logistics/partner/application",
	overview: "/logistics/partner"
};
/**
* The notification feed for one side of the desk. Each entry says what
* happened in the API's own words (which documents were asked for, which file
* was replaced) and opens the screen where it is dealt with; opening it marks
* it read.
*/
function NotificationList({ side }) {
	const { notifications, markNotificationRead } = useApp();
	if (notifications.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "py-6 text-center text-sm text-muted-foreground",
		children: "No notifications yet."
	}) });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
		bodyClassName: "p-0",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "divide-y divide-border",
			children: notifications.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "flex gap-3 px-5 py-4 " + (n.read ? "" : "bg-[var(--brand-soft)]/30"),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-muted text-[var(--brand)]",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "h-4 w-4" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 flex-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-[var(--brand)] " + (n.read ? "font-normal" : "font-semibold"),
										children: n.title
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
										tone: TONE[n.tone],
										children: TONE_LABEL[n.tone]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "ml-auto text-xs text-muted-foreground",
										children: n.at
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-0.5 text-xs whitespace-pre-line text-muted-foreground",
								children: n.body
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NotificationLink, {
								notification: n,
								side,
								onOpen: markNotificationRead
							})
						]
					}),
					!n.read ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => markNotificationRead(n.id),
						className: "self-start text-xs font-medium text-[var(--link)] hover:underline",
						children: "Mark read"
					}) : null
				]
			}, n.id))
		})
	});
}
function NotificationLink({ notification: n, side, onOpen }) {
	const className = "mt-1.5 inline-block text-xs font-medium text-[var(--link)] hover:underline";
	const open = () => {
		if (!n.read) onOpen(n.id);
	};
	if (side === "partner") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		to: PARTNER_TAB_TO[n.tab ?? "overview"],
		onClick: open,
		className,
		children: "Open"
	});
	if (!n.companyId) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		to: "/logistics/operator/applications/$companyId",
		params: { companyId: n.companyId },
		search: { tab: n.tab === "decision" ? "decision" : n.tab ?? "overview" },
		onClick: open,
		className,
		children: "Open application"
	});
}
//#endregion
export { NotificationList as t };
