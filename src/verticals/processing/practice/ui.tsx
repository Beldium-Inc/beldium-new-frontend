import * as React from "react";
import { FlaskConical } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { Panel, Pill } from "@/verticals/processing/bpc";

// Form and table pieces for the practice-data processing screens, built on the
// app's own inputs and the processing theme (bpc.tsx).

const SELECT_CLASS =
  "flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50";

/**
 * Shown on every screen that reads or writes practice data, so nobody takes
 * it for a live record.
 */
export function PracticeBanner({ children }: { children?: React.ReactNode }) {
  return (
    <div
      role="note"
      className="flex items-start gap-2.5 rounded-xl border border-warning/60 bg-warning/15 px-4 py-3 text-xs leading-relaxed text-warning-foreground"
    >
      <FlaskConical className="mt-0.5 size-4 shrink-0" />
      <p>
        <span className="font-semibold">Practice data.</span>{" "}
        {children ??
          "These records are held in this browser on this site only, until the processing API stores them. Nothing here is sent to Beldium or seen by a reviewer elsewhere."}
      </p>
    </div>
  );
}

/** A plain notice in the prototype's wording (prerequisites, cautions). */
export function Notice({ children }: { children: React.ReactNode }) {
  return (
    <p className="rounded-xl border border-border bg-muted/60 px-4 py-3 text-xs leading-relaxed text-muted-foreground">
      {children}
    </p>
  );
}

export function Field({
  label,
  error,
  hint,
  className,
  children,
}: {
  label: string;
  error?: string | undefined;
  hint?: string | undefined;
  className?: string | undefined;
  children: React.ReactNode;
}) {
  return (
    <label className={cn("block space-y-1.5 text-sm font-medium text-foreground", className)}>
      <span>{label}</span>
      {children}
      {hint && !error ? (
        <span className="block text-[11px] font-normal text-muted-foreground">{hint}</span>
      ) : null}
      {error ? (
        <span role="alert" className="block text-xs font-normal text-destructive">
          {error}
        </span>
      ) : null}
    </label>
  );
}

export function TextField({
  label,
  value,
  onChange,
  error,
  hint,
  type = "text",
  placeholder,
  className,
}: {
  label: string;
  value: string | undefined;
  onChange: (value: string) => void;
  error?: string | undefined;
  hint?: string | undefined;
  type?: string;
  placeholder?: string;
  className?: string;
}) {
  return (
    <Field label={label} error={error} hint={hint} className={className}>
      <Input
        type={type}
        value={value ?? ""}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={Boolean(error)}
        className={cn(error && "border-destructive")}
      />
    </Field>
  );
}

export function TextAreaField({
  label,
  value,
  onChange,
  rows = 3,
  placeholder,
  className,
}: {
  label: string;
  value: string | undefined;
  onChange: (value: string) => void;
  rows?: number;
  placeholder?: string;
  className?: string;
}) {
  return (
    <Field label={label} className={className}>
      <Textarea
        rows={rows}
        value={value ?? ""}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
      />
    </Field>
  );
}

export function SelectField({
  label,
  value,
  onChange,
  options,
  error,
  className,
  placeholder = "Select…",
}: {
  label: string;
  value: string | undefined;
  onChange: (value: string) => void;
  /** Plain strings, or value and label pairs when the stored value is a reference. */
  options: readonly (string | { value: string; label: string })[];
  error?: string | undefined;
  className?: string;
  placeholder?: string;
}) {
  return (
    <Field label={label} error={error} className={className}>
      <select
        className={cn(SELECT_CLASS, error && "border-destructive")}
        value={value ?? ""}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={Boolean(error)}
      >
        <option value="">{placeholder}</option>
        {options.map((o) => {
          const opt = typeof o === "string" ? { value: o, label: o } : o;
          return (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          );
        })}
      </select>
    </Field>
  );
}

export function CheckField({
  checked,
  onChange,
  children,
  className,
}: {
  checked: boolean;
  onChange: (checked: boolean) => void;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <label className={cn("flex items-start gap-2 text-sm", className)}>
      <input
        type="checkbox"
        className="mt-1 size-4 accent-[var(--primary)]"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
      />
      <span>{children}</span>
    </label>
  );
}

export function MultiChips({
  label,
  options,
  value,
  onChange,
  error,
}: {
  label: string;
  options: readonly string[];
  value: string[];
  onChange: (value: string[]) => void;
  error?: string | undefined;
}) {
  return (
    <div>
      <p className="text-sm font-medium">{label}</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {options.map((o) => {
          const on = value.includes(o);
          return (
            <button
              key={o}
              type="button"
              aria-pressed={on}
              onClick={() => onChange(on ? value.filter((x) => x !== o) : [...value, o])}
              className={cn(
                "rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
                on
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card hover:border-ring",
              )}
            >
              {o}
            </button>
          );
        })}
      </div>
      {error ? (
        <p role="alert" className="mt-1 text-xs text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}

/** Colours a status by what it means, whatever its exact wording. */
export function StatusPill({ status }: { status: string }) {
  const tone =
    /Verified|Closed|Active|Responded|Consistent|Completed|Decision Recorded|Reconciled/.test(
      status,
    )
      ? "success"
      : /Conditional|Requested|Pending|Review|Submitted|Resubmitted|Recommendation|Open|Invited|Escalated|Clarification|Replacement|Awaiting|Proposed|marked complete/.test(
            status,
          )
        ? "warning"
        : /Rejected|Restricted|Discrepancy|Missing/.test(status)
          ? "danger"
          : "neutral";
  return <Pill tone={tone}>{status}</Pill>;
}

export function DataTable({
  head,
  rows,
  empty = "No records yet.",
}: {
  head: string[];
  rows: React.ReactNode[][];
  empty?: string;
}) {
  return (
    <Panel className="overflow-x-auto">
      <table className="w-full min-w-[640px] text-left text-sm">
        <thead className="bg-muted/60 text-xs text-muted-foreground">
          <tr>
            {head.map((h) => (
              <th key={h} className="px-4 py-3 font-medium">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length ? (
            rows.map((r, i) => (
              <tr key={i} className="border-t border-border align-top">
                {r.map((c, j) => (
                  <td key={j} className="px-4 py-3">
                    {c}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={head.length} className="px-4 py-8 text-center text-muted-foreground">
                {empty}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </Panel>
  );
}

/** A name with its reference underneath, as the registers show them. */
export function NamedRef({ name, reference }: { name: string; reference: string }) {
  return (
    <span>
      <strong>{name}</strong>
      <br />
      <span className="font-mono text-[11px] text-muted-foreground">{reference}</span>
    </span>
  );
}

export function Loading() {
  return (
    <p className="py-10 text-center text-sm text-muted-foreground">Loading practice records…</p>
  );
}
