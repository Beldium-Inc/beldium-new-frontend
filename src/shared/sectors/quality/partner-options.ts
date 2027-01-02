import { useRoleAssignments } from "@/lib/api/quality-admin-queries";
import { useOrganisationDirectory } from "@/lib/api/queries";
import type { OrganisationType } from "@/lib/api/types";
import { useBeldium } from "./store";

/**
 * Organisations that hold one of the Q&C roles. Q&C reads the role assignments,
 * which name exactly who is approved. Anyone else gets the register by type,
 * and the server refuses a company that is not approved.
 */
export function usePartnerOptions(
  role: "INS" | "SMP" | "LAB" | "LOG",
  type: OrganisationType | null,
) {
  const { canDo } = useBeldium();
  const assigned = useRoleAssignments(
    { role_code: role, status: "active" },
    canDo("users_and_roles", "read"),
  );
  const register = useOrganisationDirectory(
    type ? { organisation_type: type, page_size: 100 } : {},
    { enabled: type !== null },
  );
  const names = new Map<string, string>();
  for (const row of assigned.data?.results ?? []) {
    if (row.organisation_id) names.set(row.organisation_id, row.organisation_name);
  }
  for (const org of type ? (register.data?.results ?? []) : []) names.set(org.id, org.name);
  return [...names]
    .map(([value, label]) => ({ value, label }))
    .sort((a, b) => a.label.localeCompare(b.label));
}
