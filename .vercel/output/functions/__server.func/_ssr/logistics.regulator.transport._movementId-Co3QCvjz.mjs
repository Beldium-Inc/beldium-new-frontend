import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as AppShell } from "./AppShell-Bs0XCgDv.mjs";
import { t as MovementDetail } from "./transport-ePfbgKiu.mjs";
import { t as Route } from "./logistics.regulator.transport._movementId-Bq9exY2j.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/logistics.regulator.transport._movementId-Co3QCvjz.js
var import_jsx_runtime = require_jsx_runtime();
function MovementPage() {
	const { movementId } = Route.useParams();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		role: "regulator",
		breadcrumbs: [
			{
				label: "Regulatory Oversight",
				to: "/logistics/regulator"
			},
			{
				label: "Transport",
				to: "/logistics/regulator/transport"
			},
			{ label: "Movement" }
		],
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MovementDetail, {
			movementId,
			readOnly: true
		})
	});
}
//#endregion
export { MovementPage as component };
