import * as React from "react";

import { ROLES, seedCases, type Case, type ReviewerRole } from "./domain";

// Practice records for the Finance Compliance desk on compliance.beldium.com
// until the finance API holds cases (back end list items C1 to C12). Kept in
// this browser's localStorage on this site only. No files are stored.

export const DESK_KEY = "beldium-finance-compliance-practice-v1";
const CHANGE = "beldium-finance-compliance-practice-change";

export type DeskDb = {
  version: 1;
  role: ReviewerRole;
  cases: Case[];
  weights: number[];
  methodology: number;
  audit: {
    at: string;
    actor: string;
    role: string;
    action: string;
    detail: string;
    caseId?: string;
  }[];
  events: { at: string; caseId: string; type: string; note: string }[];
};

function fresh(): DeskDb {
  return {
    version: 1,
    role: ROLES[0],
    cases: seedCases(),
    weights: [20, 20, 15, 15, 10, 10, 10],
    methodology: 1,
    audit: [],
    events: [],
  };
}

let cache: DeskDb | null = null;

function read(): DeskDb {
  if (cache) return cache;
  try {
    const raw = localStorage.getItem(DESK_KEY);
    const parsed = raw ? (JSON.parse(raw) as DeskDb) : null;
    cache = parsed?.version === 1 ? parsed : fresh();
  } catch {
    cache = fresh();
  }
  return cache;
}

function write(db: DeskDb) {
  cache = db;
  try {
    localStorage.setItem(DESK_KEY, JSON.stringify(db));
  } catch {
    // keep the in-memory copy
  }
  window.dispatchEvent(new Event(CHANGE));
}

function subscribe(fn: () => void) {
  const onStorage = (e: StorageEvent) => {
    if (e.key === DESK_KEY) {
      cache = null;
      fn();
    }
  };
  window.addEventListener(CHANGE, fn);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(CHANGE, fn);
    window.removeEventListener("storage", onStorage);
  };
}

const serverSnapshot = fresh();

export function useDesk(): DeskDb {
  return React.useSyncExternalStore(subscribe, read, () => serverSnapshot);
}

/**
 * Change the desk records. Return a string to refuse with that reason. The
 * audit line is written with the change, the way the back end should.
 */
export function changeDesk(
  fn: (db: DeskDb) => string | void,
  audit?: { action: string; detail?: string; caseId?: string; event?: string },
): string {
  const db = structuredClone(read());
  const err = fn(db);
  if (err) return err;
  if (audit) {
    const at = new Date().toISOString();
    const line = {
      at,
      actor: `Sample ${db.role}`,
      role: db.role,
      action: audit.action,
      detail: audit.detail ?? "",
      ...(audit.caseId ? { caseId: audit.caseId } : {}),
    };
    db.audit.unshift(line);
    if (audit.caseId) db.cases.find((c) => c.id === audit.caseId)?.audit.unshift(line);
    if (audit.event && audit.caseId)
      db.events.unshift({ at, caseId: audit.caseId, type: audit.action, note: audit.event });
  }
  write(db);
  return "";
}

export function resetDesk() {
  write(fresh());
}
