import * as React from "react";
import { FlaskConical } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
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
import { StatusPill } from "@/verticals/warehousing/compliance-ui";
import {
  facilityName,
  formatTime,
  type Application,
  type FormField,
  type PracticeDb,
  type Values,
} from "./data";
import { attempt } from "./attempt";
import { respondToRequest } from "./store";

// Form pieces and shared record lists for the warehousing practice screens,
// built on the app's own inputs and the warehousing theme (compliance-ui.tsx).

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
          "These records are held in this browser on this site only, until the warehousing API stores them. Nothing here is sent to Beldium or seen by a reviewer elsewhere."}
      </p>
    </div>
  );
}

/** A grid of labelled inputs for a list of form fields. */
export function FormFields({
  fields,
  values,
  onChange,
  prefix = "field",
  readOnly = [],
}: {
  fields: FormField[];
  values: Values;
  onChange: (key: string, value: string) => void;
  prefix?: string;
  readOnly?: string[];
}) {
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      {fields.map((field) => {
        const id = `${prefix}-${field.key}`;
        const value = values[field.key] ?? "";
        if (field.type === "checkbox") {
          return (
            <div key={field.key} className="flex items-start gap-3 sm:col-span-2">
              <Checkbox
                id={id}
                checked={value === "yes"}
                onCheckedChange={(v) => onChange(field.key, v === true ? "yes" : "")}
              />
              <Label htmlFor={id} className="leading-relaxed">
                {field.label}
              </Label>
            </div>
          );
        }
        return (
          <div
            key={field.key}
            className={field.type === "textarea" ? "space-y-2 sm:col-span-2" : "space-y-2"}
          >
            <Label htmlFor={id}>
              {field.label}
              {field.optional ? " (optional)" : " *"}
            </Label>
            {field.options ? (
              <Select value={value} onValueChange={(v) => onChange(field.key, v)}>
                <SelectTrigger id={id} className="h-auto min-h-10 w-full whitespace-normal">
                  <SelectValue placeholder="Select…" />
                </SelectTrigger>
                <SelectContent>
                  {field.options.map((option) => (
                    <SelectItem key={option} value={option}>
                      {option}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            ) : field.type === "textarea" ? (
              <Textarea
                id={id}
                value={value}
                onChange={(e) => onChange(field.key, e.target.value)}
                className="min-h-24"
              />
            ) : (
              <Input
                id={id}
                type={field.type ?? "text"}
                value={value}
                onChange={(e) => onChange(field.key, e.target.value)}
                readOnly={readOnly.includes(field.key)}
                min={field.type === "number" ? 0 : undefined}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

export function ErrorList({ title, errors }: { title: string; errors: string[] }) {
  if (!errors.length) return null;
  return (
    <div
      role="alert"
      className="rounded-xl border border-danger/40 bg-danger/10 p-4 text-sm text-danger-foreground"
    >
      <p className="font-medium">{title}</p>
      <ul className="mt-2 list-inside list-disc space-y-0.5">
        {errors.map((error, i) => (
          <li key={`${i}-${error}`}>{error}</li>
        ))}
      </ul>
    </div>
  );
}

/** A small labelled value for record summaries. */
export function Detail({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="min-w-0">
      <dt className="text-xs text-muted-foreground">{label}</dt>
      <dd className="break-words text-sm">{value || "Not provided"}</dd>
    </div>
  );
}

/**
 * Information requests on one application. The operator answers each with a
 * response and a revised evidence reference; reviewers only read them here.
 */
export function RequestList({
  db,
  app,
  reviewer = false,
  actor = "",
}: {
  db: PracticeDb;
  app: Application;
  reviewer?: boolean;
  actor?: string;
}) {
  const [answers, setAnswers] = React.useState<
    Record<string, { response: string; reference: string }>
  >({});
  const requests = db.requests.filter((r) => r.applicationId === app.id);
  if (!requests.length)
    return (
      <p className="text-sm text-muted-foreground">No information requests for this application.</p>
    );

  return (
    <div className="space-y-4">
      {requests.map((r) => {
        const answer = answers[r.id] ?? { response: "", reference: "" };
        const set = (patch: Partial<typeof answer>) =>
          setAnswers((s) => ({ ...s, [r.id]: { ...answer, ...patch } }));
        return (
          <section key={r.id} className="rounded-xl border border-border p-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <h3 className="font-semibold text-primary">{r.category}</h3>
              <StatusPill tone={r.response ? "success" : "warning"}>
                {r.response ? "Responded · new evidence version" : "Information requested"}
              </StatusPill>
            </div>
            <p className="mt-2 text-sm">{r.question}</p>
            <p className="mt-2 text-xs text-muted-foreground">
              {r.officer} · {formatTime(r.timestamp)} · {facilityName(app, r.facilityId)}
            </p>
            {r.response ? (
              <div className="mt-3 border-t border-border pt-3">
                <p className="text-sm">{r.response}</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Response recorded {formatTime(r.respondedAt)} · Evidence {r.evidenceId}
                </p>
              </div>
            ) : !reviewer ? (
              <form
                className="mt-3 space-y-3"
                onSubmit={(e) => {
                  e.preventDefault();
                  attempt(
                    () => respondToRequest(r.id, answer.response, answer.reference, actor),
                    "Response resubmitted; earlier evidence and findings preserved",
                  );
                }}
              >
                <div className="space-y-2">
                  <Label htmlFor={`${r.id}-response`}>Applicant response</Label>
                  <Textarea
                    id={`${r.id}-response`}
                    required
                    minLength={12}
                    value={answer.response}
                    onChange={(e) => set({ response: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor={`${r.id}-reference`}>Revised evidence reference</Label>
                  <Input
                    id={`${r.id}-reference`}
                    required
                    value={answer.reference}
                    onChange={(e) => set({ reference: e.target.value })}
                  />
                </div>
                <Button type="submit" size="sm">
                  Submit revised evidence response
                </Button>
              </form>
            ) : null}
          </section>
        );
      })}
    </div>
  );
}

/** Every decision and senior recommendation recorded on one application. */
export function DecisionHistory({ db, app }: { db: PracticeDb; app: Application }) {
  const decisions = db.decisions.filter((d) => d.applicationId === app.id);
  if (!decisions.length)
    return <p className="text-sm text-muted-foreground">No decision recorded.</p>;
  return (
    <div className="space-y-4">
      {decisions.map((d) => (
        <article key={d.id} className="border-l-2 border-brand/40 pl-4">
          <p className="font-semibold text-primary">
            {d.recommendation ? "Senior recommendation: " : ""}
            {d.decision} · {d.facilityId ? facilityName(app, d.facilityId) : "Organization only"}
          </p>
          <p className="mt-1 text-sm">{d.findings}</p>
          {d.conditions ? (
            <p className="mt-1 text-sm">Conditions / corrective actions: {d.conditions}</p>
          ) : null}
          {d.restriction ? (
            <p className="mt-1 text-sm">Restriction scope and reason: {d.restriction}</p>
          ) : null}
          <p className="mt-2 text-xs text-muted-foreground">
            {d.officer} · {formatTime(d.timestamp)} · Scope: {d.scope} · Next review:{" "}
            {d.nextReview || "Not scheduled"}
          </p>
        </article>
      ))}
    </div>
  );
}
