import { _ as lazyRouteComponent, v as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/onboarding.submitted-5uAPbkss.js
var $$splitComponentImporter = () => import("./onboarding.submitted-eVmMsblM.mjs");
var Route = createFileRoute("/onboarding/submitted")({
	component: lazyRouteComponent($$splitComponentImporter, "component"),
	validateSearch: (search) => {
		const text = (value) => typeof value === "string" && value.trim() ? value.trim() : void 0;
		const id = text(search["id"]);
		const reference = text(search["reference"]);
		return {
			...id ? { id } : {},
			...reference ? { reference } : {}
		};
	},
	head: () => ({ meta: [
		{ title: "Application Submitted · Beldium Mining Compliance" },
		{
			name: "description",
			content: "Your Beldium mining compliance application has been submitted and is now under review."
		},
		{
			property: "og:title",
			content: "Application Submitted · Beldium Mining Compliance"
		},
		{
			property: "og:description",
			content: "Your Beldium mining compliance application is under review."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary"
		}
	] })
});
//#endregion
export { Route as t };
