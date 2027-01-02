import type { CommitteeOutcome, FailDispute } from "@/lib/api/quality-batches";

export const COMMITTEE_OUTCOMES: { value: CommitteeOutcome; label: string; hint: string }[] = [
  { value: "uphold", label: "Uphold the FAIL", hint: "The FAIL locks." },
  {
    value: "overrule",
    label: "Overrule the FAIL",
    hint: "This waits for second approval. Nothing changes until it is approved.",
  },
  {
    value: "resample",
    label: "Sample the same batch again",
    hint: "Only when the failure was logistical and not fraudulent.",
  },
];

interface DisputeState {
  label: string;
  text: string;
  tone: "neutral" | "warning" | "danger" | "info";
}

/** Where a dispute stands, in words. The server decides every step; this only reads it. */
export function disputeState(dispute: FailDispute, now: Date): DisputeState {
  const { raised, review, retest, committee, locked_at, window_closes_at } = dispute;
  if (locked_at) {
    return {
      label: "Locked",
      text: "This FAIL is locked. It can't be edited, deleted or disputed. The supplier can submit a new batch, sampled again in full.",
      tone: "danger",
    };
  }
  if (!raised) {
    const closes = window_closes_at ? new Date(window_closes_at) : null;
    if (closes && now > closes) {
      return {
        label: "Window closed",
        text: "The time to dispute this FAIL has passed.",
        tone: "neutral",
      };
    }
    return {
      label: "Open to dispute",
      text: closes
        ? `The supplier can dispute this FAIL in writing until ${closes.toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" })}. With no dispute, it locks then.`
        : "The supplier can dispute this FAIL in writing.",
      tone: "info",
    };
  }
  if (committee) {
    return committee.outcome
      ? { label: "Decided", text: "The Q&C Committee has decided.", tone: "info" }
      : {
          label: "With the Committee",
          text: "The retest differs from the first result, so the batch is on HOLD until the Q&C Committee decides.",
          tone: "warning",
        };
  }
  if (retest) {
    return {
      label: "Retest",
      text: "The kept sample is tested once more, at a second laboratory. If that confirms the FAIL, it locks.",
      tone: "warning",
    };
  }
  if (review) {
    return review.has_grounds
      ? {
          label: "Retest needed",
          text: "Q&C found grounds and orders one retest at a second laboratory.",
          tone: "warning",
        }
      : { label: "No grounds", text: "Q&C reviewed the dispute. The FAIL stands.", tone: "danger" };
  }
  return { label: "Disputed", text: "Q&C reviews the dispute next.", tone: "warning" };
}
