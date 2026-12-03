import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { r as useSession } from "./session-kMVJ3CWi.mjs";
import { t as TeamWorkspace } from "./TeamWorkspace-DMNZ6Dhm.mjs";
import { t as AppShell } from "./AppShell-Bs0XCgDv.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/logistics.team-DL_LblBJ.js
var import_jsx_runtime = require_jsx_runtime();
function TeamPage() {
	const { session } = useSession();
	const role = session?.vertical === "logistics" ? session.role : "operator";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		role,
		breadcrumbs: [{ label: "Team" }],
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TeamWorkspace, {})
	});
}
//#endregion
export { TeamPage as component };
