//#region ../../../node_modules/.nitro/vite/services/ssr/assets/types-CcAr6ZJC.js
var ORGANISATION_TYPE_LABELS = {
	mining_company: "Mining company",
	logistics_company: "Logistics company",
	compliance_partner: "Compliance partner",
	regulator: "Regulator",
	laboratory: "Laboratory",
	inspection_body: "Inspection body",
	processing_company: "Processing company",
	warehouse_operator: "Warehouse operator",
	exporter: "Exporter",
	market_participant: "Market participant"
};
/** All fifteen roles the backend's MembershipRole defines, labelled as it labels them. */
var MEMBERSHIP_ROLE_LABELS = {
	owner: "Owner",
	admin: "Administrator",
	reviewer: "Reviewer",
	inspector: "Inspector",
	member: "Member",
	compliance_manager: "Compliance Manager",
	mining_compliance_officer: "Mining Compliance Officer",
	mining_engineer: "Mining Engineer",
	geologist: "Geologist",
	environmental_specialist: "Environmental Specialist",
	hse_specialist: "HSE Specialist",
	legal_regulatory_specialist: "Legal / Regulatory Specialist",
	analyst: "Analyst",
	read_only: "Read Only User",
	other: "Other"
};
/** Roles an organisation administrator may hold. */
var ORGANISATION_ADMIN_ROLES = ["owner", "admin"];
var JOIN_REQUEST_STATUS_LABELS = {
	pending: "Pending",
	approved: "Approved",
	rejected: "Declined",
	cancelled: "Cancelled"
};
function fullName(user) {
	return `${user.first_name} ${user.last_name}`.trim() || user.email;
}
var APPLICATION_STATUS_LABELS = {
	draft: "Draft",
	under_review: "Under review",
	action_required: "Information required",
	conditionally_approved: "Conditionally verified",
	verified: "Verified",
	rejected: "Rejected"
};
var DOCUMENT_STATUS_LABELS = {
	not_submitted: "Not submitted",
	requested: "Requested",
	submitted: "Submitted",
	verified: "Verified",
	rejected: "Rejected"
};
//#endregion
export { ORGANISATION_ADMIN_ROLES as a, MEMBERSHIP_ROLE_LABELS as i, DOCUMENT_STATUS_LABELS as n, ORGANISATION_TYPE_LABELS as o, JOIN_REQUEST_STATUS_LABELS as r, fullName as s, APPLICATION_STATUS_LABELS as t };
