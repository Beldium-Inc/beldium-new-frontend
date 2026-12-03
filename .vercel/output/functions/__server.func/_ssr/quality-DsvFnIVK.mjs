import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { r as useSession } from "./session-kMVJ3CWi.mjs";
import { t as useSignOut } from "./sign-out-CsvLx1AH.mjs";
import { S as useNavigate, g as Outlet } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as isComplianceHost, n as goToComplianceHost, r as goToQcHost, s as isQcHost } from "./hosts-Drzi0nGq.mjs";
import { t as BeldiumProvider } from "./store-CTEtNGpf.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/quality-DsvFnIVK.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function QualityLayout() {
	const { session, hydrated } = useSession();
	const signOut = useSignOut();
	const navigate = useNavigate();
	const valid = session?.vertical === "quality";
	const regulator = session?.role === "regulator";
	const wrongSite = valid && (isQcHost() ? regulator : isComplianceHost() && !regulator);
	(0, import_react.useEffect)(() => {
		if (!hydrated || !wrongSite) return;
		const { pathname, search, hash } = window.location;
		signOut();
		if (isQcHost()) goToComplianceHost("/signin");
		else goToQcHost(`${pathname}${search}${hash}`);
	}, [
		hydrated,
		wrongSite,
		signOut
	]);
	(0, import_react.useEffect)(() => {
		if (hydrated && !valid) navigate({ to: "/signin" });
	}, [
		hydrated,
		valid,
		navigate
	]);
	if (!hydrated || !valid || wrongSite) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted-foreground",
			children: hydrated ? "Redirecting to sign in…" : "Loading workspace…"
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		"data-vertical": "quality",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BeldiumProvider, {
			onSignOut: signOut,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {})
		})
	});
}
//#endregion
export { QualityLayout as component };
