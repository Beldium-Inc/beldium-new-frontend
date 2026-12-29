import * as React from "react";

import { useAppState } from "@/shared/sectors/processing/store";
import {
  now,
  type OperatorAccount,
  type OperatorApplication,
  type PracticeDb,
} from "@/shared/sectors/processing/practice/data";
import { mutate, SELF_ID, usePracticeDb } from "@/shared/sectors/processing/practice/store";

export type PracticeOperator = {
  db: PracticeDb;
  account: OperatorAccount;
  app: OperatorApplication | undefined;
  /** The signed-in person's name, for the practice audit trail. */
  actor: string;
};

/**
 * The signed-in processing company's practice record. The account itself is
 * real (the session); the practice record is made on first use from the
 * session's name and organisation, so nobody signs in twice.
 */
export function usePracticeOperator(): PracticeOperator | null {
  const db = usePracticeDb();
  const { user } = useAppState();
  const account = db?.operators.find((o) => o.id === SELF_ID) ?? null;

  React.useEffect(() => {
    if (!db || account || !user) return;
    const [first = "", ...rest] = user.name.split(/\s+/);
    mutate((d) => {
      if (d.operators.some((o) => o.id === SELF_ID)) return;
      d.operators.push({
        id: SELF_ID,
        first,
        last: rest.join(" "),
        email: "",
        phone: "",
        // The session only knows a generic label; the company name comes from
        // the operator application.
        company: "",
        categories: [],
        createdAt: now(),
      });
    });
  }, [db, account, user]);

  if (!db || !account) return null;
  const actor = `${account.first} ${account.last}`.trim() || user?.name || "Processing operator";
  return { db, account, app: db.applications[SELF_ID], actor };
}
