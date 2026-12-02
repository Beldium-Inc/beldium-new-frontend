import {
  CUSTODY_DECLARATIONS,
  HAULAGE_SERVICES,
  MINERALS,
  VEHICLE_ACCESS,
  mineralOf,
  servicesMentionMinerals,
  type IndependentApplication,
  type MineralDeclaration,
} from "@/lib/independent/model";
import { cn } from "@/lib/utils";

import { CheckField, KeyValues, TextField } from "./form";

/**
 * The mineral haulage declaration (LC-03). Answering Yes makes the Mineral
 * transport review apply and asks for the capability behind it; No is recorded
 * as an explicit non-mineral declaration the reviewer can rely on.
 */
export function MineralDeclarationFields({
  application: a,
  onChange,
}: {
  application: IndependentApplication;
  onChange: (next: MineralDeclaration) => void;
}) {
  const m = mineralOf(a);
  const set = (patch: Partial<MineralDeclaration>) => onChange({ ...m, ...patch });
  const toggle = (list: string[], id: string, on: boolean) =>
    on ? [...new Set([...list, id])] : list.filter((x) => x !== id);
  const driverOnly = m.vehicleAccess.includes("driver_only");

  return (
    <fieldset className="space-y-5 rounded-md border border-border p-4 sm:col-span-2">
      <legend className="px-1 text-sm font-semibold">Mineral haulage</legend>
      <div>
        <p className="text-sm font-medium">Do you transport solid minerals? *</p>
        {servicesMentionMinerals(a) ? (
          <p className="mt-0.5 text-xs text-muted-foreground">
            Your services name mineral haulage, so the mineral review applies to you.
          </p>
        ) : null}
        <div
          className="mt-2 flex gap-2"
          role="radiogroup"
          aria-label="Do you transport solid minerals?"
        >
          {(
            [
              [true, "Yes"],
              [false, "No"],
            ] as const
          ).map(([value, label]) => (
            <button
              key={label}
              type="button"
              role="radio"
              aria-checked={m.transports === value}
              onClick={() => set({ transports: value })}
              className={cn(
                "h-9 rounded-md border px-4 text-sm",
                m.transports === value
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-input bg-background hover:bg-muted",
              )}
            >
              {label}
            </button>
          ))}
        </div>
        {m.transports === false ? (
          <p className="mt-2 text-xs text-muted-foreground">
            Recorded as a non-mineral operator. You will not be offered mineral assignments.
          </p>
        ) : null}
      </div>

      {m.transports ? (
        <>
          <Choices
            title="Minerals you transport"
            options={MINERALS}
            chosen={m.minerals}
            onToggle={(id, on) => set({ minerals: toggle(m.minerals, id, on) })}
          />
          {m.minerals.includes("other") ? (
            <TextField
              label="Other mineral"
              value={m.mineralsOther}
              onChange={(v) => set({ mineralsOther: v })}
            />
          ) : null}
          <Choices
            title="Mineral haulage services"
            options={HAULAGE_SERVICES}
            chosen={m.haulage}
            onToggle={(id, on) => set({ haulage: toggle(m.haulage, id, on) })}
          />
          <Choices
            title="How you access vehicles for mineral haulage"
            options={VEHICLE_ACCESS}
            chosen={m.vehicleAccess}
            onToggle={(id, on) => {
              const vehicleAccess = toggle(m.vehicleAccess, id, on);
              set({
                vehicleAccess,
                dependsOnAssignedVehicle:
                  m.dependsOnAssignedVehicle && vehicleAccess.includes("driver_only"),
              });
            }}
          />

          <div className="space-y-3">
            <p className="text-sm font-medium">Mineral haulage capacity *</p>
            {driverOnly ? (
              <CheckField
                label="My capacity depends on the vehicle a fleet owner assigns to me"
                checked={m.dependsOnAssignedVehicle}
                onChange={(v) => set({ dependsOnAssignedVehicle: v })}
              />
            ) : null}
            {m.dependsOnAssignedVehicle ? null : (
              <div className="grid gap-4 sm:grid-cols-2">
                <TextField
                  label="Payload per trip (tonnes)"
                  type="number"
                  value={m.payloadPerTrip}
                  onChange={(v) => set({ payloadPerTrip: v })}
                />
                <TextField
                  label="Monthly mineral capacity (tonnes)"
                  type="number"
                  value={m.monthlyTonnes}
                  onChange={(v) => set({ monthlyTonnes: v })}
                />
              </div>
            )}
            <p className="text-xs text-muted-foreground">
              Mineral haulage uses the operating states and corridors you entered above.
            </p>
          </div>

          <div className="space-y-3">
            <p className="text-sm font-medium">Mineral haulage authorisation *</p>
            <div className="flex flex-wrap gap-2">
              {(
                [
                  ["held", "I hold an authorisation"],
                  ["not_applicable", "No authorisation applies to me"],
                ] as const
              ).map(([status, label]) => (
                <button
                  key={status}
                  type="button"
                  aria-pressed={m.authorisation.status === status}
                  onClick={() => set({ authorisation: { ...m.authorisation, status } })}
                  className={cn(
                    "h-9 rounded-md border px-3 text-sm",
                    m.authorisation.status === status
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-input bg-background hover:bg-muted",
                  )}
                >
                  {label}
                </button>
              ))}
            </div>
            {m.authorisation.status === "held" ? (
              <div className="grid gap-4 sm:grid-cols-3">
                <TextField
                  label="Reference number"
                  value={m.authorisation.reference}
                  onChange={(v) => set({ authorisation: { ...m.authorisation, reference: v } })}
                />
                <TextField
                  label="Issued by"
                  value={m.authorisation.issuer}
                  onChange={(v) => set({ authorisation: { ...m.authorisation, issuer: v } })}
                />
                <TextField
                  label="Expires on"
                  type="date"
                  value={m.authorisation.expiresOn}
                  onChange={(v) => set({ authorisation: { ...m.authorisation, expiresOn: v } })}
                />
              </div>
            ) : null}
            {m.authorisation.status === "not_applicable" ? (
              <TextField
                label="Why no authorisation applies"
                type="textarea"
                value={m.authorisation.reason}
                onChange={(v) => set({ authorisation: { ...m.authorisation, reason: v } })}
              />
            ) : null}
            {m.authorisation.status === "held" ? (
              <p className="text-xs text-muted-foreground">
                You upload the authorisation document in the evidence step.
              </p>
            ) : null}
          </div>

          <div className="space-y-3">
            <p className="text-sm font-medium">Chain of custody *</p>
            {CUSTODY_DECLARATIONS.map(([key, label]) => (
              <CheckField
                key={key}
                label={label}
                checked={Boolean(m.custody[key])}
                onChange={(v) => set({ custody: { ...m.custody, [key]: v } })}
              />
            ))}
          </div>
        </>
      ) : null}
    </fieldset>
  );
}

function Choices({
  title,
  options,
  chosen,
  onToggle,
}: {
  title: string;
  options: [string, string][];
  chosen: string[];
  onToggle: (id: string, on: boolean) => void;
}) {
  return (
    <div className="space-y-2">
      <p className="text-sm font-medium">{title} *</p>
      <div className="grid gap-2 sm:grid-cols-2">
        {options.map(([id, label]) => (
          <CheckField
            key={id}
            label={label}
            checked={chosen.includes(id)}
            onChange={(on) => onToggle(id, on)}
          />
        ))}
      </div>
    </div>
  );
}

const labelFor = (options: [string, string][], ids: string[]) =>
  ids.map((id) => options.find(([key]) => key === id)?.[1] ?? id).join(", ");

/** The declaration as the operator reviews it before submitting. */
export function MineralDeclarationSummary({
  application: a,
}: {
  application: IndependentApplication;
}) {
  const m = mineralOf(a);
  if (m.transports === undefined) return <p className="text-sm">Not answered</p>;
  if (!m.transports) return <p className="text-sm">Does not transport solid minerals</p>;
  const minerals = labelFor(MINERALS, m.minerals).replace(
    "Other mineral",
    m.mineralsOther.trim() || "Other mineral",
  );
  const auth = m.authorisation;
  return (
    <KeyValues
      items={[
        ["Minerals", minerals],
        ["Haulage services", labelFor(HAULAGE_SERVICES, m.haulage)],
        ["Vehicle access", labelFor(VEHICLE_ACCESS, m.vehicleAccess)],
        [
          "Capacity",
          m.dependsOnAssignedVehicle
            ? "Depends on the assigned vehicle"
            : `${m.payloadPerTrip || "?"} t per trip · ${m.monthlyTonnes || "?"} t per month`,
        ],
        [
          "Authorisation",
          auth.status === "held"
            ? `${auth.reference} · ${auth.issuer} · expires ${auth.expiresOn}`
            : auth.status === "not_applicable"
              ? `Not applicable: ${auth.reason}`
              : "Not answered",
        ],
        [
          "Custody declarations",
          CUSTODY_DECLARATIONS.every(([k]) => m.custody[k]) ? "All confirmed" : "Incomplete",
        ],
      ]}
    />
  );
}
