import { i as apiFetch } from "./client-CU6z9Orn.mjs";
import { n as useQuery } from "../_libs/tanstack__react-query.mjs";
import { J as useHasTokens } from "./queries-DekPZGz_.mjs";
import { l as isWarehouseHost, s as isQcHost } from "./hosts-Drzi0nGq.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/options-ytCdyKm-.js
var env = {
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
};
var MINER_PORTAL_URL = env["VITE_MINER_PORTAL_URL"] ?? "https://miners.beldium.com";
env["VITE_LOGISTICS_PORTAL_URL"];
var REGULATORY = {
	key: "regulatory",
	kind: "regulatory",
	label: "Regulatory access",
	description: "For a government regulator or oversight agency. Ask for read-only access to one or more sectors. A Beldium operator checks your official email or agency letter and approves it.",
	role: "regulator-org",
	note: "Read only · approved by Beldium"
};
var REGULATOR_OFFICER = {
	key: "regulator-officer",
	kind: "specific",
	label: "Join your agency's regulator account",
	description: "Your agency already has approved access. Enter the join code your agency administrator shared.",
	role: "regulator-officer",
	org_path: "existing",
	note: "Join code from your agency"
};
/** The compliance-partner side is the same in every sector except Quality & Control. */
function partnerSide(sectorName, extra = []) {
	return {
		key: "partner",
		label: "Compliance partner",
		description: `Firms and professionals that review ${sectorName.toLowerCase()} applicants for Beldium.`,
		options: [
			{
				key: "register",
				kind: "register",
				label: "Register a new compliance firm",
				description: "Your firm is not on Beldium yet. You become its administrator and complete its application.",
				role: "compliance-org",
				org_path: "new",
				note: "You become the admin"
			},
			{
				key: "join",
				kind: "join",
				label: "Join an existing compliance firm",
				description: "Your firm is already on Beldium. Use the join code from your administrator, or the link in your invitation email.",
				role: "compliance-officer",
				org_path: "existing",
				note: "Staff until your admin changes your role"
			},
			REGULATORY,
			{
				key: "independent",
				kind: "specific",
				label: "Independent compliance professional",
				description: "An individual who takes review assignments without belonging to a firm.",
				role: "independent",
				note: "Individual"
			},
			REGULATOR_OFFICER,
			...extra
		]
	};
}
var FALLBACK = {
	mining: [partnerSide("Mining")],
	processing: [partnerSide("Processing")],
	warehousing: [partnerSide("Warehousing")],
	export: [partnerSide("Export")],
	marketplace: [partnerSide("Marketplace")],
	logistics: [partnerSide("Logistics")],
	governance: [],
	quality: [{
		key: "partner",
		label: "Quality & Control partner",
		description: "Laboratories, assay, inspection and conformity assessment organisations and their staff.",
		options: [
			{
				key: "register",
				kind: "register",
				label: "Register a laboratory or Q&C organisation",
				description: "Your organisation is not on Beldium yet. You become its administrator and complete the 11-step application.",
				role: "compliance-org",
				org_path: "new",
				note: "Organisation · you become the admin"
			},
			{
				key: "join",
				kind: "join",
				label: "Join an existing Q&C organisation as an officer or inspector",
				description: "Individual inspectors and sampling officers working for a registered Q&C organisation.",
				role: "compliance-officer",
				org_path: "existing",
				note: "Individual · 8 application steps"
			},
			REGULATORY,
			{
				key: "analyst",
				kind: "specific",
				label: "Laboratory analyst",
				description: "Bench analysts running accredited methods inside a registered laboratory.",
				role: "laboratory-analyst",
				org_path: "existing",
				note: "Individual"
			},
			{
				key: "independent",
				kind: "specific",
				label: "Independent quality professional",
				description: "An individual providing eligible quality and control services independently.",
				role: "independent",
				note: "Individual"
			},
			REGULATOR_OFFICER
		]
	}]
};
/**
* The options for a sector: the server's list when BE-O1 is live, otherwise
* the fallback. A failed request is not an error for the person signing up.
*/
function useOnboardingOptions(sector) {
	useHasTokens();
	const server = useQuery({
		queryKey: [
			"onboarding",
			"options",
			sector
		],
		queryFn: () => apiFetch("/onboarding/options/", { query: { sector: sector ?? "" } }),
		enabled: Boolean(sector),
		retry: false,
		staleTime: 3e5
	}).data?.dashboards;
	if (server && server.length) return {
		dashboards: forThisSite(server, sector),
		fromServer: true
	};
	return {
		dashboards: forThisSite(sector ? FALLBACK[sector] : [], sector),
		fromServer: false
	};
}
var REGULATOR_ROLES = ["regulator-org", "regulator-officer"];
/**
* What warehouse.beldium.com offers: the warehouse operators themselves. They
* register their company and facilities (the participant application, BE-O3)
* or join a company already on Beldium. Compliance firms and regulators who
* review warehouses sign up on the compliance site.
*/
var WAREHOUSE_OPERATOR_SIDE = {
	key: "applicant",
	label: "Warehouse operator",
	description: "Operators of mineral warehouses, depots and bonded stores.",
	options: [{
		key: "register",
		kind: "register",
		label: "Register a warehouse operator",
		description: "Your company is not on Beldium yet. Register it and its warehouses, then complete the accreditation application. You become its administrator.",
		role: "participant",
		org_path: "new",
		note: "Company · you become the admin"
	}, {
		key: "join",
		kind: "join",
		label: "Join your company's warehouse team",
		description: "Your company is already on Beldium. Use the join code from your administrator, or the link in your invitation email.",
		role: "participant-member",
		org_path: "existing",
		note: "Staff until your admin changes your role"
	}]
};
/**
* Regulators sit above Quality & Control. Labs and Q&C staff sign up on
* qualitycontrol.beldium.com, which offers no regulator options; regulators
* sign up on the compliance site, where the Quality & Control oversight entry
* offers only the two regulator options (agency access, join your agency).
*/
function forThisSite(dashboards, sector) {
	if (isWarehouseHost()) return sector === "warehousing" ? [WAREHOUSE_OPERATOR_SIDE] : [];
	if (isQcHost()) return dashboards.map((d) => ({
		...d,
		options: d.options.filter((o) => !REGULATOR_ROLES.includes(o.role))
	}));
	if (sector !== "quality") return dashboards;
	const options = dashboards.flatMap((d) => d.options).filter((o) => REGULATOR_ROLES.includes(o.role));
	return [{
		key: "partner",
		label: "Quality & Control oversight",
		description: "Government regulators and oversight agencies with read-only access to Q&C.",
		options: options.length ? options : [REGULATORY, REGULATOR_OFFICER]
	}];
}
//#endregion
export { useOnboardingOptions as n, MINER_PORTAL_URL as t };
