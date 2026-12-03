import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { f as useWarehousingReports, o as useDemo } from "./store-BuE0O-XR.mjs";
import { t as AppShell } from "./app-shell-cUK8DRlo.mjs";
import { n as Panel } from "./compliance-ui-Dowmjn2B.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/warehousing.regulator.reports-BcdX-ox4.js
var import_jsx_runtime = require_jsx_runtime();
function RegulatorReports() {
	const { generateReport } = useDemo();
	const reports = useWarehousingReports();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		role: "regulator",
		title: "Reports",
		subtitle: "Periodic extracts compiled from the live register",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
			title: "Generated reports",
			description: "Generate a CSV register export spanning every warehouse you can see.",
			actions: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				onClick: () => {
					generateReport();
					toast.success("Report generation started");
				},
				children: "Generate register export"
			}),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
				className: "space-y-2",
				children: [(reports.data?.results ?? []).map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex items-center justify-between rounded-xl border border-border/70 p-3 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-foreground",
						children: r.report_type
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs text-muted-foreground",
						children: r.created_at
					})]
				}, r.id)), (reports.data?.results ?? []).length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
					className: "py-8 text-center text-sm text-muted-foreground",
					children: "No reports generated yet."
				})]
			})
		})
	});
}
//#endregion
export { RegulatorReports as component };
