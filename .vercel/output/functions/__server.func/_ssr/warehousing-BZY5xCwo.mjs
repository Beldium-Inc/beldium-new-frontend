import { i as __toESM } from "../_runtime.mjs";
import { o as roleIn } from "./verticals-qj1aJwpj.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { r as useSession } from "./session-kMVJ3CWi.mjs";
import { t as useSignOut } from "./sign-out-CsvLx1AH.mjs";
import { S as useNavigate, g as Outlet } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as goToWarehouseHost, l as isWarehouseHost, n as goToComplianceHost, o as isOtherBeldiumHost } from "./hosts-Drzi0nGq.mjs";
import { t as DemoProvider } from "./store-BuE0O-XR.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/warehousing-BZY5xCwo.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function WarehousingLayout() {
	const { session, hydrated } = useSession();
	const signOut = useSignOut();
	const navigate = useNavigate();
	const role = session?.vertical === "warehousing" ? session.role : null;
	const valid = role !== null && roleIn("warehousing", role) !== void 0;
	(0, import_react.useEffect)(() => {
		if (!role) return;
		const { pathname, search, hash } = window.location;
		const path = `${pathname}${search}${hash}`;
		if (role === "operator" && isOtherBeldiumHost()) goToWarehouseHost(path);
		else if (role !== "operator" && isWarehouseHost()) goToComplianceHost(path);
	}, [role]);
	(0, import_react.useEffect)(() => {
		if (hydrated && !valid) navigate({ to: "/signin" });
	}, [
		hydrated,
		valid,
		navigate
	]);
	if (!hydrated || !valid) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted-foreground",
			children: hydrated ? "Redirecting to sign in…" : "Loading workspace…"
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		"data-vertical": "warehousing",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DemoProvider, {
			role,
			onSignOut: signOut,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {})
		})
	});
}
//#endregion
export { WarehousingLayout as component };
