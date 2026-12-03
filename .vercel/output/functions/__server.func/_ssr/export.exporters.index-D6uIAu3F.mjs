import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { u as useStore } from "./store-uSGHYJwz.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as AppShell } from "./AppShell-CRLYGzcs.mjs";
import { a as Panel, s as ScoreBar, t as ApplicationStatusPill } from "./ui-kit-CtS9WLHF.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/export.exporters.index-D6uIAu3F.js
var import_jsx_runtime = require_jsx_runtime();
function ExportersPage() {
	const { state } = useStore();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		title: "Exporters",
		subtitle: "Verification register",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-4 md:grid-cols-2",
			children: [state.exporters.map((e) => {
				const application = state.applications.find((a) => a.exporter === e.id);
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/export/exporters/$id",
					params: { id: e.id },
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
						title: e.name,
						description: `${e.reference} · ${e.registration_number}`,
						className: "h-full transition-shadow hover:shadow-raised",
						actions: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ApplicationStatusPill, { status: application?.status ?? "not_started" }),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between text-xs text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Compliance score" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-semibold text-foreground",
									children: [application?.risk.compliance_score ?? "-", " / 100"]
								})]
							}),
							application && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScoreBar, { value: application.risk.compliance_score }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-3 text-xs text-muted-foreground",
								children: [
									e.contact_name,
									" · ",
									e.contact_email
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-xs text-muted-foreground",
								children: e.destinations.join(", ") || "No destinations listed"
							})
						]
					})
				}, e.id);
			}), state.exporters.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted-foreground",
				children: "No exporters registered yet."
			})]
		})
	});
}
//#endregion
export { ExportersPage as component };
