import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { r as useSession } from "./session-kMVJ3CWi.mjs";
import { t as SecurityWorkspace } from "./SecurityWorkspace-CxUaDEhW.mjs";
import { t as AppShell } from "./app-shell-cUK8DRlo.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/warehousing.security-CzsFc6Z_.js
var import_jsx_runtime = require_jsx_runtime();
function SecurityPage() {
	const { session } = useSession();
	const role = session?.vertical === "warehousing" ? session.role : "operator";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		role,
		title: "Security",
		subtitle: "Two-step sign-in with an authenticator app",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SecurityWorkspace, {})
	});
}
//#endregion
export { SecurityPage as component };
