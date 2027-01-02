import type { ParticipantApplication } from "../api/onboarding";

export type OperatorStatusTone = "waiting" | "attention" | "good" | "bad";

type Copy = { label: string; title: string; body: string; tone: OperatorStatusTone };

const WITH_THE_TEAM =
  "You don't need to do anything now. Beldium will contact you if it needs more.";

/** What each status of an eight step application means to the company. */
export const OPERATOR_STATUS: Record<ParticipantApplication["status"], Copy> = {
  draft: {
    label: "Draft",
    title: "Not submitted yet",
    body: "Finish the steps that are left, then submit it.",
    tone: "attention",
  },
  submitted: {
    label: "Submitted",
    title: "Waiting for a reviewer",
    body: WITH_THE_TEAM,
    tone: "waiting",
  },
  under_review: {
    label: "Under review",
    title: "Beldium is reviewing your application",
    body: WITH_THE_TEAM,
    tone: "waiting",
  },
  information_requested: {
    label: "Information requested",
    title: "Beldium needs more from you",
    body: "Open your workspace to read what the reviewer asked for and answer it.",
    tone: "attention",
  },
  resubmitted: {
    label: "Resubmitted",
    title: "Your new information has been received",
    body: WITH_THE_TEAM,
    tone: "waiting",
  },
  verification_completed: {
    label: "Checks finished",
    title: "The checks are finished and a decision is next",
    body: WITH_THE_TEAM,
    tone: "waiting",
  },
  decision_recorded: {
    label: "Decision recorded",
    title: "Beldium has made a decision",
    body: "Open your workspace to read it.",
    tone: "attention",
  },
  verified: {
    label: "Verified",
    title: "Your company is verified",
    body: "Open your workspace to start.",
    tone: "good",
  },
  conditionally_eligible: {
    label: "Conditionally eligible",
    title: "Your company is accepted with conditions",
    body: "Open your workspace to read the conditions and what is still needed.",
    tone: "attention",
  },
  rejected: {
    label: "Not approved",
    title: "Your application was not approved",
    body: "Open your workspace to read the reason.",
    tone: "bad",
  },
  restricted: {
    label: "Restricted",
    title: "Your company's access is restricted",
    body: "Open your workspace to read what the restriction covers.",
    tone: "bad",
  },
};
