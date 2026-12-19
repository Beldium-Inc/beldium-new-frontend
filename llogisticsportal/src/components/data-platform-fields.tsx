import { CheckField, SelectField, TextField } from "@/components/independent/form";
import {
  DATA_PLATFORM_RULES,
  DATA_PLATFORM_TEXT,
  NDPC_STATUS_OPTIONS,
  PLATFORM_INTEGRATION_OPTIONS,
  type DataPlatformAnswers,
  type NdpcStatus,
  type PlatformIntegration,
  type TrackingAnswer,
} from "@/lib/data-platform";

/**
 * The Data & Platform questions, shared by the organisation wizard and the
 * independent operator wizard so both send the same answers.
 * Pass askTracking={false} where the tracking question is already asked
 * elsewhere on the same form.
 */
export function DataPlatformFields({
  value,
  onChange,
  askTracking = true,
}: {
  value: DataPlatformAnswers;
  onChange: (next: DataPlatformAnswers) => void;
  askTracking?: boolean;
}) {
  const set = (patch: Partial<DataPlatformAnswers>) => onChange({ ...value, ...patch });
  const r = DATA_PLATFORM_RULES;
  return (
    <div className="space-y-4 rounded-md border border-border p-4">
      <div>
        <p className="text-sm font-medium">Data & Platform</p>
        <p className="text-xs text-muted-foreground">
          Reviewers check these answers before the Data & Platform section can pass.
        </p>
      </div>
      <CheckField
        label={DATA_PLATFORM_TEXT.dataProtectionDeclaration}
        checked={value.dataProtectionDeclaration}
        onChange={(v) => set({ dataProtectionDeclaration: v })}
      />
      <CheckField
        label={DATA_PLATFORM_TEXT.dataSharingConsent}
        checked={value.dataSharingConsent}
        onChange={(v) => set({ dataSharingConsent: v })}
      />
      <div className="grid gap-4 sm:grid-cols-2">
        {askTracking ? (
          <SelectField
            label="Are your vehicles tracked?"
            value={value.activeTracking}
            onChange={(v) => set({ activeTracking: v as TrackingAnswer })}
            options={[
              { value: "yes", label: "Yes" },
              { value: "no", label: "No" },
            ]}
          />
        ) : null}
        {value.activeTracking === "yes" ? (
          <TextField
            label="Tracking provider"
            required={false}
            value={value.trackingProvider}
            onChange={(v) => set({ trackingProvider: v })}
          />
        ) : null}
        <SelectField
          label="How will you connect to the Logistics Hub?"
          required={r.platformIntegrationRequired}
          value={value.platformIntegration}
          onChange={(v) => set({ platformIntegration: v as PlatformIntegration })}
          options={PLATFORM_INTEGRATION_OPTIONS}
        />
        <TextField
          label="Data protection contact name"
          required={r.contactRequired}
          value={value.contactName}
          onChange={(v) => set({ contactName: v })}
        />
        <TextField
          label="Data protection contact email"
          type="email"
          required={r.contactRequired}
          value={value.contactEmail}
          onChange={(v) => set({ contactEmail: v })}
        />
        <SelectField
          label="Data Protection Commission registration"
          required={r.ndpcStatusRequired}
          value={value.ndpcStatus}
          onChange={(v) => set({ ndpcStatus: v as NdpcStatus })}
          options={NDPC_STATUS_OPTIONS}
        />
        {value.ndpcStatus === "registered" ? (
          <TextField
            label="Registration number"
            required={r.ndpcStatusRequired}
            value={value.ndpcNumber}
            onChange={(v) => set({ ndpcNumber: v })}
          />
        ) : null}
      </div>
      {value.activeTracking === "yes" ? (
        <CheckField
          label={DATA_PLATFORM_TEXT.driverTrackingNotice}
          checked={value.driverTrackingNotice}
          onChange={(v) => set({ driverTrackingNotice: v })}
        />
      ) : null}
    </div>
  );
}
