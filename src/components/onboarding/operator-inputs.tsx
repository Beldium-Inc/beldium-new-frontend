import { useId } from "react";
import { ChipToggleGroup, formatPhoneNumber } from "@/components/onboarding/fields";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { Option, StepField, StepNumber } from "@/lib/onboarding/operator-fields";
import { cn } from "@/lib/utils";

// Inputs of the eight step application. They look like the ones in fields.tsx;
// the difference is that the same question can appear once per facility, so
// each input has its own id, and a choice has a stored value and a label.

const INVALID = "border-destructive ring-1 ring-destructive/40 focus-visible:ring-destructive";

export function InputError({ error }: { error?: string | undefined }) {
  if (!error) return null;
  return (
    <p role="alert" className="text-xs text-destructive">
      {error}
    </p>
  );
}

type Common = { label: string; hint?: string | undefined; error?: string | undefined };

export function TextInput({
  label,
  hint,
  error,
  value,
  onChange,
  kind = "text",
  placeholder,
}: Common & {
  value: string;
  onChange: (value: string) => void;
  kind?: "text" | "email" | "phone" | "area" | "number" | "year" | undefined;
  placeholder?: string | undefined;
}) {
  const id = useId();
  const props = {
    id,
    value,
    placeholder,
    "aria-invalid": Boolean(error),
    className: cn(error && INVALID),
  };
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id}>{label}</Label>
      {kind === "area" ? (
        <Textarea {...props} rows={3} onChange={(e) => onChange(e.target.value)} />
      ) : (
        <Input
          {...props}
          type={kind === "email" ? "email" : kind === "phone" ? "tel" : "text"}
          inputMode={
            kind === "number"
              ? "decimal"
              : kind === "year"
                ? "numeric"
                : kind === "phone"
                  ? "tel"
                  : undefined
          }
          onChange={(e) => onChange(e.target.value)}
          onBlur={() => {
            if (kind === "phone" && value && formatPhoneNumber(value) !== value)
              onChange(formatPhoneNumber(value));
          }}
        />
      )}
      {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
      <InputError error={error} />
    </div>
  );
}

export function ChoiceInput({
  label,
  hint,
  error,
  value,
  onChange,
  options,
  hideLabel,
}: Common & {
  value: string;
  onChange: (value: string) => void;
  options: Option[];
  hideLabel?: boolean;
}) {
  const id = useId();
  // An answer moved over from an earlier form may not be one of today's choices.
  const known = !value || options.some((o) => o.value === value);
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id} className={cn(hideLabel && "sr-only")}>
        {label}
      </Label>
      <select
        id={id}
        value={value}
        aria-invalid={Boolean(error)}
        onChange={(e) => onChange(e.target.value)}
        className={cn(
          "h-9 w-full rounded-md border border-input bg-background px-3 text-sm disabled:opacity-50",
          error && INVALID,
        )}
      >
        <option value="">Select…</option>
        {!known && <option value={value}>{value}</option>}
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
      <InputError error={error} />
    </div>
  );
}

export function ChipsInput({
  label,
  hint,
  error,
  value,
  onChange,
  options,
}: Common & { value: string[]; onChange: (value: string[]) => void; options: Option[] }) {
  const all = [
    ...options,
    ...value
      .filter((v) => !options.some((o) => o.value === v))
      .map((v) => ({ value: v, label: v })),
  ];
  const labelOf = (v: string) => all.find((o) => o.value === v)?.label ?? v;
  return (
    <div className="space-y-2">
      <ChipToggleGroup
        label={label}
        {...(hint ? { hint } : {})}
        options={all.map((o) => o.label)}
        selected={value.map(labelOf)}
        onToggle={(picked) => {
          const key = all.find((o) => o.label === picked)?.value ?? picked;
          onChange(value.includes(key) ? value.filter((v) => v !== key) : [...value, key]);
        }}
      />
      <InputError error={error} />
    </div>
  );
}

export function CheckInput({
  label,
  error,
  value,
  onChange,
}: Common & { value: boolean; onChange: (value: boolean) => void }) {
  const id = useId();
  return (
    <div className="space-y-2">
      <label
        htmlFor={id}
        className="flex items-start gap-3 rounded-[14px] border border-border px-4 py-3 text-sm"
      >
        <Checkbox
          id={id}
          className="mt-0.5"
          checked={value}
          aria-invalid={Boolean(error)}
          onCheckedChange={(v) => onChange(v === true)}
        />
        <span>{label}</span>
      </label>
      <InputError error={error} />
    </div>
  );
}

const asText = (value: unknown) =>
  typeof value === "string" ? value : typeof value === "number" ? String(value) : "";

/** One plain question, drawn by its kind. */
export function StepInput({
  field,
  value,
  error,
  onChange,
}: {
  field: StepField;
  value: unknown;
  error: string | undefined;
  onChange: (value: unknown) => void;
}) {
  const common = { label: field.label, hint: field.hint, error };
  switch (field.kind) {
    case "check":
      return <CheckInput {...common} value={value === true} onChange={onChange} />;
    case "chips":
      return (
        <ChipsInput
          {...common}
          options={field.options}
          value={Array.isArray(value) ? value.filter((v) => typeof v === "string") : []}
          onChange={onChange}
        />
      );
    case "select":
      return (
        <ChoiceInput
          {...common}
          options={field.options}
          value={asText(value)}
          onChange={onChange}
        />
      );
    case "list":
      return (
        <TextInput
          {...common}
          placeholder={field.placeholder}
          value={Array.isArray(value) ? value.join(", ") : asText(value)}
          onChange={onChange}
        />
      );
    default:
      return (
        <TextInput
          {...common}
          kind={field.kind}
          placeholder={field.placeholder}
          value={asText(value)}
          onChange={onChange}
        />
      );
  }
}

/** Questions that need the full width of the form. */
export const isWide = (field: StepField): boolean =>
  field.kind === "area" || field.kind === "chips" || field.kind === "check";

/** The step list across the top. Steps already reached can be opened again to fix something. */
export function StepNav({
  titles,
  current,
  reached,
  done,
  disabled,
  onSelect,
}: {
  titles: Record<StepNumber, string>;
  current: StepNumber;
  reached: StepNumber;
  /** Steps with nothing missing. */
  done: StepNumber[];
  disabled: boolean;
  onSelect: (step: StepNumber) => void;
}) {
  return (
    <ol className="mb-8 flex flex-wrap gap-2">
      {(Object.keys(titles).map(Number) as StepNumber[]).map((n) => {
        const active = n === current;
        const open = n <= reached;
        const complete = open && done.includes(n);
        return (
          <li key={n}>
            <button
              type="button"
              disabled={disabled || !open || active}
              aria-current={active ? "step" : undefined}
              onClick={() => onSelect(n)}
              className={cn(
                "flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium",
                active
                  ? "border-brand bg-brand text-brand-foreground"
                  : complete
                    ? "border-success/50 bg-success/25 text-foreground hover:border-brand/40"
                    : open
                      ? "border-border bg-surface text-foreground hover:border-brand/40"
                      : "border-border bg-muted/60 text-muted-foreground",
              )}
            >
              <span
                className={cn(
                  "grid size-5 place-items-center rounded-full text-[10px] font-semibold",
                  active ? "bg-brand-foreground/20" : complete ? "bg-success/60" : "bg-background",
                )}
              >
                {complete && !active ? "✓" : n}
              </span>
              {titles[n]}
            </button>
          </li>
        );
      })}
    </ol>
  );
}
