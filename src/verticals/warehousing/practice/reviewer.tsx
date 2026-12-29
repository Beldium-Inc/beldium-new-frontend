import * as React from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, Save } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { Panel } from "@/shared/sectors/warehousing/compliance-ui";
import {
  EXAMPLE_VALUES,
  INVITATIONS,
  OFFICER_FIELDS,
  OFFICER_STEPS,
  labelFor,
  missingFields,
  type Reviewer,
  type Values,
} from "@/shared/sectors/warehousing/practice/data";
import {
  activateInvitation,
  saveReviewerOnboarding,
  setActiveReviewer,
} from "@/shared/sectors/warehousing/practice/store";
import { useReviewer, type ReviewerContext } from "./use-reviewer";
import {
  Detail,
  ErrorList,
  FormFields,
  PracticeBanner,
} from "@/shared/sectors/warehousing/practice/ui";

/** Which reviewer profile is acting, its authority, and a way to switch. */
export function ReviewerBar({ db, reviewer }: ReviewerContext) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-secondary/60 px-4 py-3 text-sm">
      <div className="min-w-0">
        <p className="font-medium text-foreground">
          {reviewer ? `${reviewer.name} · ${reviewer.role}` : "No reviewer profile"}
        </p>
        <p className="text-xs text-muted-foreground">
          {!reviewer
            ? "Activate an invited reviewer profile to review."
            : !reviewer.onboarded
              ? "Finish reviewer onboarding before reviewing."
              : reviewer.seniorRequired
                ? "Recommendations require senior approval"
                : "Decisions within assigned authority"}
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {db.reviewers.length > 1 ? (
          <Select value={db.activeReviewer} onValueChange={setActiveReviewer}>
            <SelectTrigger className="h-9 w-64" aria-label="Act as reviewer profile">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {db.reviewers.map((r) => (
                <SelectItem key={r.email} value={r.email}>
                  {r.name} · {r.role}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        ) : null}
        {reviewer && !reviewer.onboarded ? (
          <Button asChild size="sm">
            <Link to="/warehousing/partner/reviewer-onboarding">Finish onboarding</Link>
          </Button>
        ) : null}
        <Button asChild size="sm" variant="outline">
          <Link to="/warehousing/partner/activate">Activate invited profile</Link>
        </Button>
      </div>
    </div>
  );
}

/**
 * Activate an administrator-issued reviewer invitation: the invitation code
 * and its assigned email, then phone, job title and employer, and acceptance of
 * the assigned identity, sector, scope and supervisor.
 */
export function ActivateReviewer() {
  const navigate = useNavigate();
  const [values, setValues] = React.useState<Values>({});
  const [error, setError] = React.useState("");
  const change = (key: string, value: string) => setValues((v) => ({ ...v, [key]: value }));

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    try {
      activateInvitation(values["code"] ?? "", values["email"] ?? "", values);
      toast.success("Reviewer profile activated");
      navigate({ to: "/warehousing/partner/reviewer-onboarding" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to activate.");
    }
  }

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <PracticeBanner>
        Your Beldium sign in is real. The reviewer role, supervisor and verification scope an
        invitation sets are practice data until the API issues invitations with them. No invitation
        emails are sent.
      </PracticeBanner>
      <Panel
        title="Activate your warehousing compliance profile"
        description="Authorized access for independent verification of warehouse operators, facilities and applicable requirements."
      >
        <form onSubmit={submit} className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="invitation-code">Invitation code</Label>
              <Input
                id="invitation-code"
                required
                value={values["code"] ?? ""}
                onChange={(e) => change("code", e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="invitation-email">Assigned work email</Label>
              <Input
                id="invitation-email"
                type="email"
                required
                value={values["email"] ?? ""}
                onChange={(e) => change("email", e.target.value)}
              />
            </div>
          </div>
          <FormFields
            values={values}
            onChange={change}
            fields={[
              { key: "phone", label: "Phone number", type: "tel" },
              { key: "jobTitle", label: "Job title" },
              { key: "employer", label: "Beldium team or authorized verification organization" },
              {
                key: "acknowledgment",
                label: "I accept my invitation's assigned identity, sector, scope and supervisor",
                type: "checkbox",
              },
            ]}
          />
          {error ? (
            <p
              role="alert"
              className="rounded-xl border border-destructive/40 bg-destructive/10 p-3 text-sm text-foreground"
            >
              {error}
            </p>
          ) : null}
          <Button type="submit" className="w-full">
            Validate and activate invitation
            <ArrowRight />
          </Button>
        </form>
      </Panel>
      <Panel title="Practice invitations" description="As an administrator would issue them.">
        <div className="space-y-4 text-xs leading-relaxed">
          {INVITATIONS.map((i) => (
            <div key={i.code} className="break-words rounded-xl bg-muted/60 p-3">
              <p className="font-medium text-foreground">
                {i.role} · {i.name}
              </p>
              <p>
                {i.email} · <span className="font-mono">{i.code}</span>
              </p>
              <p>Sector: Mineral warehousing · Supervisor: {i.supervisor}</p>
              <p>Scope: {i.scope.join(", ")}</p>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  );
}

const SCOPE_STEPS = [1, 2, 5];

/**
 * Six-step reviewer onboarding: professional identity, assigned role,
 * verification scope, competence, protocols, then review and activate.
 */
export function ReviewerOnboarding() {
  const navigate = useNavigate();
  const ctx = useReviewer();
  const [errors, setErrors] = React.useState<string[]>([]);

  if (!ctx) return <p className="text-sm text-muted-foreground">Loading…</p>;
  const { reviewer } = ctx;
  if (!reviewer) {
    return (
      <Panel title="No reviewer profile">
        <p className="text-sm text-muted-foreground">Activate an invited reviewer profile first.</p>
        <Button asChild className="mt-4">
          <Link to="/warehousing/partner/activate">Activate invited profile</Link>
        </Button>
      </Panel>
    );
  }

  const step = reviewer.step;
  const values: Values = {
    name: reviewer.name,
    email: reviewer.email,
    phone: reviewer.phone,
    personnel: reviewer.personnelRef,
    ...reviewer.values,
  };
  const fields = OFFICER_FIELDS[step] ?? [];
  const last = step === OFFICER_STEPS.length - 1;
  const email = reviewer.email;
  const save = (v: Values, s = step) => saveReviewerOnboarding(email, s, v);

  function next() {
    const gaps = missingFields(fields, values);
    if (gaps.length) return setErrors(gaps);
    setErrors([]);
    if (!last) return save(values, step + 1);
    const all = OFFICER_FIELDS.flatMap((f) => missingFields(f, values));
    if (all.length) return setErrors(all);
    try {
      saveReviewerOnboarding(email, step, values, true);
      toast.success("Compliance onboarding completed");
      navigate({ to: "/warehousing/partner/verification" });
    } catch (e) {
      setErrors([e instanceof Error ? e.message : "Unable to complete"]);
    }
  }

  if (reviewer.onboarded) {
    return (
      <Panel title="Onboarding complete" description={`${reviewer.name} · ${reviewer.role}`}>
        <p className="text-sm text-muted-foreground">
          This reviewer profile is active within its assigned scope.
        </p>
        <Button asChild className="mt-4">
          <Link to="/warehousing/partner/verification">Open the verification engine</Link>
        </Button>
      </Panel>
    );
  }

  return (
    <div className="space-y-6">
      <PracticeBanner />
      <div className="grid gap-6 lg:grid-cols-[250px_1fr]">
        <aside className="space-y-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-brand">
              Compliance onboarding
            </p>
            <h2 className="mt-1 font-display text-lg font-semibold text-primary">
              Your verification responsibilities
            </h2>
          </div>
          <Progress value={((step + 1) / OFFICER_STEPS.length) * 100} />
          <nav className="flex gap-2 overflow-x-auto lg:flex-col">
            {OFFICER_STEPS.map((label, i) => (
              <button
                key={label}
                type="button"
                onClick={() => {
                  save(values, i);
                  setErrors([]);
                }}
                className={cn(
                  "flex shrink-0 items-center gap-2 rounded-xl px-3 py-2.5 text-left text-sm transition-colors",
                  i === step
                    ? "bg-secondary text-secondary-foreground"
                    : "text-muted-foreground hover:bg-muted",
                )}
              >
                <span className="flex size-6 shrink-0 items-center justify-center rounded-full border border-current text-xs">
                  {i < step ? <Check className="size-3" /> : i + 1}
                </span>
                {label}
              </button>
            ))}
          </nav>
        </aside>

        <Panel
          title={OFFICER_STEPS[step] ?? ""}
          description={`Step ${step + 1} of ${OFFICER_STEPS.length}`}
          actions={
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                save(values);
                toast.success("Draft saved on this browser");
              }}
            >
              <Save />
              Save draft
            </Button>
          }
        >
          <div className="space-y-6">
            {SCOPE_STEPS.includes(step) ? (
              <section className="border-y border-border py-4">
                <p className="font-semibold text-primary">{reviewer.role}</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Supervisor: {reviewer.supervisor}
                </p>
                <p className="mt-1 text-sm">Assigned sector: Mineral warehousing</p>
                <ul className="mt-3 space-y-1.5 text-sm">
                  {reviewer.scope.map((c) => (
                    <li key={c} className="flex gap-2">
                      <Check className="size-4 text-brand" />
                      {c}
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-xs text-muted-foreground">
                  {reviewer.seniorRequired
                    ? "Final decisions require senior review. Your findings are recommendations."
                    : "Final decisions permitted within assigned scope."}
                </p>
              </section>
            ) : null}

            {last ? (
              <dl className="grid gap-3 border-b border-border pb-5 sm:grid-cols-2">
                {Object.entries(values)
                  .filter(([k]) => k !== "activate")
                  .map(([k, v]) => (
                    <Detail key={k} label={labelFor(k)} value={v === "yes" ? "Acknowledged" : v} />
                  ))}
              </dl>
            ) : null}

            <FormFields
              fields={fields}
              values={values}
              onChange={(k, v) => save({ ...values, [k]: v })}
              readOnly={["name", "email", "personnel"]}
            />
            {fields.some((f) => f.type !== "checkbox") ? (
              <Button
                variant="link"
                className="px-0"
                onClick={() =>
                  save({
                    ...values,
                    ...Object.fromEntries(
                      fields
                        .filter((f) => f.type !== "checkbox" && !values[f.key])
                        .map((f) => [f.key, EXAMPLE_VALUES[f.key] ?? "Declared"]),
                    ),
                  })
                }
              >
                Use example declarations
              </Button>
            ) : null}

            <ErrorList title="Missing requirements" errors={errors} />

            <div className="flex justify-between gap-3 border-t border-border pt-5">
              <Button
                variant="outline"
                disabled={step === 0}
                onClick={() => {
                  save(values, step - 1);
                  setErrors([]);
                }}
              >
                <ArrowLeft />
                Back
              </Button>
              <Button onClick={next}>
                {last ? "Complete activation" : "Continue"}
                <ArrowRight />
              </Button>
            </div>
          </div>
        </Panel>
      </div>
    </div>
  );
}

/** A reviewer who has not finished onboarding sees this instead of the engine. */
export function NeedsOnboarding({ reviewer }: { reviewer: Reviewer | null }) {
  return (
    <Panel title={reviewer ? "Finish reviewer onboarding" : "Activate a reviewer profile"}>
      <p className="text-sm text-muted-foreground">
        {reviewer
          ? `${reviewer.name} has not completed onboarding, so cannot review within ${reviewer.role} scope yet.`
          : "Reviews are recorded under an invited reviewer profile with an assigned scope."}
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        {reviewer ? (
          <Button asChild>
            <Link to="/warehousing/partner/reviewer-onboarding">Finish onboarding</Link>
          </Button>
        ) : null}
        <Button asChild variant="outline">
          <Link to="/warehousing/partner/activate">Activate invited profile</Link>
        </Button>
      </div>
    </Panel>
  );
}
