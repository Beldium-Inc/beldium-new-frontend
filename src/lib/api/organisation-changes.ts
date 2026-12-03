import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { apiFetch } from "./client";
import type { UUID } from "./types";

// A verified organisation does not edit its record directly. Its administrators
// file a change request; Beldium approves it, and the verified record only
// changes then. Mirrors `beldium-backend/organisations` (change-requests).

export const CHANGEABLE_FIELDS = [
  "name",
  "registration_number",
  "tax_identifier",
  "email",
  "phone_number",
  "website",
  "address",
  "country",
  "state",
] as const;

export type ChangeableField = (typeof CHANGEABLE_FIELDS)[number];

export const CHANGEABLE_FIELD_LABELS: Record<ChangeableField, string> = {
  name: "Registered legal name",
  registration_number: "Registration number",
  tax_identifier: "Tax identification",
  email: "Organisation email",
  phone_number: "Phone",
  website: "Website",
  address: "Address",
  country: "Country",
  state: "State",
};

export interface OrganisationChangeRequest {
  id: UUID;
  organisation: UUID;
  requested_by_name: string;
  changes: Partial<Record<ChangeableField, string>>;
  previous_values: Partial<Record<ChangeableField, string>>;
  reason: string;
  status: "pending" | "approved" | "rejected";
  decided_at: string | null;
  decision_note: string;
  created_at: string;
}

const key = (id: UUID | null) => ["organisation-changes", id ?? "none"] as const;

export function useOrganisationChangeRequests(id: UUID | null, enabled = true) {
  return useQuery({
    queryKey: key(id),
    queryFn: () => apiFetch<OrganisationChangeRequest[]>(`/organisations/${id}/change-requests/`),
    enabled: Boolean(id) && enabled,
  });
}

export function useRequestOrganisationChange(id: UUID) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: { changes: Partial<Record<ChangeableField, string>>; reason: string }) =>
      apiFetch<OrganisationChangeRequest>(`/organisations/${id}/change-requests/`, {
        method: "POST",
        body: input,
      }),
    onSuccess: () => void queryClient.invalidateQueries({ queryKey: key(id) }),
  });
}
