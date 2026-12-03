import { _ as lazyRouteComponent, v as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as siteTitle } from "./site-title-CC8ITFAK.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/onboarding.invite-DfhClUHg.js
var $$splitComponentImporter = () => import("./onboarding.invite-CUbHAWJn.mjs");
var Route = createFileRoute("/onboarding/invite")({
	validateSearch: (search) => typeof search["token"] === "string" ? { token: search["token"] } : {},
	head: () => ({ meta: [{ title: siteTitle("Accept invitation | Beldium Compliance") }] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
