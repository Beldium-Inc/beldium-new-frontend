//#region ../../../node_modules/.nitro/vite/services/ssr/assets/verticals-qj1aJwpj.js
var VERTICALS = [
	{
		slug: "mining",
		name: "Mining Compliance",
		tagline: "Site licensing, production, sampling and environmental oversight.",
		roles: [
			{
				id: "partner",
				label: "Compliance Partner",
				blurb: "Full review workspace: applications, mine reviews, scoring, inspections, non-conformities and reporting.",
				home: "/dashboard"
			},
			{
				id: "miner",
				label: "Miner / Producer",
				blurb: "Operator view of your organisation, sites, licences, production and outstanding compliance actions.",
				home: "/dashboard",
				hiddenOnSignIn: true
			},
			{
				id: "regulator",
				label: "Regulatory Oversight",
				blurb: "Read-mostly oversight of the register, licence status, inspections, alerts and audit history.",
				home: "/dashboard"
			}
		]
	},
	{
		slug: "processing",
		name: "Processing Compliance",
		tagline: "Processor onboarding, traceability, incidents and monitoring.",
		roles: [
			{
				id: "operator",
				label: "Compliance Operator",
				blurb: "Review processor applications, verify evidence and own the compliance decision record.",
				home: "/dashboard"
			},
			{
				id: "processor",
				label: "Processor / Applicant",
				blurb: "Complete your application section by section, upload evidence, answer information requests and close findings.",
				home: "/dashboard"
			},
			{
				id: "regulator",
				label: "Regulatory Oversight",
				blurb: "Oversight of processor status, incidents, inspections and audit history.",
				home: "/dashboard"
			}
		]
	},
	{
		slug: "export",
		name: "Export Compliance",
		tagline: "Consignment verification, evidence review and export records.",
		roles: [
			{
				id: "operator",
				label: "Compliance Operator",
				blurb: "Full review workflow: work queue, exporter verification, document actions, non-conformities and compliance decisions.",
				home: "/queue"
			},
			{
				id: "exporter",
				label: "Exporter",
				blurb: "Submit consignments, upload evidence and track verification status.",
				home: "/dashboard"
			},
			{
				id: "regulator",
				label: "Regulatory Oversight",
				blurb: "Oversight desk view of shipments, flags and compliance records.",
				home: "/oversight"
			}
		]
	},
	{
		slug: "quality",
		name: "Quality & Control",
		tagline: "Sample custody, laboratory testing and material certificates.",
		roles: [
			{
				id: "operator",
				label: "Compliance Operator",
				blurb: "Verifies Quality & Control Partners and owns the decision record.",
				home: "/dashboard"
			},
			{
				id: "partner",
				label: "Quality Partner",
				blurb: "Accredited laboratory executing tests and issuing certificates.",
				home: "/dashboard"
			},
			{
				id: "miner",
				label: "Miner / Producer",
				blurb: "Registers lots and samples, tracks custody to the lab.",
				home: "/dashboard"
			},
			{
				id: "buyer",
				label: "Buyer",
				blurb: "Verifies certificates and material provenance before purchase.",
				home: "/dashboard"
			},
			{
				id: "regulator",
				label: "Regulatory Oversight",
				blurb: "Read-only oversight of certificates, samples and non-conformities.",
				home: "/dashboard"
			}
		]
	},
	{
		slug: "warehousing",
		name: "Warehousing Compliance",
		tagline: "Facility accreditation, inventory custody and release control.",
		roles: [
			{
				id: "partner",
				label: "Compliance Partner",
				blurb: "Reviews facility applications, runs inspections and issues accreditation decisions.",
				home: "/partner"
			},
			{
				id: "operator",
				label: "Warehouse Operator",
				blurb: "Runs the facility: receiving, locations, inventory, releases and incidents.",
				home: "/operator",
				hiddenOnSignIn: true
			},
			{
				id: "regulator",
				label: "Regulatory Oversight",
				blurb: "Read-only oversight of facilities, certificates, inspections and incidents.",
				home: "/regulator"
			}
		]
	},
	{
		slug: "logistics",
		name: "Logistics Compliance",
		tagline: "Carrier accreditation, fleet and driver compliance, movement audit.",
		roles: [
			{
				id: "operator",
				label: "Compliance Operator",
				blurb: "Full review workspace: applications, documents, risk, requests and reporting.",
				home: "/operator"
			},
			{
				id: "partner",
				label: "Logistics Partner",
				blurb: "Manage your company, fleet, drivers and compliance submissions.",
				home: "/partner",
				hiddenOnSignIn: true
			},
			{
				id: "regulator",
				label: "Regulatory Oversight",
				blurb: "Oversight of registered operators, expiring documents and alerts.",
				home: "/regulator"
			},
			{
				id: "admin",
				label: "Administrator",
				blurb: "Platform administration and configuration.",
				home: "/admin"
			}
		]
	},
	{
		slug: "marketplace",
		name: "Marketplace Compliance",
		tagline: "Verified offtake: RFQs, offers, orders and settlement.",
		roles: [
			{
				id: "operator",
				label: "Compliance Operator",
				blurb: "Verifies participants and owns the compliance decision record.",
				home: "/dashboard"
			},
			{
				id: "buyer",
				label: "Buyer",
				blurb: "Source verified material, raise RFQs and place orders.",
				home: "/dashboard"
			},
			{
				id: "offtaker",
				label: "Offtaker",
				blurb: "Contract long-term supply against verified compliance records.",
				home: "/dashboard"
			},
			{
				id: "oem",
				label: "OEM",
				blurb: "Trace material provenance into the manufacturing supply chain.",
				home: "/dashboard"
			}
		]
	},
	{
		slug: "governance",
		name: "Governance & Risk",
		tagline: "Policy, enterprise risk, regulatory analysis and cross sector oversight.",
		roles: [{
			id: "internal",
			label: "Beldium Governance Team",
			blurb: "Executives, analysts and risk and policy officers: draft and approve policy, run the risk register and report.",
			home: "/dashboard"
		}, {
			id: "external",
			label: "Institutional Reviewer",
			blurb: "Regulators, financiers and advisors invited to review records or follow oversight read only.",
			home: "/dashboard"
		}]
	}
];
var VERTICAL_BY_SLUG = Object.fromEntries(VERTICALS.map((v) => [v.slug, v]));
/**
* The shared compliance dashboards. The Miner Portal (`/miner-portal`) is a
* standalone entry point with its own branding and sign-in flow, but it now
* hands off into this same `mining` vertical scoped to the `miner` role,
* there is no separate vertical to exclude here any more.
*/
var COMPLIANCE_VERTICALS = VERTICALS.filter((v) => v.slug !== "governance");
/**
* The sectors people join on the compliance site. Quality & Control is a
* sector of its own with its own site (qualitycontrol.beldium.com), so labs
* and Q&C operators sign up and sign in there, not here. It stays in
* COMPLIANCE_VERTICALS because regulators and staff vetting still cover it.
*/
var COMPLIANCE_SITE_VERTICALS = COMPLIANCE_VERTICALS.filter((v) => v.slug !== "quality");
/**
* Governance is not a compliance sector: nobody onboards an organisation into
* it. Access is by invitation or an approved request, and what a person may do
* there comes from their governance role on the server.
*/
var GOVERNANCE_VERTICAL = VERTICAL_BY_SLUG.governance;
/** The roles offered on the shared sign-in page for a vertical. */
function signInRoles(vertical) {
	return vertical.roles.filter((r) => !r.hiddenOnSignIn);
}
function roleIn(slug, roleId) {
	return VERTICAL_BY_SLUG[slug].roles.find((r) => r.id === roleId);
}
function homeFor(slug, roleId) {
	return `/${slug}${roleIn(slug, roleId)?.home ?? VERTICAL_BY_SLUG[slug].roles[0].home}`;
}
//#endregion
export { homeFor as a, VERTICAL_BY_SLUG as i, COMPLIANCE_VERTICALS as n, roleIn as o, GOVERNANCE_VERTICAL as r, signInRoles as s, COMPLIANCE_SITE_VERTICALS as t };
