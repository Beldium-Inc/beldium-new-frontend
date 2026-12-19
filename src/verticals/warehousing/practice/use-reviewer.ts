import { type PracticeDb, type Reviewer } from "./data";
import { activeReviewer, usePracticeDb } from "./store";

export type ReviewerContext = { db: PracticeDb; reviewer: Reviewer | null };

/**
 * The practice reviewer profile the signed-in compliance partner acts as. The
 * Beldium account and its sign in are real; the reviewer role and verification
 * scope an invitation sets are practice data until the API issues them.
 */
export function useReviewer(): ReviewerContext | null {
  const db = usePracticeDb();
  if (!db) return null;
  return { db, reviewer: activeReviewer(db) };
}
