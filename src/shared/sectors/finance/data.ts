export const INSTITUTION_CLASSIFICATIONS = [
  "Commercial bank",
  "Merchant bank",
  "Development bank",
  "Export and import bank",
  "Multilateral development finance institution",
  "Bilateral development finance institution",
  "Private credit and debt fund",
  "Trade finance institution",
  "Asset finance and leasing company",
  "Infrastructure investment fund",
  "Private equity institution",
  "Sovereign wealth and investment fund",
  "Mining royalty and streaming company",
  "Commodity trading institution (structured finance)",
  "Offtake financing institution",
  "Supply chain financing company",
  "Invoice financing and factoring company",
  "Regulated financial technology company",
  "Eligible family office / institutional vehicle",
  "Guarantee and credit enhancement institution",
  "Licensed financial intermediary",
  "Other legally authorised financing institution",
] as const;

export const FINANCING_PRODUCT_CATEGORIES = [
  {
    category: "Trade & Transaction Finance",
    instrumentType: "Debt / Trade",
    products: [
      "Purchase order financing",
      "Offtake backed financing",
      "Pre shipment financing",
      "Post shipment financing",
      "Export finance",
      "Letters of credit",
      "Receivables financing",
      "Revolving trade facilities",
    ],
  },
  {
    category: "Asset & Collateral Finance",
    instrumentType: "Secured / Asset",
    products: [
      "Mineral inventory financing",
      "Warehouse receipt backed financing",
      "Equipment finance",
      "Fleet finance",
      "Asset backed lending",
      "Borrowing base facilities",
      "Structured commodity finance",
    ],
  },
  {
    category: "Development & Infrastructure Finance",
    instrumentType: "Project / Term",
    products: [
      "Mine development finance",
      "Processing plant finance",
      "Warehousing infrastructure finance",
      "Transport infrastructure finance",
      "Project finance",
      "Working capital facilities",
      "Blended & concessional finance",
    ],
  },
  {
    category: "Alternative Institutional Capital",
    instrumentType: "Non-Loan / Equity / Royalty",
    products: [
      "Private debt",
      "Private equity",
      "Royalty finance",
      "Mineral streaming agreements",
      "Convertible financing",
      "Syndicated facilities",
      "Guarantees and credit enhancement",
    ],
  },
] as const;

export interface FinancingOpportunity {
  id: string;
  title: string;
  sector: "Mining" | "Processing" | "Export" | "Warehousing" | "Logistics";
  mineral: string;
  country: string;
  amountUsd: number;
  product: string;
  stage: string;
  collateralRef: string;
  collateralVerified: boolean;
  offtakeStatus: "Executed Offtake" | "Term Sheet" | "Spot Verified";
  readinessScore: number;
  esgTier: "Tier A Verified" | "Tier B Standard";
}

export interface CollateralRecord {
  id: string;
  warehouseReceipt: string;
  mineral: string;
  tonnage: number;
  location: string;
  valuationUsd: number;
  allocatedFacilityId: string | null;
  releaseRestricted: boolean;
  insured: boolean;
  assayVerified: boolean;
}

export interface ComplianceCondition {
  id: string;
  institutionId: string;
  title: string;
  requirement: string;
  status: "Open" | "Resubmitted" | "Resolved";
  resubmittedDoc?: string;
  updatedAt: string;
}

export interface FinancierRecord {
  id: string;
  legalName: string;
  classification: string;
  jurisdiction: string;
  licenceNumber: string;
  status: "Pending Review" | "Conditionally Approved" | "Verified" | "Restricted";
  permittedProducts: string[];
  committedCapitalUsd: number;
  deployedCapitalUsd: number;
  expiringDocs: number;
}

export interface AuditEntry {
  id: string;
  timestamp: string;
  actor: string;
  platform: "Finance Hub" | "Finance Compliance Hub";
  action: string;
  detail: string;
}

export const INITIAL_OPPORTUNITIES: FinancingOpportunity[] = [
  {
    id: "OPP-2026-041",
    title: "Copper Cathode Pre-Shipment Facility",
    sector: "Export",
    mineral: "Copper Cathode (Grade A)",
    country: "Zambia",
    amountUsd: 18500000,
    product: "Pre shipment financing",
    stage: "Assay & Customs Cleared",
    collateralRef: "WHR-ZMB-9041",
    collateralVerified: true,
    offtakeStatus: "Executed Offtake",
    readinessScore: 94,
    esgTier: "Tier A Verified",
  },
  {
    id: "OPP-2026-042",
    title: "Lithium Spodumene Processing Plant Expansion",
    sector: "Processing",
    mineral: "Lithium Spodumene (SC6)",
    country: "Namibia",
    amountUsd: 32000000,
    product: "Processing plant finance",
    stage: "Feasibility & EPC Signed",
    collateralRef: "WHR-NAM-2104",
    collateralVerified: true,
    offtakeStatus: "Executed Offtake",
    readinessScore: 89,
    esgTier: "Tier A Verified",
  },
  {
    id: "OPP-2026-043",
    title: "Bonded Cobalt Hydroxide Warehouse Receipt Line",
    sector: "Warehousing",
    mineral: "Cobalt Hydroxide",
    country: "DRC",
    amountUsd: 12000000,
    product: "Warehouse receipt backed financing",
    stage: "Bonded Custody Verified",
    collateralRef: "WHR-DRC-7782",
    collateralVerified: true,
    offtakeStatus: "Term Sheet",
    readinessScore: 86,
    esgTier: "Tier B Standard",
  },
  {
    id: "OPP-2026-044",
    title: "Gold Doré Royalty & Streaming Tranche",
    sector: "Mining",
    mineral: "Gold Doré",
    country: "Ghana",
    amountUsd: 24000000,
    product: "Mineral streaming agreements",
    stage: "Production Ramp-Up",
    collateralRef: "WHR-GHA-5519",
    collateralVerified: false,
    offtakeStatus: "Spot Verified",
    readinessScore: 81,
    esgTier: "Tier A Verified",
  },
];

export const INITIAL_COLLATERAL: CollateralRecord[] = [
  {
    id: "COL-01",
    warehouseReceipt: "WHR-ZMB-9041",
    mineral: "Copper Cathode (Grade A)",
    tonnage: 2150,
    location: "Ndola Bonded Terminal, Zambia",
    valuationUsd: 20425000,
    allocatedFacilityId: "FAC-2026-101",
    releaseRestricted: true,
    insured: true,
    assayVerified: true,
  },
  {
    id: "COL-02",
    warehouseReceipt: "WHR-DRC-7782",
    mineral: "Cobalt Hydroxide",
    tonnage: 640,
    location: "Lubumbashi Certified Vault, DRC",
    valuationUsd: 14800000,
    allocatedFacilityId: null,
    releaseRestricted: true,
    insured: true,
    assayVerified: true,
  },
  {
    id: "COL-03",
    warehouseReceipt: "WHR-NAM-2104",
    mineral: "Lithium Spodumene (SC6)",
    tonnage: 18500,
    location: "Walvis Bay Port Depot, Namibia",
    valuationUsd: 19200000,
    allocatedFacilityId: null,
    releaseRestricted: false,
    insured: true,
    assayVerified: true,
  },
];

export const INITIAL_FINANCIERS: FinancierRecord[] = [
  {
    id: "FIN-001",
    legalName: "Meridian Institutional Trade Bank PLC",
    classification: "Commercial bank",
    jurisdiction: "United Kingdom / Pan-African",
    licenceNumber: "FCA-884120-B",
    status: "Conditionally Approved",
    permittedProducts: [
      "Pre shipment financing",
      "Letters of credit",
      "Warehouse receipt backed financing",
    ],
    committedCapitalUsd: 145000000,
    deployedCapitalUsd: 82400000,
    expiringDocs: 1,
  },
  {
    id: "FIN-002",
    legalName: "AfriMineral Development Finance Corp",
    classification: "Multilateral development finance institution",
    jurisdiction: "South Africa / SADC",
    licenceNumber: "DFI-SADC-0094",
    status: "Verified",
    permittedProducts: [
      "Mine development finance",
      "Processing plant finance",
      "Blended & concessional finance",
    ],
    committedCapitalUsd: 320000000,
    deployedCapitalUsd: 194000000,
    expiringDocs: 0,
  },
  {
    id: "FIN-003",
    legalName: "Helios Commodity Credit Partners LP",
    classification: "Private credit and debt fund",
    jurisdiction: "Switzerland / Global",
    licenceNumber: "FINMA-AM-44291",
    status: "Pending Review",
    permittedProducts: [
      "Structured commodity finance",
      "Offtake backed financing",
      "Mineral streaming agreements",
    ],
    committedCapitalUsd: 90000000,
    deployedCapitalUsd: 0,
    expiringDocs: 2,
  },
];

export const INITIAL_CONDITIONS: ComplianceCondition[] = [
  {
    id: "COND-101",
    institutionId: "FIN-001",
    title: "Updated Cross-Border Lending Mandate Letter",
    requirement:
      "Provide board-signed confirmation of cross-border SADC commodity lending authority.",
    status: "Open",
    updatedAt: "2026-12-04",
  },
  {
    id: "COND-102",
    institutionId: "FIN-001",
    title: "AML/CFT Independent Audit Attestation",
    requirement: "Upload 2026 external AML/CFT compliance attestation certificate.",
    status: "Resolved",
    resubmittedDoc: "Meridian_AML_Audit_2026.pdf",
    updatedAt: "2026-12-02",
  },
];

export const INITIAL_AUDIT_LOG: AuditEntry[] = [
  {
    id: "AUD-901",
    timestamp: "2026-12-06 11:20 UTC",
    actor: "S. Okafor (Senior Compliance Approver)",
    platform: "Finance Compliance Hub",
    action: "Issued Conditional Approval",
    detail:
      "Meridian Institutional Trade Bank PLC conditionally approved pending SADC mandate letter.",
  },
  {
    id: "AUD-902",
    timestamp: "2026-12-06 09:45 UTC",
    actor: "Credit Committee (Meridian)",
    platform: "Finance Hub",
    action: "Collateral Encumbrance Verified",
    detail: "WHR-ZMB-9041 locked to FAC-2026-101; duplicate allocation blocked.",
  },
];
