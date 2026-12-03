import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { r as useSession } from "./session-kMVJ3CWi.mjs";
import { n as useAuth } from "./auth-Vm7pVrJ0.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/sign-out-CsvLx1AH.js
var import_react = /* @__PURE__ */ __toESM(require_react());
/**
* Signing out has to clear both halves of the session: the API token pair and
* the record of which dashboard and role the person was working in. The seven
* vertical layouts hand this to their own store as `onSignOut`.
*/
function useSignOut() {
	const { signOut: endSession } = useAuth();
	const { signOut: clearWorkspace } = useSession();
	return (0, import_react.useCallback)(() => {
		clearWorkspace();
		endSession();
	}, [endSession, clearWorkspace]);
}
//#endregion
export { useSignOut as t };
