// The Data & Platform pass rule, as the review screen sees it. It reads the
// field ids the Logistics Hub sends on both onboarding paths (organisation and
// independent operator), which match the back end's logistics/data_platform.py.
// The screen prefers the back end's own pass_blockers; this rule is the
// fallback for servers that do not send them yet.

/** Mandatory answers, matching the back end defaults Emmanuel is still to confirm. */
export const DATA_PLATFORM_RULES = {
  declarationRequired: true,
  sharingConsentRequired: true,
  driverTrackingNoticeRequired: true,
  contactRequired: false,
  ndpcStatusRequired: false,
  platformIntegrationRequired: false,
} as const;

const blank = (value: unknown) => typeof value !== "string" || value.trim() === "";

/**
 * Plain phrases for the reasons the back end gives in pass_blockers. Each one
 * finishes the sentence "Passed will be refused while ...".
 */
const BLOCKER_TEXT: Record<string, string> = {
  section_data: "the company has not filled in this section",
  data_protection_declaration: "the data protection declaration is not accepted",
  data_sharing_consent: "data sharing consent is not given",
  active_tracking: "the operator has not said whether vehicles are tracked",
  driver_tracking_notice: "drivers are not confirmed as told they are tracked",
  data_protection_contact_name: "no data protection contact is given",
  data_protection_contact_email: "no data protection contact is given",
  ndpc_registration_status: "the Data Protection Commission status is missing",
  platform_integration: "the platform connection method is missing",
  documents_not_verified: "not every linked document is verified",
  documents_expired: "a linked document has expired",
};

/** Turns a code we have no phrase for into words, so nothing shows raw. */
function codeToWords(code: string): string {
  const words = code
    .replace(/^logistics_/, "")
    .replace(/[_:]+/g, " ")
    .trim();
  return words ? `${words} is not resolved` : "a requirement is not resolved";
}

/**
 * The back end's pass_blockers codes as plain phrases, in order and without
 * repeats. "document:<type>" names the missing document by its title when
 * docTitle knows it.
 */
export function blockerPhrases(
  codes: readonly string[],
  docTitle: (type: string) => string | undefined = () => undefined,
): string[] {
  const out: string[] = [];
  for (const code of codes) {
    let phrase: string;
    if (code.startsWith("document:")) {
      const type = code.slice("document:".length);
      const title = docTitle(type);
      phrase = title
        ? `the ${title} is not uploaded`
        : `a required document (${type.replace(/^logistics_/, "").replace(/_/g, " ")}) is not uploaded`;
    } else {
      phrase = BLOCKER_TEXT[code] ?? codeToWords(code);
    }
    if (!out.includes(phrase)) out.push(phrase);
  }
  return out;
}

/** What the operator has not answered, as plain phrases for the warning. */
export function dataPlatformGaps(data: Record<string, unknown>): string[] {
  const r = DATA_PLATFORM_RULES;
  const codes: string[] = [];
  if (r.declarationRequired && data["data_protection_declaration"] !== true) {
    codes.push("data_protection_declaration");
  }
  if (r.sharingConsentRequired && data["data_sharing_consent"] !== true) {
    codes.push("data_sharing_consent");
  }
  const tracking = data["active_tracking"];
  if (tracking !== "yes" && tracking !== "no") codes.push("active_tracking");
  if (
    r.driverTrackingNoticeRequired &&
    tracking === "yes" &&
    data["driver_tracking_notice"] !== true
  ) {
    codes.push("driver_tracking_notice");
  }
  if (
    r.contactRequired &&
    (blank(data["data_protection_contact_name"]) || blank(data["data_protection_contact_email"]))
  ) {
    codes.push("data_protection_contact_name");
  }
  if (r.ndpcStatusRequired && blank(data["ndpc_registration_status"])) {
    codes.push("ndpc_registration_status");
  }
  if (r.platformIntegrationRequired && blank(data["platform_integration"])) {
    codes.push("platform_integration");
  }
  return blockerPhrases(codes);
}
