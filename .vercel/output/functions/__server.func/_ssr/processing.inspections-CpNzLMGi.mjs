import { _ as lazyRouteComponent, v as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/processing.inspections-CpNzLMGi.js
var $$splitComponentImporter = () => import("./processing.inspections-BCVw8a_j.mjs");
var Route = createFileRoute("/processing/inspections")({
	/** `?ref=` deep-links a single record, so the notification bell can open it. */
	validateSearch: (search) => {
		const ref = search["ref"];
		return typeof ref === "string" && ref.trim() ? { ref: ref.trim() } : {};
	},
	head: () => ({ meta: [
		{ title: "Inspections · Beldium Processing Compliance" },
		{
			name: "description",
			content: "Inspection queue covering pre-approval, routine, follow-up and incident-triggered site visits."
		},
		{
			property: "og:title",
			content: "Inspections · Beldium Processing Compliance"
		},
		{
			property: "og:description",
			content: "Inspection queue and site-visit outcomes across registered facilities."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
