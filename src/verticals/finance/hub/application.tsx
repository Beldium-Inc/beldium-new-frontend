import * as React from "react";
import { Check } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { requirements, type Requirement } from "@/shared/sectors/finance/evidence";
import {
  DataTable,
  Facts,
  FieldGrid,
  Notice,
  Panel,
  Pill,
  PracticeBanner,
  Progress,
  Row,
  missingFields,
  today,
  useFormDialog,
  type FieldSpec,
  type Values,
} from "@/shared/sectors/finance/kit";
import {
  COUNTRIES,
  EXPENDITURE_SECTORS,
  INSTITUTION_ROLES,
  INSTITUTION_TYPES,
  STEPS,
} from "./domain";
import { change, stamp, useHub, type AppDoc, type AppDraft } from "./store";
import { useAuth } from "@/lib/auth";

// The ten step institution application (identity-ui.js wizardPage and the
// wizard field lists). Back end list item F2 asks for the same steps and rules.

const f = <K extends string>(
  name: K,
  label: string,
  type: FieldSpec["type"] = "text",
  optional = false,
  options?: readonly string[],
): FieldSpec<K> => ({ name, label, type, optional, options });

export const WIZARD: FieldSpec<string>[][] = [
  [
    f("fullName", "Full legal name"),
    f("title", "Professional title"),
    f("department", "Department"),
    f("email", "Corporate email", "email"),
    f("phone", "Telephone"),
    f("residence", "Country of residence", "select", false, COUNTRIES),
    f("professionalID", "Professional identification", "text", true),
    f("relationship", "Relationship to institution"),
    f("authorityRef", "Authorisation reference"),
    f("authority", "I am authorised to start this registration for the institution", "checkbox"),
  ],
  [
    f("legalName", "Registered legal name"),
    f("tradingName", "Trading name", "text", true),
    f("classification", "Institution classification", "select", false, INSTITUTION_TYPES),
    f("registration", "Registration number"),
    f("country", "Country of incorporation", "select", false, COUNTRIES),
    f("established", "Date established", "date"),
    f("registeredOffice", "Registered office"),
    f("hq", "Headquarters address"),
    f("jurisdictions", "Operating jurisdictions"),
    f("website", "Corporate website", "text", true),
    f("officialEmail", "Official email", "email"),
    f("institutionPhone", "Institution telephone"),
    f("parent", "Parent or group relationship", "text", true),
    f("profile", "Institution profile", "textarea"),
  ],
  [
    f("regulator", "Regulatory authority"),
    f("licenceCategory", "Authorisation category"),
    f("licenceRef", "Licence reference or reason it does not apply"),
    f("licenceIssue", "Issue date", "date", true),
    f("licenceExpiry", "Expiry or renewal date", "date", true),
    f("permitted", "Permitted activities", "textarea"),
    f("restrictions", "Geographic or financing restrictions and conditions", "textarea"),
    f("tax", "Tax identification reference", "text", true),
    f("legalEstablishment", "Legal establishment document reference"),
  ],
  [
    f("governancePolicy", "Governance arrangements", "textarea"),
    f("ownership", "Ownership and beneficial ownership summary", "textarea"),
    f("creditCommittee", "Credit or investment committee structure"),
    f("delegation", "Delegated approval framework", "textarea"),
    f("conflict", "Conflicts and accountability policy", "textarea"),
  ],
  [
    f("assets", "Total assets or AUM (declared)", "number", true),
    f("availableCapital", "Available financing capital USD (declared)", "number"),
    f("committed", "Committed capital USD", "number"),
    f("singleExposure", "Maximum transaction exposure USD", "number"),
    f("borrowerExposure", "Maximum borrower exposure USD", "number"),
    f("countryLimits", "Country and commodity exposure limits"),
    f("sources", "Sources of deployable capital"),
    f("currency", "Funding currency", "select", false, ["USD", "NGN", "EUR", "GBP", "ZMW", "GHS"]),
    f("adequacy", "Capital adequacy, or why it does not apply", "text", true),
    f("trackRecord", "Financing track record", "textarea"),
  ],
  [
    f("financingSectors", "Financing expenditure sectors", "textarea"),
    f("minerals", "Eligible minerals"),
    f("mandateCountries", "Eligible jurisdictions"),
    f("instruments", "Financing instruments"),
    f("minSize", "Minimum transaction size USD", "number"),
    f("maxSize", "Maximum transaction size USD", "number"),
    f("tenor", "Maximum tenor (days)", "number"),
    f("pricing", "Pricing arrangements"),
    f("security", "Security requirements"),
    f("insurance", "Insurance requirements"),
    f("borrowerClass", "Eligible borrower classifications"),
  ],
  [
    f("aml", "AML, counter terrorist financing and sanctions controls", "textarea"),
    f(
      "dueDiligence",
      "Customer due diligence, beneficial ownership and fraud prevention",
      "textarea",
    ),
    f("creditRisk", "Credit and operational risk policies", "textarea"),
    f("es", "Environmental, social and responsible sourcing controls", "textarea"),
    f("securityPolicy", "Data protection and information security", "textarea"),
    f("disputes", "Conflicts, complaints and dispute resolution", "textarea"),
    f("continuity", "Business continuity and internal audit", "textarea"),
  ],
  [],
  [],
  [
    f(
      "declaration",
      "I confirm this information is accurate and understand Beldium verifies it independently",
      "checkbox",
    ),
  ],
];

const norm = (v: string) => v.trim().toLowerCase();

export function evidenceState(a: AppDraft, r: Requirement) {
  const d = a.docs.filter((x) => x.requirementId === r.id).sort((x, y) => y.version - x.version)[0];
  if (!d) return { status: "Missing", doc: null as AppDoc | null, complete: false };
  if (d.expiry && d.expiry < today()) return { status: "Expired", doc: d, complete: false };
  return {
    status: d.status,
    doc: d,
    complete: !["Rejected", "Expired", "Replacement required"].includes(d.status),
  };
}

export function missingEvidence(a: AppDraft) {
  const cls = a.data["classification"];
  if (!cls) return [];
  return requirements(cls, "Institution").filter((r) => !evidenceState(a, r).complete);
}

const SAMPLE_REGISTERED = [
  { name: "meridian capital partners", registration: "sample-fi-0021", country: "nigeria" },
];

export function InstitutionApplication() {
  const db = useHub();
  const { user } = useAuth();
  const a = db.application;
  const [step, setStep] = React.useState(Math.min(a.step, STEPS.length - 1));
  const stepName = STEPS[step] ?? STEPS[0];
  const [values, setValues] = React.useState<Values>(a.data);
  const [error, setError] = React.useState("");
  const dialog = useFormDialog();

  React.useEffect(() => setValues(a.data), [a.data]);

  const save = (fn: (d: AppDraft) => string | void, event?: string) =>
    change((d) => fn(d.application), event ? { event } : undefined);

  if (a.status === "Submitted") return <Submitted a={a} />;

  const fields = WIZARD[step] ?? [];
  const val = (k: string) => values[k] ?? "";
  const reqs = val("classification") ? requirements(val("classification"), "Institution") : [];
  const missing = missingEvidence({
    ...a,
    data: { ...a.data, classification: val("classification") },
  });
  const verifiedEmail = user?.email ?? "";

  const next = () => {
    setError("");
    const gaps = missingFields(fields, values);
    if (gaps.length) return setError(`Answer ${gaps.join(", ")}.`);
    if (step === 0 && verifiedEmail && norm(val("email")) !== norm(verifiedEmail))
      return setError(`Use your verified sign in email (${verifiedEmail}).`);
    if (step === 1) {
      const dup = SAMPLE_REGISTERED.some(
        (o) =>
          o.country === norm(val("country")) &&
          (o.name === norm(val("legalName")) || o.registration === norm(val("registration"))),
      );
      if (dup)
        return setError(
          "This institution is already registered. Ask its administrator to invite you instead.",
        );
    }
    if (step === 5 && (+val("maxSize") < +val("minSize") || +val("tenor") <= 0))
      return setError(
        "Check the transaction sizes and tenor: the maximum must be at least the minimum, and tenor above zero.",
      );
    if (step === 7 && missing.length)
      return setError(`Add evidence for every requirement first (${missing.length} outstanding).`);
    if (step === 9) {
      const incomplete = STEPS.slice(0, 9).filter((s) => !a.completed.includes(s));
      if (incomplete.length)
        return setError(`Complete these steps first: ${incomplete.join(", ")}.`);
      if (missing.length) return setError("Some required evidence is missing.");
      save((d) => {
        d.status = "Submitted";
        d.submitted = stamp();
        d.data = { ...d.data, ...values };
      }, "Application submitted for independent review");
      return;
    }
    save((d) => {
      d.data = { ...d.data, ...values };
      if (!d.completed.includes(stepName)) d.completed.push(stepName);
      d.step = step + 1;
    });
    setStep(step + 1);
  };

  const upload = (r: Requirement, existing: AppDoc | null) =>
    dialog.open({
      title: existing ? `Replace: ${r.label}` : r.label,
      description: r.description,
      body: <FileNote />,
      fields: [
        f("name", "Document name"),
        f("issuer", "Issuing authority or source"),
        f("reference", "Document reference"),
        f("issue", "Issue date", "date"),
        f("expiry", "Expiry or renewal date", "date", true),
        f("basis", "Applicability", "select", false, [
          "Applicable evidence",
          "Not applicable, with explanation",
        ]),
        f("notes", "Explanation or notes", "textarea", true),
        f("fileName", "File name (PDF, JPEG, PNG or WebP, up to 5 MB)"),
      ].map((x) => ({
        ...x,
        value: existing
          ? String((existing as unknown as Record<string, string | number>)[x.name] ?? "")
          : x.name === "name"
            ? r.label
            : x.name === "basis"
              ? "Applicable evidence"
              : "",
      })),
      submitLabel: existing ? "Submit new version" : "Add evidence",
      done: "Evidence saved",
      onSubmit: (v) => {
        if (v.basis !== "Applicable evidence" && !v.notes.trim())
          return "Explain why this does not apply";
        if (v.expiry && v.expiry < v.issue) return "The expiry date can't be before the issue date";
        if (!/\.(pdf|jpe?g|png|webp)$/i.test(v.fileName))
          return "Use a PDF, JPEG, PNG or WebP file";
        return save((d) => {
          const doc = d.docs.find((x) => x.requirementId === r.id);
          const fieldsOut = {
            name: v.name,
            issuer: v.issuer,
            reference: v.reference,
            issue: v.issue,
            expiry: v.expiry,
            basis: v.basis,
            notes: v.notes,
            fileName: v.fileName,
          };
          if (doc) {
            const { history, ...rest } = doc;
            doc.history = [...history, rest];
            Object.assign(doc, fieldsOut, { version: doc.version + 1, status: "Submitted" });
          } else {
            d.docs.push({
              id: `DOC-${Date.now()}`,
              requirementId: r.id,
              ...fieldsOut,
              version: 1,
              status: "Submitted",
              history: [],
            });
          }
        }, "Evidence version submitted");
      },
    });

  const addRow = (kind: "licences" | "governance" | "personnel") => {
    if (kind === "licences")
      return dialog.open({
        title: "Add an authorisation",
        fields: [f("authority", "Authority"), f("reference", "Reference")],
        submitLabel: "Add",
        onSubmit: (v) =>
          save((d) => void d.licences.push({ authority: v.authority, reference: v.reference })),
      });
    if (kind === "governance")
      return dialog.open({
        title: "Add a governance record",
        fields: [
          f("name", "Name"),
          f("type", "Type", "select", false, [
            "Director",
            "Executive",
            "Owner",
            "Authorised signatory",
          ]),
          f("reference", "Reference"),
        ],
        submitLabel: "Add",
        onSubmit: (v) =>
          save(
            (d) => void d.governance.push({ name: v.name, type: v.type, reference: v.reference }),
          ),
      });
    dialog.open({
      title: "Propose a team member",
      description:
        "Proposing someone gives them no access. Each person completes their own onboarding with their own evidence.",
      fields: [
        f("name", "Name"),
        f("email", "Email", "email"),
        f("position", "Position"),
        f("role", "Proposed role", "select", false, INSTITUTION_ROLES),
        f("limit", "Proposed authority USD", "number", true),
      ],
      submitLabel: "Add",
      onSubmit: (v) =>
        save(
          (d) =>
            void d.personnel.push({
              name: v.name,
              email: v.email,
              position: v.position,
              role: v.role,
              limit: v.limit,
            }),
        ),
    });
  };

  return (
    <div className="space-y-6">
      <PracticeBanner>
        Your draft is saved in this browser on this site until the finance service stores
        applications. Files are not uploaded: only their names are kept. Nothing reaches a reviewer
        yet.
      </PracticeBanner>
      <div className="space-y-2">
        <p className="text-sm text-muted-foreground">
          Step {step + 1} of 10 · {stepName} · Draft {a.id}
        </p>
        <Progress value={(step / 9) * 100} />
      </div>
      <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
        <nav aria-label="Application steps" className="card-surface h-fit p-2">
          {STEPS.map((s, i) => {
            const done = a.completed.includes(s);
            const open = i <= step || i === 0 || a.completed.includes(STEPS[i - 1] ?? "");
            return (
              <button
                key={s}
                type="button"
                disabled={!open}
                onClick={() => setStep(i)}
                className={cn(
                  "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm",
                  i === step ? "bg-primary text-primary-foreground" : "hover:bg-muted",
                  !open && "cursor-not-allowed opacity-50",
                )}
              >
                <span
                  className={cn(
                    "flex size-6 shrink-0 items-center justify-center rounded-full text-xs",
                    i === step ? "bg-primary-foreground/20" : "bg-brand-soft text-brand",
                  )}
                >
                  {done ? <Check className="size-3.5" /> : i + 1}
                </span>
                {s}
              </button>
            );
          })}
        </nav>
        <div className="space-y-6">
          <Panel title={stepName}>
            <div className="space-y-6">
              {fields.length ? (
                <FieldGrid
                  fields={fields}
                  values={values}
                  idPrefix="app"
                  onChange={(n, v) => setValues((prev) => ({ ...prev, [n]: v }))}
                />
              ) : null}
              {step === 2 && (
                <ListBlock
                  title="Additional authorisations"
                  rows={a.licences.map((l) => [l.authority, l.reference])}
                  onAdd={() => addRow("licences")}
                  addLabel="Add authorisation"
                />
              )}
              {step === 3 && (
                <ListBlock
                  title="Governance records"
                  rows={a.governance.map((g) => [g.name, `${g.type} · ${g.reference}`])}
                  onAdd={() => addRow("governance")}
                  addLabel="Add governance record"
                />
              )}
              {step === 5 && (
                <Notice>Suggested expenditure sectors: {EXPENDITURE_SECTORS.join(" · ")}</Notice>
              )}
              {step === 7 &&
                (val("classification") ? (
                  <EvidenceChecklist a={a} reqs={reqs} onUpload={upload} />
                ) : (
                  <Notice tone="warning">
                    Choose the institution classification in step 2 to see its evidence list.
                  </Notice>
                ))}
              {step === 8 && (
                <ListBlock
                  title="Proposed team"
                  rows={a.personnel.map((p) => [
                    p.name,
                    `${p.position} · ${p.role}${p.limit ? ` · proposed authority ${p.limit}` : ""}`,
                  ])}
                  onAdd={() => addRow("personnel")}
                  addLabel="Propose a team member"
                  empty="No one proposed yet. As the registering representative you become the administrator once the institution is verified, with no financing authority."
                />
              )}
              {step === 9 && (
                <>
                  <Facts
                    items={{
                      Reference: a.id,
                      Applicant: val("fullName"),
                      Institution: val("legalName"),
                      Classification: val("classification"),
                      Jurisdiction: val("country"),
                      "Declared capital": val("availableCapital"),
                      "Supporting documents": a.docs.length,
                      "Steps complete": `${a.completed.filter((s) => s !== STEPS[9]).length} of 9`,
                    }}
                  />
                  <div>
                    {STEPS.slice(0, 9).map((s) => (
                      <Row key={s} title={s}>
                        <Pill>{a.completed.includes(s) ? "Complete" : "Missing"}</Pill>
                      </Row>
                    ))}
                  </div>
                </>
              )}
              {error ? <p className="text-xs text-destructive">{error}</p> : null}
              <div className="flex flex-wrap gap-2">
                {step > 0 ? (
                  <Button variant="outline" onClick={() => setStep(step - 1)}>
                    Previous
                  </Button>
                ) : null}
                <Button
                  variant="outline"
                  onClick={() => save((d) => void (d.data = { ...d.data, ...values }))}
                >
                  Save draft
                </Button>
                <Button onClick={next}>
                  {step === 9 ? "Submit for independent review" : "Save and continue"}
                </Button>
              </div>
            </div>
          </Panel>
        </div>
      </div>
      {dialog.element}
    </div>
  );
}

function FileNote() {
  return (
    <Notice>
      Practice only: type the file name. No file is uploaded until the finance service stores
      evidence privately.
    </Notice>
  );
}

function ListBlock({
  title,
  rows,
  onAdd,
  addLabel,
  empty = "Nothing added yet.",
}: {
  title: string;
  rows: [string, string][];
  onAdd: () => void;
  addLabel: string;
  empty?: string;
}) {
  return (
    <div className="rounded-lg border p-4">
      <div className="mb-2 flex items-center justify-between gap-3">
        <p className="text-sm font-semibold">{title}</p>
        <Button size="sm" variant="outline" onClick={onAdd}>
          {addLabel}
        </Button>
      </div>
      {rows.length ? (
        rows.map(([t, s], i) => <Row key={`${t}-${i}`} title={t} sub={s} />)
      ) : (
        <p className="text-sm text-muted-foreground">{empty}</p>
      )}
    </div>
  );
}

function EvidenceChecklist({
  a,
  reqs,
  onUpload,
}: {
  a: AppDraft;
  reqs: Requirement[];
  onUpload: (r: Requirement, existing: AppDoc | null) => void;
}) {
  const [filter, setFilter] = React.useState("");
  const done = reqs.filter((r) => evidenceState(a, r).complete).length;
  const groups = [...new Set(reqs.map((r) => r.group))];
  return (
    <div className="space-y-5">
      <div className="space-y-2">
        <p className="text-sm">
          <span className="font-semibold">{done}</span> of {reqs.length} items provided ·{" "}
          {reqs.length - done} outstanding
        </p>
        <Progress value={(100 * done) / Math.max(reqs.length, 1)} />
        <p className="text-xs text-muted-foreground">
          Beldium's proposed due diligence list. Reviewers decide whether each item, or an
          explanation that it does not apply, is acceptable.
        </p>
      </div>
      <div className="space-y-2">
        <Label htmlFor="ev-filter">Find a requirement</Label>
        <Input
          id="ev-filter"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          placeholder="Search"
        />
      </div>
      {groups.map((g) => {
        const items = reqs.filter(
          (r) =>
            r.group === g &&
            `${r.label} ${r.description}`.toLowerCase().includes(filter.toLowerCase()),
        );
        if (!items.length) return null;
        return (
          <div key={g} className="rounded-lg border p-4">
            <p className="mb-1 text-sm font-semibold">{g}</p>
            {items.map((r) => {
              const x = evidenceState(a, r);
              return (
                <Row key={r.id} title={r.label} sub={`${r.description} · ${r.review}`}>
                  <Pill>{x.status}</Pill>
                  <Button size="sm" variant="outline" onClick={() => onUpload(r, x.doc)}>
                    {x.doc ? "Replace" : "Add"}
                  </Button>
                </Row>
              );
            })}
          </div>
        );
      })}
    </div>
  );
}

function Submitted({ a }: { a: AppDraft }) {
  return (
    <div className="space-y-6">
      <PracticeBanner>
        This submitted application is held in this browser. It reaches Beldium compliance once the
        finance service stores applications.
      </PracticeBanner>
      <Panel title="Application submitted" description="Independent review by Beldium compliance">
        <Facts
          items={{
            Reference: a.id,
            Institution: a.data["legalName"],
            Classification: a.data["classification"],
            Submitted: a.submitted?.slice(0, 10),
            Status: <Pill>Submitted</Pill>,
            "Supporting documents": a.docs.length,
          }}
        />
      </Panel>
      <Panel title="Document register" flush>
        <DataTable
          heads={["Document", "Requirement", "Reference", "Version", "Expiry", "Status"]}
          rows={a.docs.map((d) => [
            d.name,
            d.requirementId,
            d.reference,
            `v${d.version}`,
            d.expiry || "None",
            <Pill key="s">{d.status}</Pill>,
          ])}
          empty="No documents."
        />
      </Panel>
    </div>
  );
}
