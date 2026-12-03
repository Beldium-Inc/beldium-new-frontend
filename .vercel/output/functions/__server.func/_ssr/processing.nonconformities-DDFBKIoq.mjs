import { _ as lazyRouteComponent, v as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/processing.nonconformities-DDFBKIoq.js
var $$splitComponentImporter = () => import("./processing.nonconformities-CFrnPvQu.mjs");
var Route = createFileRoute("/processing/nonconformities")({
	/** `?ref=` deep-links a single record, so the notification bell can open it. */
	validateSearch: (search) => {
		const ref = search["ref"];
		return typeof ref === "string" && ref.trim() ? { ref: ref.trim() } : {};
	},
	head: () => ({ meta: [
		{ title: "Non-conformities · Beldium Processing Compliance" },
		{
			name: "description",
			content: "Non-conformity register with severity, corrective-action due dates and submitted evidence."
		},
		{
			property: "og:title",
			content: "Non-conformities · Beldium Processing Compliance"
		},
		{
			property: "og:description",
			content: "Non-conformity register and corrective-action tracking."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
