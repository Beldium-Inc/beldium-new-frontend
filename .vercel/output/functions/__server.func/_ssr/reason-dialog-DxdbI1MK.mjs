import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { a as DialogHeader, i as DialogFooter, n as DialogContent, o as DialogTitle, r as DialogDescription, t as Dialog } from "./dialog-DIo89e4g.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/reason-dialog-DxdbI1MK.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/**
* Confirmation step for a destructive action that needs a written reason, such
* as revoking a certificate or closing a non-conformity. The confirm button
* stays off until a reason is typed and while the request is in flight.
*/
function ReasonDialog({ open, onOpenChange, title, description, confirmLabel, busy, onConfirm }) {
	const [reason, setReason] = import_react.useState("");
	const trimmed = reason.trim();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange: (next) => {
			if (!busy) onOpenChange(next);
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: title }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: description })] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "block space-y-1.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-xs font-semibold tracking-wide text-navy uppercase",
					children: "Reason (required)"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
					rows: 3,
					value: reason,
					onChange: (e) => setReason(e.target.value),
					disabled: busy,
					className: "w-full rounded-2xl border border-border bg-background p-3 text-sm outline-none focus:border-link"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => onOpenChange(false),
				disabled: busy,
				className: "rounded-xl border border-border px-4 py-2.5 text-sm font-medium text-navy hover:border-link disabled:opacity-50",
				children: "Cancel"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				disabled: !trimmed || busy,
				onClick: async () => {
					if (await onConfirm(trimmed)) {
						setReason("");
						onOpenChange(false);
					}
				},
				className: "rounded-xl border border-danger bg-danger/15 px-4 py-2.5 text-sm font-semibold text-danger-foreground disabled:opacity-50",
				children: busy ? "Saving..." : confirmLabel
			})] })
		] })
	});
}
//#endregion
export { ReasonDialog as t };
