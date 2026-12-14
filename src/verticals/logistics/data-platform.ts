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

/** What the operator has not answered, as plain phrases for the warning. */
export function dataPlatformGaps(data: Record<string, unknown>): string[] {
  const r = DATA_PLATFORM_RULES;
  const gaps: string[] = [];
  if (r.declarationRequired && data["data_protection_declaration"] !== true) {
    gaps.push("the data protection declaration is not accepted");
  }
  if (r.sharingConsentRequired && data["data_sharing_consent"] !== true) {
    gaps.push("data sharing consent is not given");
  }
  const tracking = data["active_tracking"];
  if (tracking !== "yes" && tracking !== "no") {
    gaps.push("the operator has not said whether vehicles are tracked");
  }
  if (
    r.driverTrackingNoticeRequired &&
    tracking === "yes" &&
    data["driver_tracking_notice"] !== true
  ) {
    gaps.push("drivers are not confirmed as told they are tracked");
  }
  if (
    r.contactRequired &&
    (blank(data["data_protection_contact_name"]) || blank(data["data_protection_contact_email"]))
  ) {
    gaps.push("no data protection contact is given");
  }
  if (r.ndpcStatusRequired && blank(data["ndpc_registration_status"])) {
    gaps.push("the Data Protection Commission status is missing");
  }
  if (r.platformIntegrationRequired && blank(data["platform_integration"])) {
    gaps.push("the platform connection method is missing");
  }
  return gaps;
}
