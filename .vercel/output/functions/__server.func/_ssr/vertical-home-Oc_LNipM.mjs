import { i as __toESM } from "../_runtime.mjs";
import { a as homeFor } from "./verticals-qj1aJwpj.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { r as useSession } from "./session-kMVJ3CWi.mjs";
import { S as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/vertical-home-Oc_LNipM.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/**
* Landing route for a vertical whose roles do not share one home page.
*
* The session is only readable after client hydration, so this cannot be a
* static `beforeLoad` redirect the way it can for verticals where every role
* lands on the same page (see `mining.index.tsx`).
*/
function VerticalHome({ slug }) {
	const { session, hydrated } = useSession();
	const navigate = useNavigate();
	const role = session?.vertical === slug ? session.role : null;
	import_react.useEffect(() => {
		if (!hydrated) return;
		navigate({
			to: role ? homeFor(slug, role) : "/",
			replace: true
		});
	}, [
		hydrated,
		role,
		slug,
		navigate
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted-foreground",
			children: "Opening your workspace…"
		})
	});
}
//#endregion
export { VerticalHome as t };
