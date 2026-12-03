import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as AppShell } from "./AppShell-Bs0XCgDv.mjs";
import { t as Route } from "./logistics.operator.transport._movementId-3HRmNGga.mjs";
import { t as MovementDetail } from "./transport-ePfbgKiu.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/logistics.operator.transport._movementId-BhyIRcl4.js
var import_jsx_runtime = require_jsx_runtime();
function MovementPage() {
	const { movementId } = Route.useParams();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		role: "operator",
		breadcrumbs: [
			{
				label: "Compliance Operations",
				to: "/logistics/operator"
			},
			{
				label: "Transport",
				to: "/logistics/operator/transport"
			},
			{ label: "Movement" }
		],
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MovementDetail, {
			movementId,
			readOnly: false
		})
	});
}
//#endregion
export { MovementPage as component };
