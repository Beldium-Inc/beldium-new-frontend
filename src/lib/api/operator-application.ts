// The eight step application of exporters, processing companies and warehouse
// operators (/onboarding/participants/{id}/steps/...).
//
// An API without it, or with it switched off, answers 404 to the step calls and
// gives new companies flow_version 1, which is the application in onboarding.ts.

import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "./client";
import { ApiError } from "./errors";
import type { ParticipantApplication } from "./onboarding";
import type { UUID } from "./types";
import type { StepNumber, StepSector } from "../onboarding/operator-fields";
import type { ReadinessCatalogue, StepData } from "../onboarding/operator-steps";

export type OperatorStep = {
  step: number;
  data: StepData;
  last_step: number;
  /** Exporters, step 8: the wording they agree to, as the API holds it. */
  second_declaration_text?: string;
};

const base = (id: UUID) => `/onboarding/participants/${id}`;

export function usesSteps(application: ParticipantApplication): boolean {
  return application.flow_version === 2;
}

/** True when the API has no eight step application, or has it switched off. */
export function stepsUnavailable(error: unknown): boolean {
  return error instanceof ApiError && error.status === 404;
}

export function fetchReadinessCatalogue(sector: StepSector): Promise<ReadinessCatalogue> {
  return apiFetch<ReadinessCatalogue>("/onboarding/participants/readiness-categories/", {
    query: { sector },
  });
}

export function useReadinessCatalogue(sector: StepSector | null, enabled = true) {
  return useQuery({
    queryKey: ["onboarding", "readiness-categories", sector],
    queryFn: () => fetchReadinessCatalogue(sector as StepSector),
    enabled: enabled && sector !== null,
    staleTime: 60_000,
    // An API without the endpoint will not grow one between two tries.
    retry: false,
  });
}

export function fetchParticipantApplication(id: UUID): Promise<ParticipantApplication> {
  return apiFetch<ParticipantApplication>(`${base(id)}/`);
}

export function fetchOperatorStep(id: UUID, step: StepNumber): Promise<OperatorStep> {
  return apiFetch<OperatorStep>(`${base(id)}/steps/${step}/`);
}

/** Replaces the step with what is sent. The answer carries the IDs given to new rows. */
export function saveOperatorStep(
  id: UUID,
  step: StepNumber,
  data: StepData,
): Promise<OperatorStep> {
  return apiFetch<OperatorStep>(`${base(id)}/steps/${step}/`, { method: "PATCH", body: data });
}

/** A line has to be saved on step 7 before its document can be uploaded. */
export function uploadOperatorEvidence(
  id: UUID,
  input: { category: string; facilityId?: string; equipmentId?: string; file: File },
): Promise<ParticipantApplication> {
  const form = new FormData();
  form.append("title", input.category);
  if (input.facilityId) form.append("facility_id", input.facilityId);
  if (input.equipmentId) form.append("equipment_id", input.equipmentId);
  form.append("file", input.file);
  return apiFetch<ParticipantApplication>(`${base(id)}/documents/`, { method: "POST", body: form });
}

export function submitOperatorApplication(id: UUID): Promise<ParticipantApplication> {
  return apiFetch<ParticipantApplication>(`${base(id)}/submit-operator/`, { method: "POST" });
}
