import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { r as useSession } from "./session-kMVJ3CWi.mjs";
import { t as SecurityWorkspace } from "./SecurityWorkspace-CxUaDEhW.mjs";
import { t as AppShell } from "./AppShell-Bs0XCgDv.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/logistics.security--bu6cN2o.js
var import_jsx_runtime = require_jsx_runtime();
function SecurityPage() {
	const { session } = useSession();
	const role = session?.vertical === "logistics" ? session.role : "operator";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		role,
		breadcrumbs: [{ label: "Security" }],
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SecurityWorkspace, {})
	});
}
//#endregion
export { SecurityPage as component };
