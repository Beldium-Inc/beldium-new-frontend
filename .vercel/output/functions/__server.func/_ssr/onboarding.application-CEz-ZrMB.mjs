import { _ as lazyRouteComponent, v as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as siteTitle } from "./site-title-CC8ITFAK.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/onboarding.application-CEz-ZrMB.js
var $$splitComponentImporter = () => import("./onboarding.application-qoQxlKsT.mjs");
var Route = createFileRoute("/onboarding/application")({
	component: lazyRouteComponent($$splitComponentImporter, "component"),
	validateSearch: (search) => ({
		...search["step"] === "documents" ? { step: "documents" } : {},
		...search["flow"] === "logistics-company" ? { flow: "logistics-company" } : {}
	}),
	head: () => ({ meta: [
		{ title: siteTitle("Compliance Application | Beldium Compliance") },
		{
			name: "description",
			content: "Complete your Beldium compliance application: organisation details, services, credentials, personnel and declarations."
		},
		{
			property: "og:title",
			content: siteTitle("Compliance Application | Beldium Compliance")
		},
		{
			property: "og:description",
			content: "Register as an approved Beldium compliance partner or professional."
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
