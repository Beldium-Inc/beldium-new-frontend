import * as React from "react";
import { FlaskConical } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

// Shared building blocks for the two finance hubs (the institutions' Finance
// Hub and the Finance Compliance desk), drawn to the Beldium sector style
// standard: tokens only, card-surface panels, one status pill.

export const money = (n: number | undefined) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n || 0);

export const num = (n: number | undefined) => new Intl.NumberFormat("en-US").format(n || 0);

export const today = () => new Date().toISOString().slice(0, 10);

type Tone = "neutral" | "info" | "success" | "warning" | "danger";

const TONES: Record<Tone, string> = {
  neutral: "bg-muted text-muted-foreground",
  info: "bg-brand-soft text-brand",
  success: "bg-success-soft text-success",
  warning: "bg-warning-soft text-warning",
  danger: "bg-danger-soft text-destructive",
};

/** One place decides a status colour, from the words both prototypes use. */
export function statusTone(value: string): Tone {
  if (
    /Fully verified|Verified|Complete|Accepted|Approved|Active|Paid|Ready|Low|Confirmed|Recorded|Resolved|Matched|Satisfactory|Reconciled|Closed|Completed/.test(
      value,
    )
  )
    return "success";
  if (
    /High|Expired|Missing|Rejected|Exception|Restricted|Suspended|Unacceptable|Not eligible|Declined|shortfall/.test(
      value,
    )
  )
    return "danger";
  if (
    /Pending|Conditional|Moderate|Elevated|Awaiting|Review|Under|Open|Required|Replacement|Requested|incomplete|Submitted|Draft/.test(
      value,
    )
  )
    return "warning";
  return "neutral";
}

export function Pill({ children, tone }: { children: React.ReactNode; tone?: Tone }) {
  const t = tone ?? (typeof children === "string" ? statusTone(children) : "neutral");
  return (
    <span
      className={cn(
        "inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-medium",
        TONES[t],
      )}
    >
      {children}
    </span>
  );
}

export function PracticeBanner({ children }: { children: React.ReactNode }) {
  return (
    <div
      role="note"
      className="flex gap-2.5 rounded-xl border border-warning/40 bg-warning/10 px-4 py-3 text-xs leading-relaxed text-foreground"
    >
      <FlaskConical className="mt-0.5 size-4 shrink-0" />
      <p>
        <span className="font-semibold">Practice data.</span> {children}
      </p>
    </div>
  );
}

export function Notice({
  children,
  tone = "neutral",
}: {
  children: React.ReactNode;
  tone?: "neutral" | "warning" | "danger";
}) {
  return (
    <div
      role={tone === "danger" ? "alert" : "note"}
      className={cn(
        "rounded-lg border px-4 py-3 text-sm",
        tone === "neutral" && "bg-muted/60",
        tone === "warning" && "border-warning/40 bg-warning/10",
        tone === "danger" && "border-destructive/40 bg-destructive/10",
      )}
    >
      {children}
    </div>
  );
}

export function Panel({
  title,
  description,
  actions,
  children,
  flush = false,
  className,
}: {
  title: React.ReactNode;
  description?: React.ReactNode;
  actions?: React.ReactNode;
  children?: React.ReactNode;
  /** Tables sit edge to edge; everything else gets padding. */
  flush?: boolean;
  className?: string;
}) {
  return (
    <section className={cn("card-surface overflow-hidden", className)}>
      <div className="flex flex-wrap items-start justify-between gap-3 border-b px-5 py-4">
        <div>
          <h2 className="text-sm font-semibold">{title}</h2>
          {description ? <p className="text-xs text-muted-foreground">{description}</p> : null}
        </div>
        {actions ? <div className="flex flex-wrap gap-2">{actions}</div> : null}
      </div>
      {children !== undefined ? (
        <div className={flush ? undefined : "px-5 py-4"}>{children}</div>
      ) : null}
    </section>
  );
}

export function StatTile({
  label,
  value,
  hint,
  icon: Icon,
  onClick,
}: {
  label: string;
  value: React.ReactNode;
  hint?: string;
  icon?: React.ComponentType<{ className?: string }>;
  onClick?: () => void;
}) {
  const body = (
    <>
      <div className="flex items-start justify-between gap-3">
        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
          {label}
        </p>
        {Icon ? (
          <span className="flex size-9 items-center justify-center rounded-lg bg-secondary text-secondary-foreground">
            <Icon className="size-4" />
          </span>
        ) : null}
      </div>
      <p className="mt-2 font-display text-2xl font-semibold">{value}</p>
      {hint ? <p className="mt-1 text-xs text-muted-foreground">{hint}</p> : null}
    </>
  );
  return onClick ? (
    <button
      type="button"
      onClick={onClick}
      className="card-surface px-5 py-4 text-left transition-colors hover:bg-muted/40"
    >
      {body}
    </button>
  ) : (
    <div className="card-surface px-5 py-4">{body}</div>
  );
}

export function StatGrid({ children }: { children: React.ReactNode }) {
  return <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{children}</div>;
}

/** Label and value pairs, in a grid. */
export function Facts({ items }: { items: Record<string, React.ReactNode> }) {
  return (
    <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
      {Object.entries(items).map(([k, v]) => (
        <div key={k}>
          <dt className="text-xs text-muted-foreground">{k}</dt>
          <dd className="text-sm font-medium break-words">{v === "" || v == null ? "—" : v}</dd>
        </div>
      ))}
    </dl>
  );
}

export function DataTable({
  heads,
  rows,
  empty = "Nothing to show.",
}: {
  heads: string[];
  rows: React.ReactNode[][];
  empty?: string;
}) {
  if (!rows.length) return <p className="px-5 py-6 text-sm text-muted-foreground">{empty}</p>;
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b text-left text-xs uppercase tracking-wide text-muted-foreground">
            {heads.map((h, i) => (
              <th key={`${h}-${i}`} className="px-4 py-3 font-medium">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-b last:border-0 align-top">
              {r.map((c, j) => (
                <td key={j} className="px-4 py-3">
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** A line in a list: title, muted sub text and actions on the right. */
export function Row({
  title,
  sub,
  children,
}: {
  title: React.ReactNode;
  sub?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-center gap-3 border-b py-3 last:border-0">
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium">{title}</p>
        {sub ? <p className="text-xs text-muted-foreground">{sub}</p> : null}
      </div>
      {children}
    </div>
  );
}

export function TabBar<T extends string>({
  items,
  value,
  onChange,
}: {
  items: readonly T[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div role="tablist" className="flex gap-1 overflow-x-auto rounded-xl border bg-card p-1">
      {items.map((t) => (
        <button
          key={t}
          role="tab"
          type="button"
          aria-selected={t === value}
          onClick={() => onChange(t)}
          className={cn(
            "whitespace-nowrap rounded-lg px-3 py-1.5 text-sm transition-colors",
            t === value
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:bg-muted hover:text-foreground",
          )}
        >
          {t}
        </button>
      ))}
    </div>
  );
}

export function Progress({ value }: { value: number }) {
  return (
    <div className="h-2 overflow-hidden rounded-full bg-muted">
      <div
        className="h-full rounded-full bg-primary"
        style={{ width: `${Math.max(0, Math.min(100, value))}%` }}
      />
    </div>
  );
}

// ---- Form dialogs --------------------------------------------------------

export type FieldSpec<K extends string = string> = {
  name: K;
  label: string;
  type?: "text" | "number" | "date" | "email" | "textarea" | "select" | "checkbox" | undefined;
  options?: readonly string[] | undefined;
  value?: string | number | boolean | undefined;
  optional?: boolean | undefined;
  wide?: boolean | undefined;
};

export type Values = Record<string, string>;

export type DialogSpec<K extends string = string> = {
  title: string;
  description?: string | undefined;
  body?: React.ReactNode;
  fields?: FieldSpec<K>[] | undefined;
  submitLabel?: string | undefined;
  /** Return an error message to keep the dialog open, or nothing to close it. */
  onSubmit?: ((values: Record<K, string>) => string | void) | undefined;
  /** Shown as a toast after a successful submit. */
  done?: string | undefined;
};

function initialValues(fields: FieldSpec[] = []): Values {
  return Object.fromEntries(
    fields.map((f) => [
      f.name,
      f.type === "checkbox" ? (f.value ? "yes" : "") : f.value == null ? "" : String(f.value),
    ]),
  );
}

export function FieldGrid({
  fields,
  values,
  onChange,
  idPrefix,
}: {
  fields: FieldSpec<string>[];
  values: Values;
  onChange: (name: string, value: string) => void;
  idPrefix: string;
}) {
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      {fields.map((f) => {
        const id = `${idPrefix}-${f.name}`;
        const v = values[f.name] ?? "";
        if (f.type === "checkbox")
          return (
            <div key={f.name} className="flex items-start gap-3 sm:col-span-2">
              <Checkbox
                id={id}
                checked={v === "yes"}
                onCheckedChange={(c) => onChange(f.name, c === true ? "yes" : "")}
              />
              <Label htmlFor={id} className="leading-relaxed">
                {f.label}
              </Label>
            </div>
          );
        return (
          <div
            key={f.name}
            className={cn("space-y-2", (f.type === "textarea" || f.wide) && "sm:col-span-2")}
          >
            <Label htmlFor={id}>
              {f.label}
              {f.optional ? " (optional)" : ""}
            </Label>
            {f.type === "select" ? (
              <Select value={v} onValueChange={(x) => onChange(f.name, x)}>
                <SelectTrigger id={id} className="h-auto min-h-10 w-full whitespace-normal">
                  <SelectValue placeholder="Select…" />
                </SelectTrigger>
                <SelectContent>
                  {(f.options ?? []).map((o) => (
                    <SelectItem key={o} value={o}>
                      {o}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            ) : f.type === "textarea" ? (
              <Textarea
                id={id}
                value={v}
                onChange={(e) => onChange(f.name, e.target.value)}
                className="min-h-20"
              />
            ) : (
              <Input
                id={id}
                type={f.type ?? "text"}
                value={v}
                min={f.type === "number" ? 0 : undefined}
                step={f.type === "number" ? "any" : undefined}
                onChange={(e) => onChange(f.name, e.target.value)}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

/** Missing required answers, by label. */
export function missingFields(fields: FieldSpec<string>[], values: Values): string[] {
  return fields
    .filter((f) => !f.optional && !String(values[f.name] ?? "").trim())
    .map((f) => f.label);
}

/**
 * One dialog per page, opened with a spec. Pages keep their rules in the
 * spec's onSubmit, the way the prototypes kept them in their handlers.
 */
export function useFormDialog() {
  const [spec, setSpec] = React.useState<DialogSpec | null>(null);
  const [values, setValues] = React.useState<Values>({});
  const [error, setError] = React.useState("");

  const open = React.useCallback(<const K extends string>(s: DialogSpec<K>) => {
    setSpec(s as unknown as DialogSpec);
    setValues(initialValues(s.fields as FieldSpec[] | undefined));
    setError("");
  }, []);

  const close = () => setSpec(null);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!spec?.onSubmit) return close();
    const missing = missingFields(spec.fields ?? [], values);
    if (missing.length) {
      setError(`Answer ${missing.join(", ")}.`);
      return;
    }
    const err = spec.onSubmit(values);
    if (err) {
      setError(err);
      return;
    }
    if (spec.done) toast.success(spec.done);
    close();
  };

  const element = (
    <Dialog open={spec !== null} onOpenChange={(o) => (o ? null : close())}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        {spec ? (
          <form onSubmit={submit} className="space-y-5">
            <DialogHeader>
              <DialogTitle>{spec.title}</DialogTitle>
              {spec.description ? <DialogDescription>{spec.description}</DialogDescription> : null}
            </DialogHeader>
            {spec.body}
            {spec.fields?.length ? (
              <FieldGrid
                fields={spec.fields}
                values={values}
                idPrefix="dlg"
                onChange={(n, v) => setValues((prev) => ({ ...prev, [n]: v }))}
              />
            ) : null}
            {error ? <p className="text-xs text-destructive">{error}</p> : null}
            <DialogFooter>
              <Button type="button" variant="outline" onClick={close}>
                {spec.onSubmit ? "Cancel" : "Close"}
              </Button>
              {spec.onSubmit ? <Button type="submit">{spec.submitLabel ?? "Save"}</Button> : null}
            </DialogFooter>
          </form>
        ) : null}
      </DialogContent>
    </Dialog>
  );

  return { element, open };
}

/** A toast for a refused action, with the rule's own words. */
export function refuse(message: string) {
  toast.error(message);
}

export function downloadText(name: string, content: string, type = "text/plain") {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  URL.revokeObjectURL(url);
}

export function toCsv(rows: (string | number)[][]) {
  return rows.map((r) => r.map((v) => `"${String(v).replaceAll('"', '""')}"`).join(",")).join("\n");
}
