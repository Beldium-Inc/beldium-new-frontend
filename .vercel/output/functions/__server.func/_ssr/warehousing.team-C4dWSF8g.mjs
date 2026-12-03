import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { r as useSession } from "./session-kMVJ3CWi.mjs";
import { t as TeamWorkspace } from "./TeamWorkspace-DMNZ6Dhm.mjs";
import { t as AppShell } from "./app-shell-cUK8DRlo.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/warehousing.team-C4dWSF8g.js
var import_jsx_runtime = require_jsx_runtime();
function TeamPage() {
	const { session } = useSession();
	const role = session?.vertical === "warehousing" ? session.role : "operator";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		role,
		title: "Team",
		subtitle: "Members, join requests, invitations and join code",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TeamWorkspace, {})
	});
}
//#endregion
export { TeamPage as component };
