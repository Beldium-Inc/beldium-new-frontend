//#region ../../../node_modules/.nitro/vite/services/ssr/assets/hosts-Drzi0nGq.js
var QC_HOST = "qualitycontrol.beldium.com";
var COMPLIANCE_HOST = "compliance.beldium.com";
var WAREHOUSE_HOST = "warehouse.beldium.com";
var QC_PREFIXES = ["qualitycontrol.", "qac."];
var WAREHOUSE_PREFIXES = ["warehouse.", "warehousing."];
function hostname() {
	return typeof window === "undefined" ? null : window.location.hostname;
}
/** True when the given hostname is the Quality & Control site. */
function isQcHostname(host) {
	return QC_PREFIXES.some((p) => host.startsWith(p));
}
/** True on qualitycontrol.beldium.com, qac.beldium.com and their staging hosts. */
function isQcHost() {
	const host = hostname();
	return host !== null && isQcHostname(host);
}
/** True when the given hostname is the warehouse operators' site. */
function isWarehouseHostname(host) {
	return WAREHOUSE_PREFIXES.some((p) => host.startsWith(p));
}
/** True on warehouse.beldium.com, warehouse.localhost and their staging hosts. */
function isWarehouseHost() {
	const host = hostname();
	return host !== null && isWarehouseHostname(host);
}
/**
* True on a deployed Beldium host other than the Quality & Control and
* warehouse operator ones. False on
* localhost and preview URLs, so local work and previews never bounce away.
*/
function isOtherBeldiumHost() {
	const host = hostname();
	if (!host || isQcHost() || isWarehouseHost()) return false;
	return host === "beldium.com" || host.endsWith(".beldium.com");
}
/**
* True on the compliance site: a deployed Beldium host other than Q&C, or
* plain localhost in development. False on preview URLs, so they never bounce.
*/
function isComplianceHost() {
	const host = hostname();
	return isOtherBeldiumHost() || host === "localhost" || host === "127.0.0.1";
}
/**
* Full URL of a path on the Quality & Control host. Locally the Q&C site is
* qualitycontrol.localhost on the same port, which browsers resolve to this
* machine, so links between the two sites also work in development.
*/
function qcUrl(path) {
	const configured = {
		"BASE_URL": "/",
		"DEV": false,
		"MODE": "production",
		"PROD": true,
		"SSR": true,
		"TSS_DEV_SERVER": "false",
		"TSS_DEV_SSR_STYLES_BASEPATH": "/",
		"TSS_DEV_SSR_STYLES_ENABLED": "true",
		"TSS_DISABLE_CSRF_MIDDLEWARE_WARNING": "false",
		"TSS_INLINE_CSS_ENABLED": "false",
		"TSS_ROUTER_BASEPATH": "",
		"TSS_SERVER_FN_BASE": "/_serverFn/",
		"VITE_API_URL": "https://api.beldium.com"
	}["VITE_QC_SITE_URL"];
	if (configured) return `${configured.replace(/\/$/, "")}${path}`;
	if (typeof window !== "undefined") {
		const { protocol, hostname, port } = window.location;
		if (hostname === "localhost" || hostname === "127.0.0.1") return `${protocol}//qualitycontrol.localhost${port ? `:${port}` : ""}${path}`;
	}
	return `https://${QC_HOST}${path}`;
}
/**
* Full URL of a path on the compliance site, where regulators above Quality &
* Control sign in. Locally that is plain localhost on the same port.
*/
function complianceUrl(path) {
	const configured = {
		"BASE_URL": "/",
		"DEV": false,
		"MODE": "production",
		"PROD": true,
		"SSR": true,
		"TSS_DEV_SERVER": "false",
		"TSS_DEV_SSR_STYLES_BASEPATH": "/",
		"TSS_DEV_SSR_STYLES_ENABLED": "true",
		"TSS_DISABLE_CSRF_MIDDLEWARE_WARNING": "false",
		"TSS_INLINE_CSS_ENABLED": "false",
		"TSS_ROUTER_BASEPATH": "",
		"TSS_SERVER_FN_BASE": "/_serverFn/",
		"VITE_API_URL": "https://api.beldium.com"
	}["VITE_COMPLIANCE_SITE_URL"];
	if (configured) return `${configured.replace(/\/$/, "")}${path}`;
	if (typeof window !== "undefined") {
		const { protocol, hostname, port } = window.location;
		if (hostname.endsWith(".localhost")) return `${protocol}//localhost${port ? `:${port}` : ""}${path}`;
	}
	return `https://${COMPLIANCE_HOST}${path}`;
}
/**
* Full URL of a path on the warehouse operators' site. Locally that is
* warehouse.localhost on the same port.
*/
function warehouseUrl(path) {
	const configured = {
		"BASE_URL": "/",
		"DEV": false,
		"MODE": "production",
		"PROD": true,
		"SSR": true,
		"TSS_DEV_SERVER": "false",
		"TSS_DEV_SSR_STYLES_BASEPATH": "/",
		"TSS_DEV_SSR_STYLES_ENABLED": "true",
		"TSS_DISABLE_CSRF_MIDDLEWARE_WARNING": "false",
		"TSS_INLINE_CSS_ENABLED": "false",
		"TSS_ROUTER_BASEPATH": "",
		"TSS_SERVER_FN_BASE": "/_serverFn/",
		"VITE_API_URL": "https://api.beldium.com"
	}["VITE_WAREHOUSE_SITE_URL"];
	if (configured) return `${configured.replace(/\/$/, "")}${path}`;
	if (typeof window !== "undefined") {
		const { protocol, hostname, port } = window.location;
		if (hostname === "localhost" || hostname === "127.0.0.1" || hostname.endsWith(".localhost")) return `${protocol}//warehouse.localhost${port ? `:${port}` : ""}${path}`;
	}
	return `https://${WAREHOUSE_HOST}${path}`;
}
/** Sends the browser to the warehouse operators' site, keeping the given path. */
function goToWarehouseHost(path) {
	window.location.replace(warehouseUrl(path));
}
/** Sends the browser to the compliance site, keeping the given path. */
function goToComplianceHost(path) {
	window.location.replace(complianceUrl(path));
}
/** Sends the browser to the Quality & Control host, keeping the given path. */
function goToQcHost(path) {
	window.location.replace(qcUrl(path));
}
//#endregion
export { isComplianceHost as a, isQcHostname as c, qcUrl as d, warehouseUrl as f, goToWarehouseHost as i, isWarehouseHost as l, goToComplianceHost as n, isOtherBeldiumHost as o, goToQcHost as r, isQcHost as s, complianceUrl as t, isWarehouseHostname as u };
