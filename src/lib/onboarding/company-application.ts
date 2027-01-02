import type { ParticipantApplication } from "../api/onboarding";
import type { ReadinessCatalogue } from "./operator-steps";

/**
 * Which application form a company sees.
 *
 * - A company that has an application stays on the form it was started with:
 *   flow_version 2 is the eight steps, anything else is today's form.
 * - A company that has none starts on the eight steps only when the API says
 *   its lists are final. While they are provisional, missing or unreachable it
 *   starts on today's form, which hands over if registering opens the steps.
 */
export function chooseApplicationForm({
  applications,
  existing,
  catalogue,
}: {
  applications: "loading" | "failed" | "ready";
  existing: Pick<ParticipantApplication, "flow_version"> | null;
  catalogue: Pick<ReadinessCatalogue, "provisional"> | "loading" | null;
}): "loading" | "today" | "steps" {
  if (applications === "loading") return "loading";
  if (applications === "failed") return "today";
  if (existing) return existing.flow_version === 2 ? "steps" : "today";
  if (catalogue === "loading") return "loading";
  return catalogue?.provisional === false ? "steps" : "today";
}
