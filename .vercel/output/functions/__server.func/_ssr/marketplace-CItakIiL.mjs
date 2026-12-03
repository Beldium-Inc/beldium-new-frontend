import { i as __toESM } from "../_runtime.mjs";
import { o as roleIn } from "./verticals-qj1aJwpj.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { r as useSession } from "./session-kMVJ3CWi.mjs";
import { t as useSignOut } from "./sign-out-CsvLx1AH.mjs";
import { S as useNavigate, g as Outlet } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as DemoProvider } from "./store-YsM4WZo5.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/marketplace-CItakIiL.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function MarketplaceLayout() {
	const { session, hydrated } = useSession();
	const signOut = useSignOut();
	const navigate = useNavigate();
	const role = session?.vertical === "marketplace" ? session.role : null;
	const valid = role !== null && roleIn("marketplace", role) !== void 0;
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
		"data-vertical": "marketplace",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DemoProvider, {
			role,
			onSignOut: signOut,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {})
		})
	});
}
//#endregion
export { MarketplaceLayout as component };
