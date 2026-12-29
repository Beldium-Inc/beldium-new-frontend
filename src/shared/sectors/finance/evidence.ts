// The finance evidence catalogue (schema beldium.finance.evidence.v1), ported
// from the Finance Hub v6 prototype (dist/evidence-catalog.js). Both finance
// hubs use it: the institution application lists what to upload, and the
// compliance desk lists what to review. It is Beldium's proposed due diligence
// baseline, not a legal checklist for any one country. Requirement ids are
// stable: the back end list (items F3 and C1) keeps the same ids.

export type ReviewKind =
  | "Regulatory verification"
  | "Governance and financial capacity"
  | "Financial crime compliance"
  | "Risk and assurance"
  | "Document verification";

export const REVIEW_KINDS: ReviewKind[] = [
  "Regulatory verification",
  "Governance and financial capacity",
  "Financial crime compliance",
  "Risk and assurance",
  "Document verification",
];

export type SubjectKind = "Institution" | "Professional" | "Membership" | "Staff";

export type Requirement = {
  id: string;
  category: string;
  label: string;
  group: string;
  description: string;
  review: ReviewKind;
  required: boolean;
};

export const EVIDENCE_SCHEMA_VERSION = "beldium.finance.evidence.v1";
const record = (
  category: string,
  group: string,
  description: string,
  review: ReviewKind = "Document verification",
  label = category,
): Requirement => ({
  id: category
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, ""),
  category,
  label,
  group,
  description,
  review,
  required: true,
});
const R = record;
const core = [
  R(
    "Authorisation",
    "Legal identity and representative",
    "Signed board resolution, appointment letter or power of attorney authorising the representative.",
    "Regulatory verification",
  ),
  R(
    "Representative identity",
    "Legal identity and representative",
    "Fictional identity and professional identification of the authorised representative.",
  ),
  R(
    "Registration",
    "Legal identity and representative",
    "Incorporation certificate, statutory establishment instrument, charter or equivalent legal identity evidence.",
    "Regulatory verification",
  ),
  R(
    "Constitutional documents",
    "Legal identity and representative",
    "Constitution, articles, trust deed, founding charter or equivalent governing instrument.",
    "Regulatory verification",
  ),
  R(
    "Regulatory licence",
    "Legal and regulatory standing",
    "Current licence, regulator authorisation, statutory operating mandate, or documented legal exemption / non-applicability with basis and issuing authority. Independent review required.",
    "Regulatory verification",
    "Regulatory licence / statutory authority / exemption",
  ),
  R(
    "Regulatory standing",
    "Legal and regulatory standing",
    "Current good-standing, regulatory correspondence, sanctions restrictions and renewal evidence, or reasoned non-applicability statement.",
    "Regulatory verification",
  ),
  R(
    "Tax status",
    "Legal and regulatory standing",
    "Tax registration and clearance or equivalent exemption / non-applicability evidence.",
    "Regulatory verification",
  ),
  R(
    "Operating jurisdictions",
    "Legal and regulatory standing",
    "Permitted jurisdictions, cross-border activity permissions and restrictions or legal assessment.",
    "Regulatory verification",
  ),
  R(
    "Governance",
    "Governance and ownership",
    "Board structure, senior management register and governance framework.",
    "Governance and financial capacity",
  ),
  R(
    "Ownership and control",
    "Governance and ownership",
    "Shareholder / beneficial ownership register, public ownership or controlling-person declaration with ownership chain as applicable.",
    "Financial crime compliance",
  ),
  R(
    "Committee terms",
    "Governance and ownership",
    "Credit or investment committee terms of reference, quorum and decision procedure.",
    "Governance and financial capacity",
  ),
  R(
    "Delegated authority",
    "Governance and ownership",
    "Approved approval limits, authorised signatory matrix and maker-checker arrangements.",
    "Governance and financial capacity",
  ),
  R(
    "Conflicts policy",
    "Governance and ownership",
    "Conflict-of-interest disclosure, escalation, independence and related-party policy.",
    "Risk and assurance",
  ),
  R(
    "Financial statements",
    "Financial capacity",
    "Most recent available independently audited accounts or equivalent audited public financial reports, with period and auditor reference.",
    "Governance and financial capacity",
  ),
  R(
    "Capital availability",
    "Financial capacity",
    "Evidence of approved deployable capital, commitments, budget or liquidity and relevant restrictions; fictional proof only.",
    "Governance and financial capacity",
  ),
  R(
    "Source of funds",
    "Financial capacity",
    "Evidence of capital origin / funding sources and restrictions on use.",
    "Financial crime compliance",
  ),
  R(
    "Financial capacity assessment",
    "Financial capacity",
    "Capital adequacy, liquidity / solvency or mandate-specific capacity assessment; explain non-applicability where appropriate.",
    "Governance and financial capacity",
  ),
  R(
    "Track record",
    "Financial capacity",
    "Relevant financing mandates, completed transactions or experience references; disclose limited track record.",
    "Governance and financial capacity",
  ),
  R(
    "Financing mandate",
    "Financing products and mandate",
    "Approved investment / credit policy and mandate specifying eligible borrowers, instruments, minerals, jurisdictions, tenor, limits and exclusions.",
    "Governance and financial capacity",
  ),
  R(
    "Collateral and insurance policy",
    "Financing products and mandate",
    "Collateral eligibility, valuation, security perfection, guarantees and insurance requirements.",
    "Risk and assurance",
  ),
  R(
    "Risk policy",
    "Risk and compliance framework",
    "Credit, market, liquidity, operational risk framework, risk appetite and exposure limits.",
    "Risk and assurance",
  ),
  R(
    "AML CFT sanctions policy",
    "Risk and compliance framework",
    "AML/CFT, sanctions screening, customer and beneficial-owner due diligence and escalation procedures.",
    "Financial crime compliance",
  ),
  R(
    "Fraud and anti-bribery policy",
    "Risk and compliance framework",
    "Anti-fraud, anti-bribery, whistleblowing, investigations and recordkeeping controls.",
    "Financial crime compliance",
  ),
  R(
    "Environmental social policy",
    "Risk and compliance framework",
    "Environmental and social risk, responsible mineral sourcing and exclusion / remediation framework.",
    "Risk and assurance",
  ),
  R(
    "Information security policy",
    "Risk and compliance framework",
    "Data protection, confidentiality, information security and access controls.",
    "Risk and assurance",
  ),
  R(
    "Business continuity and audit",
    "Risk and compliance framework",
    "Business continuity, incident response, complaints and internal audit arrangements.",
    "Risk and assurance",
  ),
];
const specific: Record<string, string[]> = {
  "Commercial bank": ["Banking prudential reporting", "Deposit and liquidity supervision"],
  "Merchant bank": ["Merchant banking activity mandate", "Prudential reporting"],
  "Development finance institution": [
    "Development mandate and ownership instrument",
    "Development investment eligibility and impact framework",
  ],
  "Multilateral development bank": [
    "Founding treaty or multilateral charter",
    "Member capital subscriptions and governing board mandate",
  ],
  "Regional development bank": [
    "Regional founding agreement or charter",
    "Member capital subscriptions and regional eligibility",
  ],
  "Export credit agency": [
    "Government export credit mandate",
    "Guarantee and export eligibility framework",
  ],
  "Trade finance institution": [
    "Trade finance authorisation and product framework",
    "Trade transaction and counterparty controls",
  ],
  "Investment bank": [
    "Investment banking and securities activity authority",
    "Client asset and market conduct controls",
  ],
  "Asset management company": [
    "Asset management authority and fund mandates",
    "Custody arrangements and valuation policy",
  ],
  "Private equity fund": [
    "Fund formation and offering documents",
    "Manager / general partner mandate and capital commitments",
  ],
  "Private credit fund": [
    "Fund formation and offering documents",
    "Manager mandate and committed credit capital",
  ],
  "Venture capital fund": [
    "Fund formation and offering documents",
    "Investor commitments and investment mandate",
  ],
  "Infrastructure fund": [
    "Fund formation and offering documents",
    "Infrastructure investment mandate and project risk framework",
  ],
  "Commodity financing institution": [
    "Commodity finance product authority",
    "Commodity collateral custody and stock monitoring framework",
  ],
  "Non-bank financial institution": [
    "Non-bank financial activity authorisation",
    "Applicable supervisory reports and funding framework",
  ],
  "Microfinance institution": [
    "Microfinance activity authority",
    "Portfolio quality and borrower eligibility framework",
  ],
  "Cooperative financial institution": [
    "Cooperative constitution and member register",
    "Member capital and lending rules",
  ],
  "Sovereign wealth fund": [
    "Sovereign founding law or government establishment instrument",
    "Government ownership and oversight mandate",
    "Investment mandate and asset allocation policy",
    "Government funding and capital appropriation evidence",
    "Public accountability and independent audit framework",
  ],
  "Family office": [
    "Family office mandate and legal structure",
    "Beneficial ownership and source of family capital",
  ],
  "Guarantee institution": [
    "Guarantee issuance authority",
    "Guarantee exposure and claims management framework",
  ],
  "Eligible institutional investor": [
    "Investor eligibility and investment authority",
    "Custody and funding commitment evidence",
  ],
  "Other legally eligible financing organisation": [
    "Legal eligibility opinion and financing activity basis",
  ],
  "Insurance company": [
    "Insurance activity authorisation and classes",
    "Solvency reporting and reinsurance arrangements",
    "Policy issuance and claims control framework",
  ],
  "Escrow provider": [
    "Escrow service authority or legal basis",
    "Client funds safeguarding and segregation",
    "Escrow agreement and release control framework",
  ],
};
const individual = [
  R(
    "Personal identity",
    "Identity and appointment",
    "Fictional identity verification evidence; no genuine identity documents.",
  ),
  R(
    "Appointment evidence",
    "Identity and appointment",
    "Employment / appointment letter, executed engagement agreement or institutional appointment.",
    "Governance and financial capacity",
  ),
  R(
    "Professional CV",
    "Competence and qualifications",
    "CV with experience relevant to the proposed role.",
    "Governance and financial capacity",
  ),
  R(
    "Professional qualification",
    "Competence and qualifications",
    "Relevant training, academic or professional qualification evidence.",
    "Governance and financial capacity",
  ),
  R(
    "Role authority",
    "Authority and integrity",
    "Role-specific scope of authority, delegated limits or written confirmation that no decision authority is granted.",
    "Governance and financial capacity",
  ),
  R(
    "Individual declarations",
    "Authority and integrity",
    "Conflict, confidentiality, integrity and fit-and-proper declaration as applicable.",
    "Financial crime compliance",
  ),
  R(
    "Professional references",
    "Competence and qualifications",
    "References supporting relevant employment, experience or engagements.",
    "Governance and financial capacity",
  ),
];
const roleSpecific: Record<string, string[]> = {
  "Institutional administrator": [
    "Institutional administrator appointment and access control authorisation",
  ],
  "Executive representative": ["Executive appointment and signing authority"],
  "Relationship manager": ["Client relationship and transaction origination competence"],
  "Credit analyst": ["Credit analysis and financial modelling competence"],
  "Risk officer": ["Risk management qualification or experience evidence"],
  "Legal officer": ["Legal qualification and practising authority or applicable exemption"],
  "Institutional compliance officer": ["Compliance and financial crime training / appointment"],
  "Committee member": ["Committee appointment and individual voting authority"],
  "Committee chairperson": ["Committee chair appointment and quorum / escalation authority"],
  "Facility manager": ["Facility administration and security monitoring competence"],
  "Treasury officer": ["Treasury appointment and funding / liquidity authority"],
  "Disbursement officer": ["Payment processing mandate and maker-checker authority"],
  "Portfolio manager": ["Portfolio monitoring and investment management competence"],
  "Settlement and reconciliation officer": ["Settlement and reconciliation competence"],
  "Internal auditor": ["Audit qualification and independence appointment"],
  "Read-only observer": ["Read-only access approval and confidentiality undertaking"],
  "Head of Finance Operations": ["Finance operations appointment and supervision mandate"],
  "Transaction origination officer": [
    "Origination appointment and transaction screening competence",
  ],
  "Supply chain finance coordinator": ["Supply chain finance and sector coordination competence"],
  "Institutional relationship officer": ["Institutional relationship and engagement mandate"],
  "Transaction intelligence analyst": ["Transaction data analysis competence"],
  "Execution monitoring officer": ["Execution monitoring and escalation mandate"],
  "Settlement coordinator": ["Settlement coordination and reconciliation competence"],
  "Compliance intake officer": ["Intake appointment and screening training"],
  "Regulatory verification officer": ["Regulatory review competence and appointment"],
  "Institutional due diligence officer": [
    "Institutional due diligence and financial assessment competence",
  ],
  "Financial crime compliance officer": ["Financial crime compliance competence and appointment"],
  "Risk and assurance officer": ["Risk and assurance competence and appointment"],
  "Document verification officer": ["Document authentication and verification training"],
  "Senior compliance approver": ["Senior approval mandate and independence declaration"],
  "Compliance monitoring officer": ["Compliance monitoring and corrective action competence"],
  "Compliance auditor": ["Audit independence and audit competence"],
  "Oversight observer": ["Oversight body appointment and scoped information access authority"],
  "Platform administrator": ["Privileged access authorisation and information security training"],
};
const professionalSpecific: Record<string, string[]> = {
  "Financial adviser": [
    "Advisory activity authorisation or exemption",
    "Financial advisory experience",
  ],
  "Commodity finance adviser": [
    "Commodity financing advisory experience",
    "Advisory authority or exemption",
  ],
  "Credit and risk consultant": [
    "Credit risk assessment competence",
    "Risk consulting engagement references",
  ],
  "Chartered accountant": [
    "Accountancy professional membership and practising authority or exemption",
    "Accounting engagement references",
  ],
  "Financial auditor": [
    "Audit professional membership and practising authority or exemption",
    "Audit independence and experience",
  ],
  "Legal practitioner": [
    "Legal professional admission and current practising authority or exemption",
    "Legal engagement references",
  ],
  "Collateral valuation professional": [
    "Valuation qualification and registration or exemption",
    "Valuation methodology and reference assignments",
  ],
  "Transaction assurance specialist": [
    "Assurance qualification and independent assurance assignments",
  ],
  "Restructuring professional": [
    "Restructuring professional authority or exemption",
    "Restructuring engagement references",
  ],
  "Environmental and social risk specialist": [
    "Environmental social assessment competence",
    "Relevant sector assessment references",
  ],
};
const additions = (names: string[], group: string, review: ReviewKind) =>
  names.map((n) =>
    R(
      n,
      group,
      "Upload current fictional evidence or a reasoned non-applicability memo for independent review.",
      review,
    ),
  );

export function requirements(
  classification: string,
  kind: SubjectKind = "Institution",
): Requirement[] {
  if (kind === "Institution")
    return [
      ...core,
      ...additions(
        specific[classification] || ["Documented legal eligibility and financing authority"],
        "Classification-specific evidence",
        "Regulatory verification",
      ),
    ];
  if (kind === "Professional")
    return [
      ...individual,
      R(
        "Professional registration",
        "Competence and qualifications",
        "Professional body membership, licence, registration or reasoned non-applicability.",
        "Regulatory verification",
      ),
      R(
        "Professional indemnity",
        "Authority and integrity",
        "Professional indemnity cover or reasoned non-applicability.",
        "Risk and assurance",
      ),
      ...additions(
        professionalSpecific[classification] || ["Specialist experience and qualifications"],
        "Specialist evidence",
        "Governance and financial capacity",
      ),
    ];
  return [
    ...individual,
    ...additions(
      roleSpecific[classification] || ["Role appointment and access scope"],
      "Role-specific evidence",
      "Governance and financial capacity",
    ),
  ];
}

/** The classifications each subject kind has a catalogue for. */
export const CATALOG_CLASSES: Record<"Institution" | "Professional", string[]> = {
  Institution: Object.keys(specific),
  Professional: Object.keys(professionalSpecific),
};
