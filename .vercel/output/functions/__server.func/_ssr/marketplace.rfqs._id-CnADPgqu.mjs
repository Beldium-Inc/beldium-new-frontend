import { _ as lazyRouteComponent, v as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/marketplace.rfqs._id-CnADPgqu.js
var $$splitComponentImporter = () => import("./marketplace.rfqs._id-CBNMfCQp.mjs");
var Route = createFileRoute("/marketplace/rfqs/$id")({
	head: () => ({ meta: [
		{ title: "RFQ aggregation | Beldium Marketplace" },
		{
			name: "description",
			content: "Aggregate verified mine capacity against an offtake RFQ, notify miners by SMS, email and in-app, then accept."
		},
		{
			property: "og:title",
			content: "RFQ aggregation | Beldium Marketplace"
		},
		{
			property: "og:description",
			content: "Roll up verified miner capacity to target volume and confirm aggregated supply."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
