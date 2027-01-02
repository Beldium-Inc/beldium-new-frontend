import type { QualityRoleCode } from "@/lib/api/quality";

/** The names of the 12 Q&C roles, for screens where the API sends only the code. */
export const QUALITY_ROLE_NAMES: Record<QualityRoleCode, string> = {
  QC: "Q&C Partner",
  CEO: "CEO",
  TL: "Technical Lead",
  SUP: "Supplier/Miner",
  SMP: "Field Sampler",
  INS: "Third-Party Inspector",
  LAB: "Testing Laboratory",
  LOG: "Logistics Provider",
  EXP: "Export Agent",
  BYR: "International Buyer",
  ADM: "Beldium Admin",
  LGL: "Legal Counsel",
};

/** The role's name, or the code itself when it is not one of the 12. */
export function qualityRoleName(code: string): string {
  return code in QUALITY_ROLE_NAMES ? QUALITY_ROLE_NAMES[code as QualityRoleCode] : code;
}
