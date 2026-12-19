// The Data & Platform section, defined once for both onboarding paths
// (organisation and independent operator) and the submitted application.
// The field ids are the ones the back end checks before a reviewer can pass
// the section, so keep them in step with logistics/data_platform.py.

export type TrackingAnswer = "" | "yes" | "no";
export type PlatformIntegration = "" | "manual" | "api" | "tracker_feed";
export type NdpcStatus = "" | "registered" | "not_required" | "in_progress";

export interface DataPlatformAnswers {
  dataProtectionDeclaration: boolean;
  dataSharingConsent: boolean;
  activeTracking: TrackingAnswer;
  trackingProvider: string;
  driverTrackingNotice: boolean;
  platformIntegration: PlatformIntegration;
  contactName: string;
  contactEmail: string;
  ndpcStatus: NdpcStatus;
  ndpcNumber: string;
}

export const emptyDataPlatform: DataPlatformAnswers = {
  dataProtectionDeclaration: false,
  dataSharingConsent: false,
  activeTracking: "",
  trackingProvider: "",
  driverTrackingNotice: false,
  platformIntegration: "",
  contactName: "",
  contactEmail: "",
  ndpcStatus: "",
  ndpcNumber: "",
};

/**
 * Which answers must be given before the section can pass. These match the
 * back end defaults and are still waiting on Emmanuel's confirmation; if a
 * setting changes on the server, change it here too.
 */
export const DATA_PLATFORM_RULES = {
  declarationRequired: true,
  sharingConsentRequired: true,
  driverTrackingNoticeRequired: true,
  contactRequired: false,
  ndpcStatusRequired: false,
  platformIntegrationRequired: false,
} as const;

export const DATA_PLATFORM_TEXT = {
  dataProtectionDeclaration:
    "We handle personal data of drivers, customers and staff in line with the Nigeria Data Protection Act 2023.",
  dataSharingConsent:
    "We agree to share trip and compliance records with Beldium, and with regulators when the law requires it.",
  driverTrackingNotice: "Our drivers are told that their vehicles are tracked.",
} as const;

export const PLATFORM_INTEGRATION_OPTIONS = [
  { value: "manual", label: "Enter trips by hand in the Logistics Hub" },
  { value: "api", label: "Connect our own system through the API" },
  { value: "tracker_feed", label: "Send our vehicle tracker feed" },
] as const;

export const NDPC_STATUS_OPTIONS = [
  { value: "registered", label: "Registered" },
  { value: "in_progress", label: "Registration in progress" },
  { value: "not_required", label: "Not required for us" },
] as const;

/** Reads a stored draft that may predate this section, filling the gaps. */
export function dataPlatformOf(value: Partial<DataPlatformAnswers> | undefined) {
  return { ...emptyDataPlatform, ...(value ?? {}) };
}

/** The answers the operator still has to give, as plain labels. */
export function dataPlatformMissing(a: DataPlatformAnswers): string[] {
  const r = DATA_PLATFORM_RULES;
  const missing: string[] = [];
  if (r.declarationRequired && !a.dataProtectionDeclaration) {
    missing.push("Data protection declaration");
  }
  if (r.sharingConsentRequired && !a.dataSharingConsent) missing.push("Data sharing consent");
  if (!a.activeTracking) missing.push("Whether your vehicles are tracked");
  if (r.driverTrackingNoticeRequired && a.activeTracking === "yes" && !a.driverTrackingNotice) {
    missing.push("Drivers told they are tracked");
  }
  if (r.contactRequired && (!a.contactName.trim() || !a.contactEmail.trim())) {
    missing.push("Data protection contact");
  }
  if (r.ndpcStatusRequired && !a.ndpcStatus) missing.push("Data Protection Commission status");
  if (a.ndpcStatus === "registered" && r.ndpcStatusRequired && !a.ndpcNumber.trim()) {
    missing.push("Data Protection Commission registration number");
  }
  if (r.platformIntegrationRequired && !a.platformIntegration) {
    missing.push("How you will connect to the Logistics Hub");
  }
  return missing;
}

/** The section payload, with the field ids the back end expects. Blank answers are left out. */
export function dataPlatformPayload(a: DataPlatformAnswers): Record<string, unknown> {
  const out: Record<string, unknown> = {
    data_protection_declaration: a.dataProtectionDeclaration,
    data_sharing_consent: a.dataSharingConsent,
  };
  if (a.activeTracking) out["active_tracking"] = a.activeTracking;
  if (a.activeTracking === "yes") {
    out["driver_tracking_notice"] = a.driverTrackingNotice;
    if (a.trackingProvider.trim()) out["tracking_provider"] = a.trackingProvider.trim();
  }
  if (a.platformIntegration) out["platform_integration"] = a.platformIntegration;
  if (a.contactName.trim()) out["data_protection_contact_name"] = a.contactName.trim();
  if (a.contactEmail.trim()) out["data_protection_contact_email"] = a.contactEmail.trim();
  if (a.ndpcStatus) out["ndpc_registration_status"] = a.ndpcStatus;
  if (a.ndpcStatus === "registered" && a.ndpcNumber.trim()) {
    out["ndpc_registration_number"] = a.ndpcNumber.trim();
  }
  return out;
}
