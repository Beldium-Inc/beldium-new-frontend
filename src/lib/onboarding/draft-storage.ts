// Where the onboarding draft is kept on this device, kept apart from the
// onboarding store so signing out can clear it without loading the store.
//
// The draft holds the applicant's name, phone, company details and answers.
// It is only a copy: what was submitted lives on the API. Leaving it behind
// after sign out would hand it to the next person who uses the browser.

export const ONBOARDING_STORAGE_KEY = "beldium.onboarding.v1";

export function clearOnboardingDraft(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(ONBOARDING_STORAGE_KEY);
  } catch {
    // Storage blocked: there is nothing on disk to clear.
  }
}
