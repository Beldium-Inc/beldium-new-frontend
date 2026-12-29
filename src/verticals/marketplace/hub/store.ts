import * as React from "react";

import { seedHub, type HubDb, type Mode, type Result } from "./domain";

// Practice records for the Marketplace Hub. The marketplace procurement API
// does not exist yet, so the hub keeps its records in this browser's
// localStorage, on marketplace.beldium.com only. Every rule lives in
// domain.ts; this file only holds the records and tells React when they
// change. Every page shows the PracticeBanner. No password, code, document or
// payment detail is stored, and nothing is sent.

export const HUB_KEY = "beldium-marketplace-hub-practice-v1";
const EVENT = `${HUB_KEY}-change`;

let cache: HubDb | null = null;

function read(): HubDb {
  if (cache) return cache;
  if (typeof window === "undefined") return (cache = seedHub());
  try {
    const raw = window.localStorage.getItem(HUB_KEY);
    // Records saved by an older shape start again from the seed.
    const parsed = raw ? (JSON.parse(raw) as HubDb) : null;
    cache = parsed && parsed.onboarding && Array.isArray(parsed.rfqs) ? parsed : seedHub();
  } catch {
    cache = seedHub();
  }
  return cache;
}

function write(next: HubDb) {
  cache = next;
  try {
    window.localStorage.setItem(HUB_KEY, JSON.stringify(next));
  } catch {
    // storage full or disabled: the change still holds for this tab
  }
  window.dispatchEvent(new Event(EVENT));
}

function subscribe(cb: () => void) {
  const onStorage = (e: StorageEvent) => {
    if (e.key === HUB_KEY) {
      cache = null;
      cb();
    }
  };
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", onStorage);
  };
}

export function useHub(): HubDb {
  return React.useSyncExternalStore(subscribe, read, read);
}

export function readHub(): HubDb {
  return read();
}

/**
 * Runs one domain action on a copy of the records and keeps the copy, so a
 * refused action that still logged something (a failed optimisation) is kept
 * too. Returns what the action returned.
 */
export function act<T>(fn: (db: HubDb) => T): T {
  const next = structuredClone(read());
  const out = fn(next);
  write(next);
  return out;
}

/** Runs an action that returns a Result. */
export function run(fn: (db: HubDb) => Result): Result {
  return act(fn);
}

/** Who the practice actions are recorded as: the buyer, or a demonstration view. */
export function setMode(mode: Mode) {
  if (read().mode === mode) return;
  act((db) => {
    db.mode = mode;
  });
}

/** Starts the practice records again from the seed. */
export function resetHub() {
  write(seedHub());
}
