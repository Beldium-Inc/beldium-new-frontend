import { _ as lazyRouteComponent, v as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/onboarding.join-BDN2kK4h.js
var $$splitComponentImporter = () => import("./onboarding.join-fv3ifHUV.mjs");
var Route = createFileRoute("/onboarding/join")({
	validateSearch: (search) => {
		const code = search["code"];
		return typeof code === "string" && code.trim() ? { code: code.trim() } : {};
	},
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
