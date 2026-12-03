import { _ as lazyRouteComponent, v as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/governance.invitation-DUMEodxN.js
var $$splitComponentImporter = () => import("./governance.invitation-DoauJfz1.mjs");
var Route = createFileRoute("/governance/invitation")({
	ssr: false,
	validateSearch: (search) => typeof search["token"] === "string" ? { token: search["token"] } : {},
	head: () => ({ meta: [{ title: "Accept invitation | Beldium Governance" }] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
