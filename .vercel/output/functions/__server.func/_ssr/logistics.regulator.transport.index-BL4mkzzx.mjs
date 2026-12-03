import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as AppShell } from "./AppShell-Bs0XCgDv.mjs";
import { n as MovementList } from "./transport-ePfbgKiu.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/logistics.regulator.transport.index-BL4mkzzx.js
var import_jsx_runtime = require_jsx_runtime();
function TransportPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		role: "regulator",
		breadcrumbs: [{
			label: "Regulatory Oversight",
			to: "/logistics/regulator"
		}, { label: "Transport" }],
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MovementList, { basePath: "/logistics/regulator/transport" })
	});
}
//#endregion
export { TransportPage as component };
