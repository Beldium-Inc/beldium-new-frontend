import { _ as lazyRouteComponent, v as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/onboarding.verify-DQWuLdXC.js
var $$splitComponentImporter = () => import("./onboarding.verify-DkRpaFI4.mjs");
var Route = createFileRoute("/onboarding/verify")({
	validateSearch: (search) => {
		const email = search["email"];
		return typeof email === "string" && email.trim() ? { email: email.trim() } : {};
	},
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
