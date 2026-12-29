import { Link } from "@tanstack/react-router";
import * as React from "react";
import { FlaskConical } from "lucide-react";
import { toast } from "sonner";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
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
import type { Result } from "./store";

// Marketplace Compliance Hub screens built on the sector style standard
// (beldium-sectors/style-standard.md): card-surface panels, token colours,
// one statusTone for every status pill. Same parts as the manufacturing and
// insurance compliance desks.

/** Shown on every Marketplace Compliance page, so nobody takes practice data for a live record. */
export function PracticeBanner({ children }: { children?: React.ReactNode }) {
  return (
    <div
      role="note"
      className="flex items-start gap-2.5 rounded-xl border border-warning/40 bg-warning/10 px-4 py-3 text-xs leading-relaxed text-foreground"
    >
      <FlaskConical className="mt-0.5 size-4 shrink-0" />
      <p>
        <span className="font-semibold">Practice data.</span>{" "}
        {children ??
          "The Marketplace Compliance service is not live yet. These buyer institutions, banks and professionals are fictional and held in this browser on this site only. No buyer is approved, no purchasing capacity is real, no money moves, nothing is emailed and no bank is contacted."}
      </p>
    </div>
  );
}

export function Panel({
  title,
  description,
  actions,
  children,
  className,
  bodyClassName,
}: {
  title?: React.ReactNode;
  description?: React.ReactNode;
  actions?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
  bodyClassName?: string;
}) {
  return (
    <section className={cn("card-surface overflow-hidden", className)}>
      {(title || actions) && (
        <header className="flex flex-wrap items-start justify-between gap-3 border-b border-border px-5 py-4">
          <div>
            {title && <h3 className="text-sm font-semibold tracking-tight">{title}</h3>}
            {description && (
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{description}</p>
            )}
          </div>
          {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
        </header>
      )}
      <div className={cn("px-5 py-4", bodyClassName)}>{children}</div>
    </section>
  );
}

export function Stat({
  label,
  value,
  hint,
  to,
  search,
}: {
  label: string;
  value: React.ReactNode;
  hint?: string;
  to?: string;
  search?: Record<string, string>;
}) {
  const body = (
    <>
      <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{label}</p>
      <p className="mt-2 font-display text-2xl font-semibold">{value}</p>
      {hint && <p className="mt-1 text-xs text-muted-foreground">{hint}</p>}
    </>
  );
  if (!to) return <div className="card-surface px-5 py-4">{body}</div>;
  return (
    <Link
      to={to}
      {...(search ? { search } : {})}
      className="card-surface block px-5 py-4 transition-colors hover:border-primary/40"
    >
      {body}
    </Link>
  );
}

export type Tone = "neutral" | "info" | "success" | "warning" | "danger";

const TONE_CLASSES: Record<Tone, string> = {
  neutral: "bg-secondary text-secondary-foreground border-border",
  info: "bg-accent text-accent-foreground border-transparent",
  success: "bg-success-soft text-success border-transparent",
  warning: "bg-warning-soft text-warning border-transparent",
  danger: "bg-danger-soft text-destructive border-transparent",
};

/** One mapping from any Marketplace Compliance status word to a pill tone. */
export function statusTone(status: string): Tone {
  const s = status.toLowerCase();
  if (/declined|suspended|revoked|restricted|expired|denied|blocked|incomplete/.test(s))
    return "danger";
  if (
    /^approved|activated|^active|financially ready|committed|settled|completed|finding recorded|response received|entitlement active/.test(
      s,
    )
  )
    return "success";
  if (/pending|required|draft|^open|reserved|referred|review/.test(s)) return "warning";
  if (/submitted|progress|assigned|accepted|issued|recorded|released|verification/.test(s))
    return "info";
  return "neutral";
}

export function StatusPill({ status, className }: { status: string; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-xs font-medium",
        TONE_CLASSES[statusTone(status)],
        className,
      )}
    >
      {status}
    </span>
  );
}

/** Label and value pairs in a responsive grid. */
export function Definitions({ items }: { items: [string, React.ReactNode][] }) {
  return (
    <dl className="grid gap-x-6 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map(([label, value]) => (
        <div key={label}>
          <dt className="text-xs text-muted-foreground">{label}</dt>
          <dd className="mt-0.5 text-sm font-medium break-words">{value || "Not supplied"}</dd>
        </div>
      ))}
    </dl>
  );
}

export function DataTable({
  headers,
  rows,
  empty = "No matching records.",
}: {
  headers: string[];
  rows: React.ReactNode[][];
  empty?: string | undefined;
}) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border text-left text-xs uppercase tracking-wide text-muted-foreground">
            {headers.map((h, i) => (
              <th key={`${h}-${i}`} className="px-4 py-2.5 font-medium">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-b border-border last:border-0">
              {row.map((cell, j) => (
                <td key={j} className="px-4 py-3 align-top">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {rows.length === 0 && <p className="px-4 py-6 text-sm text-muted-foreground">{empty}</p>}
    </div>
  );
}

/** Sub-section tabs kept in the URL as ?tab=. */
export function TabBar({
  to,
  tabs,
  active,
}: {
  to: string;
  tabs: readonly string[];
  active: string;
}) {
  return (
    <div
      role="tablist"
      className="flex gap-1 overflow-x-auto rounded-xl border border-border bg-card p-1"
    >
      {tabs.map((t) => (
        <Link
          key={t}
          to={to}
          search={{ tab: t }}
          role="tab"
          aria-selected={t === active}
          className={cn(
            "whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-medium transition-colors",
            t === active
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:bg-secondary hover:text-foreground",
          )}
        >
          {t}
        </Link>
      ))}
    </div>
  );
}

/** A row of stage chips, done up to the current stage. */
export function StageProgress({ stages, current }: { stages: readonly string[]; current: string }) {
  const at = stages.indexOf(current);
  return (
    <ol className="flex flex-wrap gap-1.5">
      {stages.map((s, i) => (
        <li
          key={s}
          className={cn(
            "rounded-full border px-2.5 py-0.5 text-xs",
            i <= at
              ? "border-transparent bg-primary text-primary-foreground"
              : "border-border bg-card text-muted-foreground",
          )}
        >
          {s}
        </li>
      ))}
    </ol>
  );
}

/** Shows the outcome of a practice action. Returns true when it went through. */
export function report(result: Result): boolean {
  if (result.ok) toast.success(result.message);
  else toast.error(result.error);
  return result.ok;
}

export function PageTitle({
  title,
  subtitle,
  actions,
}: {
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div>
        <h2 className="font-display text-xl font-semibold">{title}</h2>
        {subtitle && <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  );
}

// ---------------------------------------------------------------------------
// A small form dialog: fields, a submit that returns a Result, and errors shown
// as a toast so the dialog stays open on a refusal.

export type DialogField =
  | { kind: "text" | "number" | "date"; key: string; label: string; initial?: string }
  | { kind: "textarea"; key: string; label: string; initial?: string }
  | { kind: "select"; key: string; label: string; options: string[]; initial?: string }
  | { kind: "check"; key: string; label: string }
  | { kind: "multi"; key: string; label: string; options: string[] };

export function ActionDialog({
  trigger,
  title,
  description,
  fields,
  submitLabel = "Save",
  onSubmit,
  disabled,
  variant = "default",
  stepUp = false,
}: {
  trigger: string;
  title: string;
  description?: string;
  fields: DialogField[];
  submitLabel?: string;
  onSubmit: (
    values: Record<string, string>,
    multi: Record<string, string[]>,
    stepUp: boolean,
  ) => Result;
  disabled?: boolean;
  variant?: "default" | "outline" | "destructive";
  /** Privileged action: ask for the simulated step-up before it runs. */
  stepUp?: boolean;
}) {
  const [open, setOpen] = React.useState(false);
  const [confirming, setConfirming] = React.useState(false);
  const initial = React.useCallback(
    () =>
      Object.fromEntries(
        fields.map((f) => [
          f.key,
          "initial" in f && f.initial !== undefined
            ? f.initial
            : f.kind === "select"
              ? (f.options[0] ?? "")
              : "",
        ]),
      ),
    [fields],
  );
  const [values, setValues] = React.useState<Record<string, string>>(initial);
  const [multi, setMulti] = React.useState<Record<string, string[]>>({});
  const set = (k: string, v: string) => setValues((p) => ({ ...p, [k]: v }));

  return (
    <>
      <Button
        size="sm"
        variant={variant}
        disabled={disabled}
        onClick={() => {
          setValues(initial());
          setMulti({});
          setOpen(true);
        }}
      >
        {trigger}
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>{title}</DialogTitle>
            {description && <DialogDescription>{description}</DialogDescription>}
          </DialogHeader>
          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              if (stepUp) setConfirming(true);
              else if (report(onSubmit(values, multi, false))) setOpen(false);
            }}
          >
            {fields.map((f) => {
              const id = `mkt-dlg-${f.key}`;
              if (f.kind === "check")
                return (
                  <div key={f.key} className="flex items-start gap-3">
                    <Checkbox
                      id={id}
                      checked={values[f.key] === "yes"}
                      onCheckedChange={(v) => set(f.key, v === true ? "yes" : "")}
                    />
                    <Label htmlFor={id} className="leading-relaxed">
                      {f.label}
                    </Label>
                  </div>
                );
              if (f.kind === "multi")
                return (
                  <fieldset key={f.key} className="space-y-2">
                    <legend className="text-sm font-medium">{f.label}</legend>
                    {f.options.map((o) => {
                      const checked = (multi[f.key] ?? []).includes(o);
                      return (
                        <div key={o} className="flex items-center gap-3">
                          <Checkbox
                            id={`${id}-${o}`}
                            checked={checked}
                            onCheckedChange={(v) =>
                              setMulti((p) => ({
                                ...p,
                                [f.key]:
                                  v === true
                                    ? [...(p[f.key] ?? []), o]
                                    : (p[f.key] ?? []).filter((x) => x !== o),
                              }))
                            }
                          />
                          <Label htmlFor={`${id}-${o}`} className="font-normal">
                            {o}
                          </Label>
                        </div>
                      );
                    })}
                  </fieldset>
                );
              return (
                <div key={f.key} className="space-y-2">
                  <Label htmlFor={id}>{f.label}</Label>
                  {f.kind === "textarea" ? (
                    <Textarea
                      id={id}
                      value={values[f.key] ?? ""}
                      onChange={(e) => set(f.key, e.target.value)}
                    />
                  ) : f.kind === "select" ? (
                    <Select value={values[f.key] ?? ""} onValueChange={(v) => set(f.key, v)}>
                      <SelectTrigger id={id}>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {f.options.map((o) => (
                          <SelectItem key={o} value={o}>
                            {o}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  ) : (
                    <Input
                      id={id}
                      type={f.kind}
                      value={values[f.key] ?? ""}
                      onChange={(e) => set(f.key, e.target.value)}
                    />
                  )}
                </div>
              );
            })}
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">{submitLabel}</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
      <StepUpConfirm
        open={confirming}
        onOpenChange={setConfirming}
        action={title}
        onConfirm={() => {
          setConfirming(false);
          if (report(onSubmit(values, multi, true))) setOpen(false);
        }}
      />
    </>
  );
}

/**
 * The simulated step-up. The prototype asked for a typed demo code here; the
 * live service will ask the shared identity provider for a fresh sign-in check
 * before every privileged decision.
 */
export function StepUpConfirm({
  open,
  onOpenChange,
  action,
  onConfirm,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  action: string;
  onConfirm: () => void;
}) {
  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Simulated step-up</AlertDialogTitle>
          <AlertDialogDescription>
            {action} is a privileged action. In the live service you will confirm your identity
            again with the Beldium sign-in before it runs. This is a simulated step-up on practice
            data: nothing is checked and no code is sent.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={onConfirm}>Confirm simulated step-up</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

/** A practice-only picker for the professional the signed-in person works as. */
export function WorkingAs({
  value,
  options,
  onChange,
  note,
}: {
  value: string;
  options: readonly { value: string; label: string; disabled?: string | undefined }[];
  onChange: (v: string) => void;
  note: string;
}) {
  return (
    <div className="card-surface flex flex-wrap items-center gap-3 px-5 py-3">
      <Label
        htmlFor="mkt-working-as"
        className="text-xs font-medium uppercase tracking-wider text-muted-foreground"
      >
        Working as
      </Label>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger id="mkt-working-as" className="h-9 w-full sm:w-[28rem]">
          <SelectValue placeholder="Pick a practice person" />
        </SelectTrigger>
        <SelectContent>
          {options.map((o) => (
            <SelectItem key={o.value} value={o.value} disabled={Boolean(o.disabled)}>
              {o.label}
              {o.disabled ? ` (unavailable: ${o.disabled})` : ""}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <p className="text-xs text-muted-foreground">{note}</p>
    </div>
  );
}

/** A plain notice inside a page, neutral or as a warning. */
export function Notice({
  children,
  tone = "neutral",
}: {
  children: React.ReactNode;
  tone?: "neutral" | "danger";
}) {
  return (
    <div
      className={cn(
        "rounded-lg border px-4 py-3 text-sm leading-relaxed",
        tone === "danger" ? "border-destructive/40 bg-destructive/10" : "bg-muted/60",
      )}
    >
      {children}
    </div>
  );
}

/** Practice activity, newest first (prototype events()). */
export function ActivityList({
  events,
  roster,
  empty = "No activity recorded for this workspace.",
}: {
  events: readonly {
    eventId: string;
    type: string;
    recordId: string;
    timestamp: string;
    actor?: string;
  }[];
  roster: Record<string, readonly [string, string, string]>;
  empty?: string;
}) {
  if (!events.length) return <p className="text-sm text-muted-foreground">{empty}</p>;
  return (
    <ul className="divide-y divide-border">
      {events.map((x) => (
        <li key={x.eventId} className="py-3 first:pt-0 last:pb-0">
          <p className="text-sm font-medium">{x.type.replaceAll(".", " ")}</p>
          <p className="mt-0.5 text-xs text-muted-foreground">
            {x.recordId} · {new Date(x.timestamp).toLocaleString("en-GB")}
            {x.actor && roster[x.actor] ? ` · ${roster[x.actor]![0]}` : ""}
          </p>
        </li>
      ))}
    </ul>
  );
}
