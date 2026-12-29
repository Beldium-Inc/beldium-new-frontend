import * as React from "react";
import { Check } from "lucide-react";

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
import { cn } from "@/lib/utils";
import {
  DECLARATIONS,
  docRequirements,
  missingInStep,
  permittedRoles,
  stepsFor,
  submissionGaps,
  type AppField,
  type InsuranceRole,
} from "@/shared/sectors/insurance/domain";
import {
  discardApplication,
  saveApplication,
  startApplication,
  submitApplication,
  useApplication,
} from "@/shared/sectors/insurance/store";
import {
  ActionDialog,
  DataTable,
  Definitions,
  PageTitle,
  Panel,
  StatusPill,
  report,
} from "@/shared/sectors/insurance/ui";

// The institution's own application, ported from the Insurance Hub v5
// prototype (dist/onboarding.js). Account creation and the email code are the
// shared sign-up, so the institution pathway has 12 steps (prototype 14) and
// the independent professional pathway 6 (prototype 8). Back end list items
// 66 to 68.

export function InsuranceApplication() {
  const draft = useApplication();

  if (!draft)
    return (
      <>
        <PageTitle
          title="Institution application"
          subtitle="The independent insurance compliance desk reviews this before you can quote or bind."
        />
        <div className="grid gap-4 md:grid-cols-2">
          <Panel
            title="Insurance institution"
            description="Insurers, reinsurers, brokers, agents, MGAs, pools, adjusting, surveying, actuarial and claims administration companies. Twelve steps."
          >
            <Button size="sm" onClick={() => startApplication("institution")}>
              Start institution application
            </Button>
          </Panel>
          <Panel
            title="Independent insurance professional"
            description="Loss adjusters, surveyors, actuaries, risk engineers and other professionals working on their own. Six steps."
          >
            <Button size="sm" variant="outline" onClick={() => startApplication("professional")}>
              Start professional application
            </Button>
          </Panel>
        </div>
      </>
    );

  const steps = stepsFor(draft.pathway);
  const step = steps[Math.min(draft.step, steps.length - 1)]!;
  const locked = draft.status !== "Draft" && draft.status !== "Additional information required";
  const values = draft.values;
  const set = (key: string, value: string) => saveApplication((d) => void (d.values[key] = value));
  const go = (i: number) => saveApplication((d) => void (d.step = i));

  return (
    <>
      <PageTitle
        title={
          draft.pathway === "institution"
            ? "Institution application"
            : "Independent professional application"
        }
        subtitle={`Step ${draft.step + 1} of ${steps.length}: ${step.title}`}
        actions={<StatusPill status={draft.status} />}
      />
      {locked && (
        <div className="rounded-lg border bg-muted/60 px-4 py-3 text-sm">
          Submitted{draft.reference ? ` as ${draft.reference}` : ""}. The compliance desk now has
          it, so you can read it but not change it. Once the insurance API exists, their requests
          and decision show here.
        </div>
      )}
      <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
        <nav aria-label="Application steps" className="card-surface h-fit p-2">
          <ol className="space-y-1">
            {steps.map((s, i) => {
              const missing = !s.special && missingInStep(s, values).length > 0;
              return (
                <li key={s.key}>
                  <button
                    type="button"
                    onClick={() => go(i)}
                    className={cn(
                      "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm transition-colors",
                      i === draft.step
                        ? "bg-primary text-primary-foreground"
                        : "hover:bg-secondary",
                    )}
                  >
                    <span className="grid size-6 shrink-0 place-items-center rounded-full bg-brand-soft text-xs font-semibold text-brand">
                      {!s.special && !missing ? <Check className="size-3.5" /> : i + 1}
                    </span>
                    {s.title}
                  </button>
                </li>
              );
            })}
          </ol>
        </nav>

        <div className="space-y-6">
          <Panel title={step.title}>
            <fieldset disabled={locked} className="space-y-5">
              {!step.special && (
                <div className="grid gap-5 sm:grid-cols-2">
                  {step.fields(values).map((field) => (
                    <FieldInput
                      key={field.key}
                      field={field}
                      value={values[field.key] ?? ""}
                      onChange={(v) => set(field.key, v)}
                    />
                  ))}
                </div>
              )}
              {step.special === "documents" && <DocumentsStep />}
              {step.special === "personnel" && <PersonnelStep locked={locked} />}
              {step.special === "declarations" && <DeclarationsStep />}
              {step.special === "submit" && <SubmitStep locked={locked} />}
            </fieldset>
          </Panel>
          <div className="flex flex-wrap justify-between gap-2">
            <div className="flex gap-2">
              {draft.step > 0 && (
                <Button variant="outline" size="sm" onClick={() => go(draft.step - 1)}>
                  Back
                </Button>
              )}
              {draft.step < steps.length - 1 && (
                <Button size="sm" onClick={() => go(draft.step + 1)}>
                  Continue
                </Button>
              )}
            </div>
            {draft.status === "Draft" && (
              <Button variant="ghost" size="sm" onClick={discardApplication}>
                Discard draft
              </Button>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

function FieldInput({
  field,
  value,
  onChange,
}: {
  field: AppField;
  value: string;
  onChange: (v: string) => void;
}) {
  const id = `ins-app-${field.key}`;
  const label = (
    <Label htmlFor={id}>
      {field.label}
      {field.required && <span className="text-destructive"> *</span>}
    </Label>
  );
  if (field.type === "multi") {
    const picked = value ? value.split("|") : [];
    return (
      <fieldset className="space-y-2 sm:col-span-2">
        <legend className="text-sm font-medium">
          {field.label}
          {field.required && <span className="text-destructive"> *</span>}
        </legend>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {field.options!.map((o) => (
            <div key={o} className="flex items-center gap-2.5">
              <Checkbox
                id={`${id}-${o}`}
                checked={picked.includes(o)}
                onCheckedChange={(v) =>
                  onChange((v === true ? [...picked, o] : picked.filter((x) => x !== o)).join("|"))
                }
              />
              <Label htmlFor={`${id}-${o}`} className="font-normal">
                {o}
              </Label>
            </div>
          ))}
        </div>
      </fieldset>
    );
  }
  if (field.type === "select")
    return (
      <div className="space-y-2">
        {label}
        <Select value={value} onValueChange={onChange}>
          <SelectTrigger id={id}>
            <SelectValue placeholder="Select" />
          </SelectTrigger>
          <SelectContent>
            {field.options!.map((o) => (
              <SelectItem key={o} value={o}>
                {o}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    );
  if (field.type === "textarea")
    return (
      <div className="space-y-2 sm:col-span-2">
        {label}
        <Textarea id={id} value={value} onChange={(e) => onChange(e.target.value)} />
      </div>
    );
  return (
    <div className="space-y-2">
      {label}
      <Input
        id={id}
        type={field.type ?? "text"}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}

function DocumentsStep() {
  const draft = useApplication()!;
  const reqs = docRequirements(draft.pathway, draft.values);
  return (
    <>
      <p className="text-sm text-muted-foreground">
        The list follows your classification and answers. Uploads open once the insurance API
        exists; for now mark each document you hold so the list is ready. Nothing is verified until
        the compliance desk reviews it.
      </p>
      <DataTable
        headers={["Document", "Need", "State", ""]}
        rows={reqs.map((r) => {
          const versions = draft.documents[r.name] ?? 0;
          return [
            r.name,
            r.mandatory ? "Mandatory" : "If it applies",
            <StatusPill key="s" status={versions ? `Version ${versions} recorded` : "Missing"} />,
            <Button
              key="b"
              size="sm"
              variant="outline"
              onClick={() => saveApplication((d) => void (d.documents[r.name] = versions + 1))}
            >
              {versions ? "Record new version" : "Record document"}
            </Button>,
          ];
        })}
      />
    </>
  );
}

function PersonnelStep({ locked }: { locked: boolean }) {
  const draft = useApplication()!;
  const roles = permittedRoles(draft.values["classification"] ?? "");
  return (
    <>
      <p className="text-sm text-muted-foreground">
        Propose the people who will work in your institution. Their roles stay inactive until your
        eligibility is approved. You, as representative, get no underwriting authority from this.
      </p>
      <DataTable
        headers={["Name", "Email", "Proposed role", "State"]}
        rows={draft.personnel.map((p) => [
          p.name,
          p.email,
          p.role,
          <StatusPill key="s" status="Proposed" />,
        ])}
        empty="No one proposed yet."
      />
      <ActionDialog
        trigger="Add a person"
        title="Propose a person"
        fields={[
          { kind: "text", key: "name", label: "Full name" },
          { kind: "text", key: "email", label: "Work email" },
          { kind: "select", key: "role", label: "Proposed role", options: roles },
        ]}
        disabled={locked}
        onSubmit={(v) => {
          if (!v["name"]?.trim() || !v["email"]?.includes("@"))
            return { ok: false, error: "Give a name and a valid email." };
          saveApplication((d) =>
            d.personnel.push({
              name: v["name"]!,
              email: v["email"]!,
              role: v["role"] as InsuranceRole,
            }),
          );
          return { ok: true, message: "Person added." };
        }}
      />
    </>
  );
}

function DeclarationsStep() {
  const draft = useApplication()!;
  const summary = Object.entries(draft.values)
    .filter(([, v]) => v)
    .slice(0, 30)
    .map(([k, v]) => [k.replace(/_/g, " "), v.replace(/\|/g, ", ")] as [string, string]);
  return (
    <>
      <Definitions items={summary} />
      <div className="space-y-3 border-t pt-5">
        {DECLARATIONS.map((text, i) => (
          <div key={text} className="flex items-start gap-3">
            <Checkbox
              id={`ins-dec-${i}`}
              checked={draft.declarations[i] ?? false}
              onCheckedChange={(v) => saveApplication((d) => void (d.declarations[i] = v === true))}
            />
            <Label htmlFor={`ins-dec-${i}`} className="leading-relaxed">
              {text}
            </Label>
          </div>
        ))}
      </div>
    </>
  );
}

function SubmitStep({ locked }: { locked: boolean }) {
  const draft = useApplication()!;
  const gaps = submissionGaps(draft);
  return (
    <>
      <p className="text-sm text-muted-foreground">
        Submitting sends your application to Beldium&apos;s independent insurance compliance desk.
        It does not give you any operational authority.
      </p>
      {gaps.length > 0 ? (
        <div className="rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm">
          <p className="font-medium">Before you can submit:</p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-xs">
            {gaps.map((g) => (
              <li key={g}>{g}</li>
            ))}
          </ul>
        </div>
      ) : (
        <p className="text-sm">Everything required is filled in.</p>
      )}
      <Button
        size="sm"
        disabled={locked || gaps.length > 0}
        onClick={() => report(submitApplication())}
      >
        Submit application
      </Button>
    </>
  );
}
