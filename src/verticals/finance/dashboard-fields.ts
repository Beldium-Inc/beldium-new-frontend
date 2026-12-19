import {
  CONDITION_FIELDS,
  DOCUMENT_FIELDS,
  FINANCE_SECTIONS,
  COMPLIANCE_SECTIONS,
  REVIEW_FIELDS,
} from "./fields";
export interface DashboardSection {
  id: string;
  title: string;
  fields: string[];
}
const section = (id: string, title: string, fields: string): DashboardSection => ({
  id,
  title,
  fields: fields.split("|"),
});
export const FINANCE_WORKSPACES: DashboardSection[] = [
  {
    id: "profile",
    title: "Organisation Profile",
    fields: [
      "Amendment rationale",
      "Institutional identity",
      "Ownership and governance",
      "Regulatory licences",
      "Financing mandate",
      "Financial capacity",
      "Supporting documents",
      "Verification status",
      "Approved financing products",
      "Permitted operating jurisdictions",
      "Compliance history",
    ],
  },
  {
    id: "products",
    title: "Financing Products",
    fields: [
      ...(FINANCE_SECTIONS[5]?.labels ?? []),
      "Eligibility criteria",
      "Document checklist",
      "Assessment requirements",
      "Contractual workflow",
      "Monitoring requirements",
      "Verified permission reference",
    ],
  },
  section(
    "applications",
    "Financing Applications",
    "Requesting organisation or individual|Originating sector|Financing purpose|Requested amount|Currency|Preferred financing structure|Required funding date|Proposed tenor|Transaction reference|RFQ reference|Purchase order reference|Mineral type|Quantity|Quality evidence|Expected transaction value|Existing financial commitments|Proposed collateral|Expected repayment source|Supporting financial information|Borrower consent to disclose information|Relationship manager|Credit analyst|Review deadline|Status",
  ),
  section(
    "diligence",
    "Structured Due Diligence",
    "Opportunity reference|Borrower assessment|Transaction assessment|Legal title assessment|Financial records assessment|Operational evidence assessment|Risk assessment|Evidence source|Evidence timestamp|Verification status|Applicable restrictions|Legal mineral ownership|Source legitimacy|Verified mineral quantity|Independently assessed mineral quality|Marketability|Valuation reliability|Storage conditions|Independent custody|Collateral manager arrangements|Existing security interests|Insurance coverage|Legal enforceability|Controlled release arrangements|Identifiable repayment source|Offtake and buyer reliability|Evidence completeness|Collateral readiness|Transaction readiness|Regulatory eligibility|Financial risk",
  ),
  section(
    "offer-details",
    "Offer Terms & Revisions",
    "Opportunity reference|Financing product|Offer type|Approved amount|Currency|Facility tenor|Interest or return structure|Arrangement fees|Commitment fees|Repayment structure|Grace period|Security requirements|Collateral requirements|Insurance requirements|Conditions precedent|Conditions subsequent|Financial covenants|Disbursement schedule|Default provisions|Offer validity|Required approvals|File version|Negotiation notes|Counteroffer reference|Acceptance or rejection|Status",
  ),
  section(
    "committee",
    "Credit and Investment Committee",
    "Offer reference|Committee name|Decision maker|Vote|Decision rationale|Approval conditions|Delegated authority limit|Conflict declarations|Decision timestamp|Required approvals|Status",
  ),
  section(
    "facilities",
    "Facilities and Investments",
    "Facility reference|Financing agreement reference|Borrower|Instrument type|Financing product|Currency|Approved amount|Outstanding obligations|Commitments|Maturity date|Contractual conditions|Performance milestones|Return structure|Status",
  ),
  section(
    "collateral-details",
    "Collateral Monitoring",
    "Collateral reference|Asset owner|Borrower|Secured financier|Asset description|Inventory lot reference|Quantity|Verified quality|Valuation|Valuation date|Security interest reference|Custodian|Independent collateral manager|Insurance status|Existing encumbrances|Release conditions|Monitoring frequency|Loan to value ratio|Borrowing base|Collateral coverage|Eligible inventory|Valuation adjustments|Collateral shortfalls|Margin calls|Substitutions|Movement type|Stock movement quantity|Movement timestamp|External security registry search|Release request|Independent release authorisations",
  ),
  section(
    "disbursements",
    "Disbursements",
    "Facility reference|Disbursement request reference|Currency|Requested amount|Conditions precedent|Milestone evidence|Authorised officer|Required approvals|Expected funding date|Settlement confirmation|Status",
  ),
  section(
    "escrow-records",
    "Escrow and Settlement",
    "Escrow arrangement reference|Licensed escrow provider|Funding confirmation|Currency|Expected funding amount|Confirmed funding amount|Beneficiary|Disbursement conditions|Milestone evidence|Release instructions|Settlement confirmations|Refund status|Dispute status|Reconciliation status",
  ),
  section(
    "repayments",
    "Repayments",
    "Facility reference|Instrument type|Currency|Principal|Interest|Fees|Scheduled payment date|Scheduled payment amount|Actual receipt date|Actual receipt amount|Outstanding balance|Overdue obligations|Equity distributions|Royalty receipts|Streaming delivery obligations|Contractual performance|Status",
  ),
  section(
    "portfolio",
    "Portfolio and Risk",
    "Portfolio reference|Methodology|Concentration|Exposure|Collateral coverage|Arrears|Currency exposure|Early warning indicators|Borrower creditworthiness|Repayment capacity|Commodity price exposure|Buyer creditworthiness|Collateral quality|Inventory concentration|Legal enforceability|Operational performance|Insurance coverage|Transaction completion risk|Risk classification|Independent review",
  ),
  section(
    "reports",
    "Reports",
    "Report name|Reporting period|Institution reference|Report type|Authorised scope|Currency|Report findings",
  ),
  {
    id: "vault",
    title: "Document Vault",
    fields: [
      ...DOCUMENT_FIELDS,
      "Institution reference",
      "Borrower reference",
      "Transaction reference",
      "Access classification",
    ],
  },
  section(
    "information",
    "Information Requests",
    "Institution reference|Application reference|Related review section|Required document or action|Responsible applicant|Due date|Response evidence|Response notes|Status",
  ),
  section(
    "expiry",
    "Expiring Documents",
    "Document reference|Document type|Issuing authority|Expiry date|Responsible applicant|Renewal evidence|Status",
  ),
  section(
    "team",
    "Team and Access",
    "Full name|Institutional email|Department|Job title|Requested role|Reason for joining|Supporting authorisation|Organisation reference|Join code|Invitation recipient|Assigned role|Invitation expiry date|Membership decision|Access restrictions|Access history|Status",
  ),
  section(
    "security",
    "Notifications and Security",
    "Notification event|Institution reference|Application or transaction reference|Notification preference|Delivery status|Session reference|Session device|Session last active date|Multifactor authentication request|Account recovery request|Security incident report",
  ),
  section(
    "insurance",
    "Insurance",
    "Policy reference|Policy type|Insurer identity|Policy scope|Exclusions|Coverage limits|Expiry date|Beneficiary|Loss payee|Insurance status|Verification evidence",
  ),
];
export const COMPLIANCE_WORKSPACES: DashboardSection[] = [
  section(
    "applications",
    "Applications",
    "Application reference|Institution|Institution classification|Assigned reviewer|Assignment date|Review deadline|Status|Risk classification",
  ),
  section(
    "regulatory",
    "Regulatory Verification",
    "Institution|Home regulatory jurisdiction|Primary regulatory authority|Licence classification|Licence number|Licence issuance date|Expiry date|Regulatory registration status|Permitted financial activities|Restricted activities|Countries in which financing is authorised|Cross border financing permissions|Regulatory enforcement disclosures|Verification source|Submitted evidence|Findings|Review status",
  ),
  section(
    "capacity",
    "Financial Capability Assessment",
    "Institution|Reporting currency|Financial reporting period|Declared financial capacity|Independently verified capacity|Total assets|Institutional capital|Assets under management|Committed fund capital|Available deployable capital|Audited financial statements|External auditor|Verification source|Findings|Risk classification|Review status",
  ),
  section(
    "crime",
    "Financial Crime Compliance",
    "Institution|Screening reference|Screening scope|Screening source|AML and CFT assessment|Sanctions screening|Beneficial ownership assessment|Risk findings|Escalation reference|Assigned reviewer|Access classification|Review status",
  ),
  section(
    "assurance",
    "Collateral and Security Assurance",
    "Institution|Collateral reference|Legal security evidence|Security interest reference|External registry search|Collateral management arrangements|Independent verification findings|Insurance evidence|Legal enforceability|Review status",
  ),
  section(
    "risk",
    "Risk Assessment",
    "Institution or transaction reference|Methodology|Weight|Licensing risk|Regulatory enforcement risk|Financial capacity risk|Ownership transparency|Financial crime risk|Jurisdictional risk|Governance risk|Operational risk|Cybersecurity risk|Counterparty risk|Environmental and social risk|Conflicts of interest|Borrower creditworthiness|Repayment capacity|Commodity price exposure|Currency exposure|Buyer creditworthiness|Collateral quality|Collateral coverage|Inventory concentration|Legal enforceability|Operational performance|Insurance coverage|Transaction completion risk|Independent review|Risk classification",
  ),
  section(
    "information",
    "Information Requests",
    "Institution|Application reference|Related review section|Required document or action|Responsible applicant|Due date|Response evidence|Corrective action|Status",
  ),
  {
    id: "condition-details",
    title: "Approval Conditions & Evidence Decisions",
    fields: CONDITION_FIELDS,
  },
  section(
    "expiry",
    "Expiring Documents",
    "Institution|Document reference|Document type|Issuing authority|Expiry date|Renewal evidence|Assigned reviewer|Status",
  ),
  section(
    "oversight",
    "Regulatory Oversight",
    "Country|Regulatory jurisdiction|Financial authority|Institution classification|Licence classification|Permitted activities|Restricted activities|Verification requirements|Public registry references|Applicable statutory instruments|Review frequency|Effective date|Department|Delegated responsibilities|Delegation of authority|Data sharing restrictions|Independent validation status",
  ),
  section(
    "decisions",
    "Decisions and Verification Records",
    "Institution|Verification reference|Verified institution classification|Verified financial activities|Permitted jurisdictions|Supporting evidence|Applicable restrictions|Verification date|Review date|Authorised decision maker|Decision rationale|Current status",
  ),
  section(
    "reports",
    "Reports",
    "Report name|Reporting period|Institution|Jurisdiction|Authorised scope|Report findings",
  ),
  {
    id: "profile",
    title: "Organisation Profile",
    fields: [
      ...(COMPLIANCE_SECTIONS[0]?.labels ?? []),
      "Personnel",
      "Permissions",
      "Verification status",
      "Amendment rationale",
    ],
  },
  section(
    "team",
    "Team and Access",
    "Full name|Institutional email|Department|Job title|Requested role|Reason for joining|Institution|Invitation recipient|Invitation expiry date|Delegated verification responsibilities|Authorisation limits|Jurisdictional scope|Membership decision|Access restrictions|Access history|Status",
  ),
];
export const CASE_REVIEW_FIELDS = REVIEW_FIELDS;
