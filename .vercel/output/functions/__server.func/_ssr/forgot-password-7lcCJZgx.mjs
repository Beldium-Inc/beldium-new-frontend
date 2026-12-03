import { _ as lazyRouteComponent, v as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as siteTitle } from "./site-title-CC8ITFAK.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/forgot-password-7lcCJZgx.js
var $$splitComponentImporter = () => import("./forgot-password-C1I3tuSx.mjs");
var Route = createFileRoute("/forgot-password")({
	ssr: false,
	validateSearch: (search) => {
		const email = search["email"];
		return typeof email === "string" && email.trim() ? { email: email.trim() } : {};
	},
	head: () => ({ meta: [{ title: siteTitle("Reset your password | Beldium Compliance") }, {
		name: "description",
		content: "Reset the password on your Beldium account."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
