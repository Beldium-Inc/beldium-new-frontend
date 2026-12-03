import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { r as SiteReview } from "./SiteReview-C_mZmqHv.mjs";
import { t as Route } from "./mining.sites._siteId-B8iGXPOb.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/mining.sites._siteId-BGJ2SSI_.js
var import_jsx_runtime = require_jsx_runtime();
function SiteDetail() {
	const { siteId } = Route.useParams();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteReview, { siteId });
}
//#endregion
export { SiteDetail as component };
