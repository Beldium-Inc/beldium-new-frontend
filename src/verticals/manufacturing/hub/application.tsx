import * as React from "react";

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
import { cn } from "@/lib/utils";
import {
  DataTable,
  Definitions,
  Notice,
  PageTitle,
  Panel,
  StatusPill,
  report,
} from "@/shared/sectors/manufacturing/ui";
import {
  ACCESS_PATHS,
  INSTITUTION_DECISIONS,
  INSTITUTION_STAGES,
  PROFESSIONAL_DECISIONS,
  PROFESSIONAL_STAGES,
  requiredDocuments,
  type Stage,
} from "./domain";
import {
  PRACTICE_INVITATION,
  acceptInvitation,
  addDocument,
  goToStage,
  practiceDecision,
  reopenApplication,
  saveStage,
  startApplication,
  submitApplication,
  useApplications,
  withdrawApplication,
  type Application,
} from "./store";

// The two Manufacturing Hub applications, ported from dist/auth.js: the 18
// stage institutional application and the 12 stage professional one. The
// prototype's own account creation, email codes and MFA are not ported:
// Beldium's real sign up and two step sign in come first.

type Kind = "institution" | "professional";

export function HubApplication({ kind }: { kind: Kind }) {
  const apps = useApplications();
  const app = apps[kind];
  const title = kind === "institution" ? "Institution application" : "Professional application";
  if (!app) return <Start kind={kind} />;
  if (app.status === "Draft") return <Wizard kind={kind} app={app} title={title} />;
  return <Tracking kind={kind} app={app} title={title} />;
}

function Start({ kind }: { kind: Kind }) {
  const [code, setCode] = React.useState("");
  const paths = ACCESS_PATHS.filter(([key]) =>
    kind === "institution"
      ? key === "new" || key === "existing"
      : key === "join" || key === "invite",
  );
  return (
    <>
      <PageTitle
        title={kind === "institution" ? "Institution application" : "Professional application"}
        subtitle="Choose your access pathway. Signing in does not by itself give manufacturing participation."
      />
      <div className="grid gap-4 md:grid-cols-2">
        {paths.map(([key, label, body]) => (
          <div key={key} className="card-surface space-y-3 px-5 py-4">
            <div>
              <p className="text-sm font-semibold">{label}</p>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{body}</p>
            </div>
            {key === "invite" ? (
              <form
                className="flex flex-wrap gap-2"
                onSubmit={(e) => {
                  e.preventDefault();
                  report(acceptInvitation(code));
                }}
              >
                <Input
                  aria-label="Invitation reference"
                  placeholder={`Practice code ${PRACTICE_INVITATION.code}`}
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  className="h-9 w-56"
                />
                <Button type="submit" size="sm">
                  Validate invitation
                </Button>
              </form>
            ) : (
              <Button size="sm" onClick={() => report(startApplication(kind, key))}>
                Start
              </Button>
            )}
          </div>
        ))}
      </div>
    </>
  );
}

function Wizard({ kind, app, title }: { kind: Kind; app: Application; title: string }) {
  const stages = kind === "institution" ? INSTITUTION_STAGES : PROFESSIONAL_STAGES;
  const i = Math.min(app.stage, stages.length - 1);
  const stage = stages[i]!;
  const saved = stages.filter((_, j) => !!app.data[j]).length;
  return (
    <>
      <PageTitle
        title={title}
        subtitle="Saved stages stay in this browser until the API exists. Onboarding does not confer eligibility."
        actions={
          <Button size="sm" variant="outline" onClick={() => withdrawApplication(kind)}>
            Withdraw application
          </Button>
        }
      />
      <div className="space-y-2">
        <div className="h-2 overflow-hidden rounded-full bg-secondary">
          <div
            className="h-full bg-primary"
            style={{ width: `${(saved / stages.length) * 100}%` }}
          />
        </div>
        <p className="text-xs text-muted-foreground">
          Stage {i + 1} of {stages.length} · {saved} stages saved
        </p>
      </div>
      <div className="grid gap-6 lg:grid-cols-[300px_1fr]">
        <ol className="card-surface space-y-1 p-3">
          {stages.map((s, j) => {
            const done = !!app.data[j];
            const locked = j > app.stage && !done;
            return (
              <li key={s.name}>
                <button
                  type="button"
                  disabled={locked}
                  onClick={() => goToStage(kind, j)}
                  className={cn(
                    "flex w-full items-start gap-3 rounded-lg px-3 py-2 text-left text-xs transition-colors",
                    j === i ? "bg-primary text-primary-foreground" : "hover:bg-secondary",
                    locked && "cursor-not-allowed opacity-50",
                  )}
                >
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border text-[10px]">
                    {done ? "✓" : j + 1}
                  </span>
                  <span>{s.name}</span>
                </button>
              </li>
            );
          })}
        </ol>
        {stage.kind === "review" ? (
          <Review kind={kind} app={app} stages={stages} />
        ) : stage.kind === "documents" ? (
          <Documents kind={kind} app={app} index={i} />
        ) : (
          <StageForm key={`${kind}-${i}`} kind={kind} app={app} stage={stage} index={i} />
        )}
      </div>
    </>
  );
}

function Pick({
  id,
  value,
  options,
  onChange,
}: {
  id: string;
  value: string;
  options: readonly string[];
  onChange: (v: string) => void;
}) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger id={id}>
        <SelectValue placeholder="Select" />
      </SelectTrigger>
      <SelectContent>
        {options.map((o) => (
          <SelectItem key={o} value={o}>
            {o}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

function StageForm({
  kind,
  app,
  stage,
  index,
}: {
  kind: Kind;
  app: Application;
  stage: Stage;
  index: number;
}) {
  const declarations = stage.kind === "declarations";
  const [values, setValues] = React.useState<Record<string, string>>(() =>
    declarations
      ? {
          confidential: app.data[index]?.["confidential"] ?? "",
          conduct: app.data[index]?.["conduct"] ?? "",
        }
      : Object.fromEntries(stage.fields.map((f) => [f.key, app.data[index]?.[f.key] ?? ""])),
  );
  const set = (k: string, v: string) => setValues((p) => ({ ...p, [k]: v }));
  return (
    <Panel title={stage.name}>
      <form
        className="space-y-5"
        onSubmit={(e) => {
          e.preventDefault();
          if (report(saveStage(kind, values))) window.scrollTo({ top: 0 });
        }}
      >
        {declarations ? (
          <div className="space-y-3">
            {(
              [
                [
                  "confidential",
                  "I acknowledge my confidentiality and information security obligations.",
                ],
                [
                  "conduct",
                  "I disclose any conflict of interest and accept the professional conduct requirements.",
                ],
              ] as const
            ).map(([k, label]) => (
              <div key={k} className="flex items-start gap-3">
                <Checkbox
                  id={`hub-${k}`}
                  checked={values[k] === "yes"}
                  onCheckedChange={(v) => set(k, v === true ? "yes" : "")}
                />
                <Label htmlFor={`hub-${k}`} className="leading-relaxed">
                  {label}
                </Label>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2">
            {stage.fields.map((f) => {
              const id = `hub-stage-${f.key}`;
              return (
                <div key={f.key} className="space-y-2">
                  <Label htmlFor={id}>{f.label}</Label>
                  {f.kind === "select" ? (
                    <Pick
                      id={id}
                      value={values[f.key] ?? ""}
                      options={f.options!}
                      onChange={(v) => set(f.key, v)}
                    />
                  ) : (
                    <Input
                      id={id}
                      type={f.kind}
                      min={f.kind === "number" ? 0 : undefined}
                      value={values[f.key] ?? ""}
                      onChange={(e) => set(f.key, e.target.value)}
                    />
                  )}
                </div>
              );
            })}
          </div>
        )}
        <div className="flex flex-wrap gap-2">
          {index > 0 && (
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => goToStage(kind, index - 1)}
            >
              Previous stage
            </Button>
          )}
          <Button type="submit" size="sm">
            Save and continue
          </Button>
        </div>
      </form>
    </Panel>
  );
}

function Documents({ kind, app, index }: { kind: Kind; app: Application; index: number }) {
  const required = requiredDocuments(kind, app.data[2]?.["role"] ?? "");
  const [doc, setDoc] = React.useState({
    category: required[0] ?? "",
    name: "",
    issuer: "",
    issued: "",
    expiry: "",
  });
  const set = (k: keyof typeof doc, v: string) => setDoc((p) => ({ ...p, [k]: v }));
  return (
    <Panel
      title="Supporting documentation"
      description={`Evidence needed: ${required.join(", ")}. Record the reference and dates; file upload comes with the API.`}
    >
      <div className="space-y-5">
        <DataTable
          headers={["Evidence class", "Reference", "Issuing authority", "Expiry", "Version"]}
          empty="No evidence recorded yet."
          rows={app.docs.map((d) => [
            d.category,
            d.name,
            d.issuer,
            d.expiry,
            `Version ${d.version}`,
          ])}
        />
        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            if (report(addDocument(kind, doc))) setDoc((p) => ({ ...p, name: "", issuer: "" }));
          }}
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="hub-doc-cat">Document classification</Label>
              <Pick
                id="hub-doc-cat"
                value={doc.category}
                options={required}
                onChange={(v) => set("category", v)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="hub-doc-name">Document reference</Label>
              <Input
                id="hub-doc-name"
                value={doc.name}
                onChange={(e) => set("name", e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="hub-doc-issuer">Issuing authority</Label>
              <Input
                id="hub-doc-issuer"
                value={doc.issuer}
                onChange={(e) => set("issuer", e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="hub-doc-issued">Issue date</Label>
              <Input
                id="hub-doc-issued"
                type="date"
                value={doc.issued}
                onChange={(e) => set("issued", e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="hub-doc-expiry">Expiry date</Label>
              <Input
                id="hub-doc-expiry"
                type="date"
                value={doc.expiry}
                onChange={(e) => set("expiry", e.target.value)}
              />
            </div>
          </div>
          <Button type="submit" size="sm" variant="outline">
            Add evidence
          </Button>
        </form>
        <div className="flex flex-wrap gap-2 border-t border-border pt-4">
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() => goToStage(kind, index - 1)}
          >
            Previous stage
          </Button>
          <Button size="sm" onClick={() => report(saveStage(kind, {}))}>
            Save and continue
          </Button>
        </div>
      </div>
    </Panel>
  );
}

function Review({ kind, app, stages }: { kind: Kind; app: Application; stages: Stage[] }) {
  const [declared, setDeclared] = React.useState(false);
  return (
    <Panel
      title="Review and submission"
      description="The application goes to manufacturing compliance for independent assessment."
    >
      <div className="space-y-5">
        <div className="grid gap-3 md:grid-cols-2">
          {stages.slice(0, -1).map((s, j) => (
            <div key={s.name} className="rounded-lg border p-4">
              <div className="flex items-start justify-between gap-3">
                <p className="text-sm font-medium">{s.name}</p>
                <StatusPill status={app.data[j] ? "Complete" : "Outstanding"} />
              </div>
              {app.data[j] && s.fields.length > 0 && (
                <p className="mt-2 text-xs text-muted-foreground">
                  {s.fields.map((f) => `${f.label}: ${app.data[j]?.[f.key] ?? ""}`).join(" · ")}
                </p>
              )}
            </div>
          ))}
        </div>
        <div className="flex items-start gap-3">
          <Checkbox
            id="hub-declare"
            checked={declared}
            onCheckedChange={(v) => setDeclared(v === true)}
          />
          <Label htmlFor="hub-declare" className="leading-relaxed">
            The information is complete and I consent to independent assessment.
          </Label>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() => goToStage(kind, stages.length - 2)}
          >
            Previous stage
          </Button>
          <Button size="sm" onClick={() => report(submitApplication(kind, declared))}>
            Submit for independent assessment
          </Button>
        </div>
      </div>
    </Panel>
  );
}

function Tracking({ kind, app, title }: { kind: Kind; app: Application; title: string }) {
  const [decision, setDecision] = React.useState("Approved");
  return (
    <>
      <PageTitle
        title={title}
        subtitle="Independent decisions and anything still needed from you."
      />
      <Panel title="Status">
        <Definitions
          items={[
            ["Status", <StatusPill key="s" status={app.status} />],
            ["Pathway", ACCESS_PATHS.find(([k]) => k === app.path)?.[1] ?? app.path],
            ["Version", String(app.version)],
            [
              "Submitted",
              app.submittedAt ? new Date(app.submittedAt).toLocaleString("en-GB") : "Not yet",
            ],
            ["Evidence items", String(app.docs.length)],
          ]}
        />
        {app.status === "Additional information required" && (
          <div className="mt-4">
            <Button size="sm" onClick={() => reopenApplication(kind)}>
              Provide requested evidence
            </Button>
          </div>
        )}
        {app.status === "Declined" && (
          <div className="mt-4">
            <Button size="sm" onClick={() => withdrawApplication(kind)}>
              Start a new application
            </Button>
          </div>
        )}
      </Panel>
      <Panel
        title="Practice: the compliance decision"
        description="Once the API exists, manufacturing compliance sends this decision. Here you can try each outcome."
      >
        <div className="flex flex-wrap items-end gap-3">
          <div className="w-64">
            <Pick
              id="hub-practice-decision"
              value={decision}
              options={
                kind === "institution" ? Object.keys(INSTITUTION_DECISIONS) : PROFESSIONAL_DECISIONS
              }
              onChange={setDecision}
            />
          </div>
          <Button
            size="sm"
            variant="outline"
            onClick={() => report(practiceDecision(kind, decision))}
          >
            Record practice decision
          </Button>
        </div>
      </Panel>
      <Notice>
        Signing in and submitting an application do not by themselves give manufacturing
        participation. Manufacturing compliance decides eligibility independently.
      </Notice>
    </>
  );
}
