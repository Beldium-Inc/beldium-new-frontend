// Carries an email address from one page to the next without putting it in
// the page address. An address in the URL ends up in browser history, server
// and proxy logs and the Referer header; sessionStorage stays in this tab and
// is gone when the tab closes.
//
// Read once: the receiving page takes the address and the entry is removed.

const KEY = "beldium.email-handoff.v1";

export function handOffEmail(email: string): void {
  const value = email.trim();
  if (!value || typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(KEY, value);
  } catch {
    // Storage blocked: the next page asks for the address instead.
  }
}

export function takeHandedOffEmail(): string | null {
  if (typeof window === "undefined") return null;
  try {
    const value = window.sessionStorage.getItem(KEY);
    window.sessionStorage.removeItem(KEY);
    return value?.trim() || null;
  } catch {
    return null;
  }
}
