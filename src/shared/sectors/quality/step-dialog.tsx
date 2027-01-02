import * as React from "react";
import { LocateFixed } from "lucide-react";

import { ApiError } from "@/lib/api/errors";
import type { PhonePosition } from "@/lib/api/quality-batches";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";

/**
 * What the server said, as lines to read. Some refusals carry the reasons as a
 * list or one per item, and the message alone would not say what to fix.
 */
export function refusalLines(error: unknown): string[] {
  if (!(error instanceof ApiError)) return ["That did not go through. Please try again."];
  // One sentence each for the two refusals every second approval can meet.
  if (error.code === "same_person") {
    return ["You raised this, or it is about you, so someone else must decide it."];
  }
  if (error.code === "deputy_not_active") {
    return ["The deputy can decide only while the approver is recorded as away."];
  }
  const reasons = error.details?.["reasons"];
  if (Array.isArray(reasons) && reasons.length) return [error.message, ...reasons.map(String)];
  if (error.code === "evidence_incomplete") {
    const items = Object.entries(error.details ?? {}).map(([item, why]) => `${item}: ${why}`);
    return [error.message, ...items];
  }
  if (error.code === "rule_not_set") {
    const key = error.details?.["setting_key"];
    return typeof key === "string"
      ? [error.message, `Missing setting: ${key.replace(/_/g, " ")}`]
      : [error.message];
  }
  const fields = Object.entries(error.fieldErrors())
    .filter(([field]) => !/^next_stage\b/.test(field))
    .map(([field, text]) => `${field.replace(/[._]/g, " ")}: ${text}`);
  return [error.message, ...fields];
}

/** One step on a batch: a form that stays open, with the reason, when the server refuses. */
export function StepDialog({
  title,
  description,
  submitLabel,
  ready,
  danger,
  onSubmit,
  onClose,
  children,
}: {
  title: string;
  description?: React.ReactNode | undefined;
  submitLabel: string;
  /** False while something the server needs is still missing. */
  ready: boolean;
  danger?: boolean | undefined;
  onSubmit: () => Promise<void>;
  onClose: () => void;
  children?: React.ReactNode | undefined;
}) {
  const [busy, setBusy] = React.useState(false);
  const [problem, setProblem] = React.useState<string[]>([]);

  const submit = async () => {
    if (!ready || busy) return;
    setBusy(true);
    setProblem([]);
    try {
      await onSubmit();
      onClose();
    } catch (error) {
      setProblem(refusalLines(error));
    } finally {
      setBusy(false);
    }
  };

  return (
    <Dialog open onOpenChange={(open) => !open && !busy && onClose()}>
      <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto">
        <form
          onSubmit={(event) => {
            event.preventDefault();
            void submit();
          }}
          className="space-y-4"
        >
          <DialogHeader>
            <DialogTitle>{title}</DialogTitle>
            <DialogDescription>{description ?? "Saved on the batch record."}</DialogDescription>
          </DialogHeader>
          {children}
          {problem.length ? (
            <div
              role="alert"
              className="rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm"
            >
              <p className="font-medium">{problem[0]}</p>
              {problem.length > 1 ? (
                <ul className="mt-1 list-disc space-y-0.5 pl-5 text-xs">
                  {problem.slice(1).map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              ) : null}
            </div>
          ) : null}
          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose} disabled={busy}>
              Cancel
            </Button>
            <Button
              type="submit"
              variant={danger ? "destructive" : "default"}
              disabled={!ready || busy}
            >
              {busy ? "Saving…" : submitLabel}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export function FormField({
  id,
  label,
  hint,
  children,
}: {
  id: string;
  label: string;
  hint?: string | undefined;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id}>{label}</Label>
      {children}
      {hint ? <p className="text-xs text-muted-foreground">{hint}</p> : null}
    </div>
  );
}

const selectClass = "h-9 w-full rounded-md border border-input bg-background px-3 text-sm";

export function SelectField({
  id,
  label,
  hint,
  value,
  onChange,
  options,
  placeholder = "Choose…",
}: {
  id: string;
  label: string;
  hint?: string | undefined;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
  placeholder?: string;
}) {
  return (
    <FormField id={id} label={label} hint={hint}>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={selectClass}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </FormField>
  );
}

/** A yes or no the person has to answer, with neither side picked for them. */
export function YesNoField({
  name,
  label,
  value,
  onChange,
  yes = "Yes",
  no = "No",
}: {
  name: string;
  label: string;
  value: boolean | null;
  onChange: (value: boolean) => void;
  yes?: string;
  no?: string;
}) {
  return (
    <fieldset className="space-y-1.5">
      <legend className="text-sm font-medium">{label}</legend>
      <div className="flex flex-wrap gap-4 text-sm">
        {[
          { text: yes, answer: true },
          { text: no, answer: false },
        ].map(({ text, answer }) => (
          <label key={text} className="inline-flex items-center gap-2">
            <input
              type="radio"
              name={name}
              checked={value === answer}
              onChange={() => onChange(answer)}
            />
            {text}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export type Coordinates = { latitude: string; longitude: string };

/** The clock is read at the moment of sending, because the server compares it with its own. */
export function withPhoneTime(position: Coordinates): PhonePosition {
  return { ...position, device_time: new Date().toISOString() };
}

/** Reads the position from the device. It can't be typed in. */
export function PositionField({
  value,
  onChange,
}: {
  value: Coordinates | null;
  onChange: (value: Coordinates) => void;
}) {
  const [state, setState] = React.useState<"idle" | "reading" | string>("idle");
  const read = () => {
    if (!navigator.geolocation) return setState("This browser can't share its position.");
    setState("reading");
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        onChange({
          latitude: coords.latitude.toFixed(6),
          longitude: coords.longitude.toFixed(6),
        });
        setState("idle");
      },
      (error) =>
        setState(
          error.code === error.PERMISSION_DENIED
            ? "Position is switched off for this site. Allow it in the browser, then try again."
            : "The position could not be read. Move to open sky and try again.",
        ),
      { enableHighAccuracy: true, timeout: 20_000, maximumAge: 0 },
    );
  };
  return (
    <div className="rounded-lg border border-border p-4">
      <p className="text-sm font-medium">Position</p>
      <div className="mt-2 flex flex-wrap items-center gap-3">
        <Button
          type="button"
          size="sm"
          variant="outline"
          onClick={read}
          disabled={state === "reading"}
        >
          <LocateFixed className="size-4" />
          {state === "reading" ? "Reading…" : value ? "Read again" : "Read my position"}
        </Button>
        <span className="text-sm text-muted-foreground">
          {value ? `${value.latitude}, ${value.longitude}` : "Not read yet"}
        </span>
      </div>
      {state !== "idle" && state !== "reading" ? (
        <p className="mt-2 text-xs text-destructive">{state}</p>
      ) : null}
      <p className="mt-2 text-xs text-muted-foreground">
        Taken from this device where you are standing. It is saved with the record.
      </p>
    </div>
  );
}
