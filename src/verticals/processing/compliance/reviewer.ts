import { useAppState } from "@/shared/sectors/processing/store";
import {
  DECISION_AUTHORITY,
  type PracticeDb,
  type ReviewerProfile,
} from "@/shared/sectors/processing/practice/data";
import { usePracticeDb } from "@/shared/sectors/processing/practice/store";

export type ReviewerContext = {
  db: PracticeDb;
  reviewer: ReviewerProfile;
  /** Regulators read the verification record; they never write to it. */
  readOnly: boolean;
  canDecide: boolean;
};

/**
 * The practice reviewer profile the signed-in compliance user acts as. The
 * account and its sign in are real; the reviewer role and verification scope
 * an invitation sets are practice data until the API issues them, so the
 * user picks a profile to try each level of authority.
 */
export function useReviewer(): ReviewerContext | null {
  const db = usePracticeDb();
  const { user } = useAppState();
  if (!db) return null;
  const reviewer = db.reviewers.find((r) => r.email === db.activeReviewer) ?? db.reviewers[0];
  if (!reviewer) return null;
  const readOnly = user?.role !== "operator";
  return {
    db,
    reviewer,
    readOnly,
    canDecide: !readOnly && DECISION_AUTHORITY.includes(reviewer.role),
  };
}
