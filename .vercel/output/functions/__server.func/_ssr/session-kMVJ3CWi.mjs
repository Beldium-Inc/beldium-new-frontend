import { i as __toESM } from "../_runtime.mjs";
import { o as roleIn } from "./verticals-qj1aJwpj.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/session-kMVJ3CWi.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var SESSION_KEY = "beldium.session.v1";
var SessionContext = import_react.createContext(null);
/** The stored session, read straight from storage. Browser only. */
function readStoredSession() {
	try {
		const raw = window.localStorage.getItem(SESSION_KEY);
		if (!raw) return null;
		const parsed = JSON.parse(raw);
		if (typeof parsed.vertical !== "string" || typeof parsed.role !== "string") return null;
		if (!roleIn(parsed.vertical, parsed.role)) return null;
		return {
			vertical: parsed.vertical,
			role: parsed.role
		};
	} catch {
		return null;
	}
}
function SessionProvider({ children }) {
	const [session, setSession] = import_react.useState(null);
	const [hydrated, setHydrated] = import_react.useState(false);
	import_react.useEffect(() => {
		setSession(readStoredSession());
		setHydrated(true);
	}, []);
	const signIn = import_react.useCallback((vertical, role) => {
		const next = {
			vertical,
			role
		};
		setSession(next);
		try {
			window.localStorage.setItem(SESSION_KEY, JSON.stringify(next));
		} catch {}
	}, []);
	const signOut = import_react.useCallback(() => {
		setSession(null);
		try {
			window.localStorage.removeItem(SESSION_KEY);
		} catch {}
	}, []);
	const value = import_react.useMemo(() => ({
		session,
		hydrated,
		signIn,
		signOut
	}), [
		session,
		hydrated,
		signIn,
		signOut
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SessionContext.Provider, {
		value,
		children
	});
}
function useSession() {
	const ctx = import_react.useContext(SessionContext);
	if (!ctx) throw new Error("useSession must be used within a SessionProvider");
	return ctx;
}
//#endregion
export { readStoredSession as n, useSession as r, SessionProvider as t };
