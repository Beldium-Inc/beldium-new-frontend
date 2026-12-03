import { t as getRequestHost$1 } from "./request-response-DGnJc8jy.mjs";
import { c as isQcHostname, u as isWarehouseHostname } from "./hosts-Drzi0nGq.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/site-title-CC8ITFAK.js
var currentHostname = () => getRequestHost$1({ xForwardedHost: true }).split(":")[0] ?? "";
var Q_AND_C = "Beldium Quality & Control";
var WAREHOUSE = "Beldium Warehouse Operators";
/**
* A page title for the site the person is on. The pages shared by both sites
* (home, sign-in, onboarding) are titled for the compliance site; on the
* Quality & Control and warehouse operator sites they carry that site's name.
*/
function siteTitle(title) {
	const host = currentHostname();
	if (isQcHostname(host)) return title.replace(/Beldium Compliance( Platform)?/, Q_AND_C);
	if (isWarehouseHostname(host)) return title.replace(/Beldium Compliance( Platform)?/, WAREHOUSE);
	return title;
}
//#endregion
export { siteTitle as t };
