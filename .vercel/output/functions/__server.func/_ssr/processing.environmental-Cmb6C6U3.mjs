import { _ as lazyRouteComponent, v as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/processing.environmental-Cmb6C6U3.js
var $$splitComponentImporter = () => import("./processing.environmental-Bdky6U7Z.mjs");
var Route = createFileRoute("/processing/environmental")({
	/** `?ref=` deep-links a single record, so the notification bell can open it. */
	validateSearch: (search) => {
		const ref = search["ref"];
		return typeof ref === "string" && ref.trim() ? { ref: ref.trim() } : {};
	},
	head: () => ({ meta: [
		{ title: "Environmental alerts · Beldium Processing Compliance" },
		{
			name: "description",
			content: "Environmental threshold exceedances across monitored processing facilities, with severity and status."
		},
		{
			property: "og:title",
			content: "Environmental alerts · Beldium Processing Compliance"
		},
		{
			property: "og:description",
			content: "Environmental exceedance monitoring across processing facilities."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
