import { _ as lazyRouteComponent, v as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/onboarding.role-DycFGEZJ.js
var $$splitComponentImporter = () => import("./onboarding.role-BoZgQOU5.mjs");
var Route = createFileRoute("/onboarding/role")({
	validateSearch: (search) => search["side"] === "applicant" || search["side"] === "partner" ? { side: search["side"] } : {},
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
