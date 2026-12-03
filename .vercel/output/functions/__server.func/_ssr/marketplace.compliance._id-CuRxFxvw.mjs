import { _ as lazyRouteComponent, v as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/marketplace.compliance._id-CuRxFxvw.js
var $$splitComponentImporter = () => import("./marketplace.compliance._id-DYB4ML_w.mjs");
var Route = createFileRoute("/marketplace/compliance/$id")({
	head: () => ({ meta: [
		{ title: "Application review | Beldium Compliance" },
		{
			name: "description",
			content: "Review corporate information, ownership, representatives, documents, risk and limits for a marketplace applicant."
		},
		{
			property: "og:title",
			content: "Application review | Beldium Compliance"
		},
		{
			property: "og:description",
			content: "Verify, reject, request information, flag or escalate an onboarding application."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
