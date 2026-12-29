import * as React from "react";

import { seed, type HubState, type Person, type Tx } from "./domain";

// Practice records for the Finance Hub (finance.beldium.com) until the finance
// API holds them (back end list items F1 to F20). They live in this browser's
// localStorage, on this site only, so an application made here is not seen by
// a reviewer on the compliance site. No passwords or files are stored.

export const HUB_KEY = "beldium-finance-hub-practice-v1";
const CHANGE = "beldium-finance-hub-practice-change";

export type AppDoc = {
  id: string;
  requirementId: string;
  name: string;
  issuer: string;
  reference: string;
  issue: string;
  expiry: string;
  basis: string;
  notes: string;
  fileName: string;
  version: number;
  status: string;
  history: Omit<AppDoc, "history">[];
};

export type AppDraft = {
  id: string;
  status: "Draft" | "Submitted";
  step: number;
  completed: string[];
  data: Record<string, string>;
  docs: AppDoc[];
  licences: { authority: string; reference: string }[];
  governance: { name: string; type: string; reference: string }[];
  personnel: { name: string; email: string; position: string; role: string; limit: string }[];
  submitted?: string;
};

export type HubDb = HubState & { application: AppDraft };

function blankApplication(): AppDraft {
  return {
    id: `APP-${Math.random().toString(36).slice(2, 10).toUpperCase()}`,
    status: "Draft",
    step: 0,
    completed: [],
    data: {},
    docs: [],
    licences: [],
    governance: [],
    personnel: [],
  };
}

function fresh(): HubDb {
  return { ...seed(), application: blankApplication() };
}

let cache: HubDb | null = null;

function read(): HubDb {
  if (cache) return cache;
  try {
    const raw = localStorage.getItem(HUB_KEY);
    const parsed = raw ? (JSON.parse(raw) as HubDb) : null;
    cache = parsed && parsed.version === 1 && parsed.application ? parsed : fresh();
  } catch {
    cache = fresh();
  }
  return cache;
}

function write(db: HubDb) {
  cache = db;
  try {
    localStorage.setItem(HUB_KEY, JSON.stringify(db));
  } catch {
    // storage full or disabled: keep the in-memory copy
  }
  window.dispatchEvent(new Event(CHANGE));
}

function subscribe(fn: () => void) {
  const onStorage = (e: StorageEvent) => {
    if (e.key === HUB_KEY) {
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

export function useHub(): HubDb {
  return React.useSyncExternalStore(subscribe, read, () => serverSnapshot);
}

export const stamp = () => new Date().toISOString();

/**
 * Change the practice records. The callback edits a copy; returning a string
 * refuses the change with that reason and nothing is saved.
 */
export function change(
  fn: (db: HubDb) => string | void,
  audit?: { event: string; tx?: string },
): string {
  const db = structuredClone(read());
  const err = fn(db);
  if (err) return err;
  if (audit) {
    const actor = actorOf(db);
    const item = {
      event: audit.event,
      at: stamp(),
      actor: `${actor.name} (${actor.role})`,
      ref: audit.tx ?? "Institution",
    };
    db.audit.unshift(item);
    if (audit.tx) db.tx.find((t) => t.id === audit.tx)?.audit.unshift(item);
  }
  write(db);
  return "";
}

export function resetHub() {
  write(fresh());
}

export function actorOf(db: HubState): Person {
  return db.people.find((p) => p.id === db.actorId) ?? db.people[0]!;
}

export function findTx(db: HubState, id: string): Tx | undefined {
  return db.tx.find((t) => t.id === id);
}
