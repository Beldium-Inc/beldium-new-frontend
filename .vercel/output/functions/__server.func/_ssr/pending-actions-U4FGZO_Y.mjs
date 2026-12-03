import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/pending-actions-U4FGZO_Y.js
var import_react = /* @__PURE__ */ __toESM(require_react());
/**
* Tracks which actions have a request in flight. A button uses `isBusy` to
* disable itself while saving, and `run` ignores a second click on the same key.
* The success message is shown only after the server has accepted the change.
*/
function usePendingActions() {
	const inFlight = import_react.useRef(/* @__PURE__ */ new Set());
	const [busy, setBusy] = import_react.useState(() => /* @__PURE__ */ new Set());
	return {
		isBusy: import_react.useCallback((key) => busy.has(key), [busy]),
		run: import_react.useCallback(async (key, call, successMessage) => {
			if (inFlight.current.has(key)) return false;
			inFlight.current.add(key);
			setBusy(new Set(inFlight.current));
			try {
				const ok = await call();
				if (ok && successMessage) toast.success(successMessage);
				return ok;
			} finally {
				inFlight.current.delete(key);
				setBusy(new Set(inFlight.current));
			}
		}, [])
	};
}
//#endregion
export { usePendingActions as t };
