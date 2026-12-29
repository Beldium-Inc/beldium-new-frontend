import { createContext, useContext, useState, type ReactNode } from "react";
import {
  INITIAL_AUDIT_LOG,
  INITIAL_COLLATERAL,
  INITIAL_CONDITIONS,
  INITIAL_FINANCIERS,
  INITIAL_OPPORTUNITIES,
  type AuditEntry,
  type CollateralRecord,
  type ComplianceCondition,
  type FinancierRecord,
  type FinancingOpportunity,
} from "./data";

export interface FinancingOffer {
  id: string;
  opportunityId: string;
  institutionId: string;
  amountUsd: number;
  tenorMonths: number;
  pricing: string;
  status: "Draft" | "Committee Approved" | "Issued";
}

interface BeldiumContextValue {
  activeInstitutionId: string;
  setActiveInstitutionId: (id: string) => void;
  financiers: FinancierRecord[];
  opportunities: FinancingOpportunity[];
  collateral: CollateralRecord[];
  conditions: ComplianceCondition[];
  offers: FinancingOffer[];
  auditLog: AuditEntry[];
  resubmitConditionDoc: (conditionId: string, docName: string) => void;
  resolveCondition: (conditionId: string, actor: string) => void;
  grantFullVerification: (institutionId: string, actor: string) => { ok: boolean; error?: string };
  allocateCollateral: (collateralId: string, facilityId: string) => { ok: boolean; error?: string };
  createOffer: (offer: Omit<FinancingOffer, "id" | "status">) => { ok: boolean; error?: string };
  approveOfferCommittee: (offerId: string) => void;
}

const BeldiumContext = createContext<BeldiumContextValue | null>(null);

export function BeldiumProvider({ children }: { children: ReactNode }) {
  const [activeInstitutionId, setActiveInstitutionId] = useState("FIN-001");
  const [financiers, setFinanciers] = useState<FinancierRecord[]>(INITIAL_FINANCIERS);
  const [opportunities] = useState<FinancingOpportunity[]>(INITIAL_OPPORTUNITIES);
  const [collateral, setCollateral] = useState<CollateralRecord[]>(INITIAL_COLLATERAL);
  const [conditions, setConditions] = useState<ComplianceCondition[]>(INITIAL_CONDITIONS);
  const [offers, setOffers] = useState<FinancingOffer[]>([
    {
      id: "OFF-2026-01",
      opportunityId: "OPP-2026-041",
      institutionId: "FIN-001",
      amountUsd: 18500000,
      tenorMonths: 6,
      pricing: "SOFR + 3.25% p.a.",
      status: "Committee Approved",
    },
  ]);
  const [auditLog, setAuditLog] = useState<AuditEntry[]>(INITIAL_AUDIT_LOG);

  const appendAudit = (
    actor: string,
    platform: AuditEntry["platform"],
    action: string,
    detail: string,
  ) => {
    setAuditLog((prev) => [
      {
        id: `AUD-${903 + prev.length}`,
        timestamp: new Date().toISOString().slice(0, 16).replace("T", " ") + " UTC",
        actor,
        platform,
        action,
        detail,
      },
      ...prev,
    ]);
  };

  const resubmitConditionDoc = (conditionId: string, docName: string) => {
    setConditions((prev) =>
      prev.map((c) =>
        c.id === conditionId
          ? { ...c, status: "Resubmitted", resubmittedDoc: docName, updatedAt: "2026-12-06" }
          : c,
      ),
    );
    appendAudit(
      "Authorised Representative",
      "Finance Hub",
      "Condition Evidence Resubmitted",
      `Uploaded ${docName} for condition ${conditionId}.`,
    );
  };

  const resolveCondition = (conditionId: string, actor: string) => {
    setConditions((prev) =>
      prev.map((c) =>
        c.id === conditionId ? { ...c, status: "Resolved", updatedAt: "2026-12-06" } : c,
      ),
    );
    appendAudit(
      actor,
      "Finance Compliance Hub",
      "Approval Condition Resolved",
      `Condition ${conditionId} verified and marked resolved.`,
    );
  };

  const grantFullVerification = (institutionId: string, actor: string) => {
    const unresolved = conditions.filter(
      (c) => c.institutionId === institutionId && c.status !== "Resolved",
    );
    if (unresolved.length > 0) {
      return {
        ok: false,
        error: `Cannot grant full verification: ${unresolved.length} open condition(s) remain unresolved.`,
      };
    }
    setFinanciers((prev) =>
      prev.map((f) => (f.id === institutionId ? { ...f, status: "Verified" } : f)),
    );
    appendAudit(
      actor,
      "Finance Compliance Hub",
      "Full Institutional Verification Granted",
      `Institution ${institutionId} verified and authorised for active financing commitments.`,
    );
    return { ok: true };
  };

  const allocateCollateral = (collateralId: string, facilityId: string) => {
    const item = collateral.find((c) => c.id === collateralId);
    if (!item) return { ok: false, error: "Collateral record not found." };
    if (item.allocatedFacilityId) {
      return {
        ok: false,
        error: `Duplicate allocation blocked: ${item.warehouseReceipt} is already pledged to ${item.allocatedFacilityId}.`,
      };
    }
    setCollateral((prev) =>
      prev.map((c) =>
        c.id === collateralId
          ? { ...c, allocatedFacilityId: facilityId, releaseRestricted: true }
          : c,
      ),
    );
    appendAudit(
      "Collateral Officer",
      "Finance Hub",
      "Collateral Allocated & Locked",
      `${item.warehouseReceipt} pledged to ${facilityId} with release restriction enabled.`,
    );
    return { ok: true };
  };

  const createOffer = (offer: Omit<FinancingOffer, "id" | "status">) => {
    const inst = financiers.find((f) => f.id === offer.institutionId);
    if (!inst || inst.status !== "Verified") {
      return {
        ok: false,
        error:
          "Unverified or conditionally approved institutions cannot issue binding financing commitments. Complete Finance Compliance verification first.",
      };
    }
    const newOffer: FinancingOffer = {
      ...offer,
      id: `OFF-2026-0${offers.length + 1}`,
      status: "Draft",
    };
    setOffers((prev) => [newOffer, ...prev]);
    appendAudit(
      inst.legalName,
      "Finance Hub",
      "Financing Offer Drafted",
      `Drafted ${newOffer.id} for ${offer.opportunityId} ($${offer.amountUsd.toLocaleString()}).`,
    );
    return { ok: true };
  };

  const approveOfferCommittee = (offerId: string) => {
    setOffers((prev) => prev.map((o) => (o.id === offerId ? { ...o, status: "Issued" } : o)));
    appendAudit(
      "Credit & Investment Committee",
      "Finance Hub",
      "Binding Offer Issued",
      `Committee approved and issued offer ${offerId}.`,
    );
  };

  return (
    <BeldiumContext.Provider
      value={{
        activeInstitutionId,
        setActiveInstitutionId,
        financiers,
        opportunities,
        collateral,
        conditions,
        offers,
        auditLog,
        resubmitConditionDoc,
        resolveCondition,
        grantFullVerification,
        allocateCollateral,
        createOffer,
        approveOfferCommittee,
      }}
    >
      {children}
    </BeldiumContext.Provider>
  );
}

export function useBeldium() {
  const ctx = useContext(BeldiumContext);
  if (!ctx) throw new Error("useBeldium must be used within BeldiumProvider");
  return ctx;
}
