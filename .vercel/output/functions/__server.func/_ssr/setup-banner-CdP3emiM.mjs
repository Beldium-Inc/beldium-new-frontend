import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { r as useSession } from "./session-kMVJ3CWi.mjs";
import { n as useAuth } from "./auth-Vm7pVrJ0.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { En as ArrowRight, d as TriangleAlert } from "../_libs/lucide-react.mjs";
import { o as needsComplianceSetup, s as useAccountSetup } from "./setup-DP-drLV8.mjs";
import { n as rememberOnboardingSector } from "./store-CUZIKR3c.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/setup-banner-CdP3emiM.js
var import_jsx_runtime = require_jsx_runtime();
var COPY = {
	no_organisation: {
		title: "Your account setup isn't finished",
		body: "Register your organisation to be verified and get full access to this workspace.",
		action: "Continue setup"
	},
	draft: {
		title: "Your registration hasn't been submitted",
		body: "Complete the outstanding sections and submit your application for verification.",
		action: "Continue application"
	},
	join_pending: {
		title: "Waiting for your organisation",
		body: "Your request to join an organisation is waiting for its administrator's approval.",
		action: "View request"
	}
};
/**
* Shown at the top of a compliance workspace while the signed-in account's
* onboarding application is incomplete, with a way back into it.
*/
function SetupBanner() {
	const { user } = useAuth();
	const { session } = useSession();
	const applies = session ? needsComplianceSetup(session.vertical, session.role) : false;
	const data = useAccountSetup(user, applies).data;
	if (!session || !data) return null;
	if (data.stage === "complete") {
		const missing = data.documentsOutstanding ?? 0;
		if (missing <= 0) return null;
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContinueApplicationBanner, {
			title: `${missing} required ${missing === 1 ? "document is" : "documents are"} still needed`,
			body: "The Logistics document requirements have changed. Upload what's missing to complete your application.",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/onboarding/application",
				search: { step: "documents" },
				onClick: () => rememberOnboardingSector(session.vertical),
				children: ["Continue application ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "size-4" })]
			})
		});
	}
	const copy = COPY[data.stage];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContinueApplicationBanner, {
		title: `${copy.title}${data.stage === "draft" ? ` (${data.percent}% complete)` : ""}`,
		body: copy.body,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: data.resumeTo,
			onClick: () => rememberOnboardingSector(session.vertical),
			children: [
				copy.action,
				" ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "size-4" })
			]
		})
	});
}
/** The bar itself; `children` is the link back into the application. */
function ContinueApplicationBanner({ title, body, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mb-5 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-warning/60 bg-warning/15 px-4 py-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex min-w-0 items-start gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "mt-0.5 size-5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-semibold",
					children: title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground",
					children: body
				})]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			asChild: true,
			size: "sm",
			children
		})]
	});
}
//#endregion
export { SetupBanner as n, ContinueApplicationBanner as t };
