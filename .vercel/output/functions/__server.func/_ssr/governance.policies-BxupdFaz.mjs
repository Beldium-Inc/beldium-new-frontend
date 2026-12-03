import { _ as lazyRouteComponent, v as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/governance.policies-BxupdFaz.js
var $$splitComponentImporter = () => import("./governance.policies-C05beJYB.mjs");
var Route = createFileRoute("/governance/policies")({
	validateSearch: (search) => typeof search["open"] === "string" ? { open: search["open"] } : {},
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
