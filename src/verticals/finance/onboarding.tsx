import { useRef, useState } from "react";
import { Check, Download, Edit3, Plus, Send, Trash2, Upload } from "lucide-react";
import { toast } from "sonner";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { FieldEditor, FieldGrid } from "@/verticals/finance/field-editor";
import {
  FINANCE_SECTIONS,
  COMPLIANCE_SECTIONS,
  REGULATORY_FIELDS,
  DOCUMENT_FIELDS,
  declarationsConfirmed,
  fieldIsVisible,
  isExemptInstitution,
  type FieldSection,
  type FieldValues,
} from "@/shared/sectors/finance/fields";
import {
  downloadJson,
  useWorkspace,
  type HubApplication,
} from "@/shared/sectors/finance/workspace";

const REGULATORY_SECTIONS: FieldSection[] = [
  {
    title: "Official institution identity",
    labels: REGULATORY_FIELDS.slice(0, 5).concat(
      REGULATORY_FIELDS.slice(8, 10),
      REGULATORY_FIELDS.slice(16),
    ),
  },
  {
    title: "Regulatory mandate and jurisdiction",
    labels: REGULATORY_FIELDS.slice(5, 8).concat(REGULATORY_FIELDS.slice(14, 16)),
  },
  {
    title: "Departments and delegated authority",
    labels: REGULATORY_FIELDS.slice(10, 14).concat([
      "Delegated responsibilities",
      "Jurisdictional scope",
      "Authorisation limits",
    ]),
  },
  {
    title: "Supporting documents and declarations",
    labels: [
      "Accuracy of information",
      "Authority to represent the institution",
      "Independent confirmation of affiliation and delegated authority",
      "Acceptance of compliance code of conduct",
    ],
  },
  { title: "Review and submission", labels: [] },
];
const EMPTY: HubApplication = { sections: {}, reference: "", status: "Draft" };
function hasData(row: FieldValues) {
  return Object.values(row).some((value) => value.trim() && value !== "false");
}

export function BeldiumOnboarding({
  platform,
  initialRegulatory = false,
}: {
  platform: "finance" | "compliance";
  initialRegulatory?: boolean;
}) {
  const { applications, updateApplication } = useWorkspace();
  const [regulatory, setRegulatory] = useState(initialRegulatory);
  const [step, setStep] = useState(0);
  const upload = useRef<HTMLInputElement>(null);
  const hub = platform === "finance" ? "finance" : regulatory ? "regulatory" : "compliance";
  const application = applications[hub] ?? EMPTY;
  const sections =
    platform === "finance"
      ? FINANCE_SECTIONS
      : regulatory
        ? REGULATORY_SECTIONS
        : COMPLIANCE_SECTIONS;
  const section = sections[step];
  if (!section) return null;
  const classification = application.sections["0"]?.[0]?.["Institution classification"] ?? "";
  const last = step === sections.length - 1;
  const documentsStep = platform === "finance" ? 10 : regulatory ? 3 : 5;
  const declarationStep = platform === "finance" ? 11 : regulatory ? 3 : 8;
  const repeatable =
    platform === "finance"
      ? [3, 5, 10].includes(step)
      : regulatory
        ? step === 2
        : [5, 6].includes(step);
  const rows = application.sections[String(step)] ?? [{}];
  const done = sections.filter((_, index) =>
    (application.sections[String(index)] ?? []).some(hasData),
  ).length;
  const change = (rowIndex: number, label: string, value: string) => {
    const next = rows.map((row, index) => {
      if (index !== rowIndex) return row;
      if (label === "File")
        return {
          ...row,
          [label]: value,
          "Verification status": "Pending",
          "File version": String((Number(row["File version"]) || 0) + 1),
          "Upload date": new Date().toISOString().slice(0, 10),
          "Resubmission history": row["File"]
            ? `${row["Resubmission history"] ?? ""}\nReplaced ${row["File"]} on ${new Date().toISOString()}`.trim()
            : "Initial submission",
        };
      return { ...row, [label]: value };
    });
    updateApplication(hub, {
      ...application,
      status: "Draft",
      sections: { ...application.sections, [String(step)]: next },
    });
  };
  const changeRows = (next: FieldValues[]) =>
    updateApplication(hub, {
      ...application,
      status: "Draft",
      sections: { ...application.sections, [String(step)]: next },
    });
  const declarations = sections[declarationStep]?.labels ?? [];
  const submit = () => {
    const missing = sections
      .slice(0, -1)
      .findIndex((_, index) => !(application.sections[String(index)] ?? []).some(hasData));
    if (missing >= 0) {
      setStep(missing);
      toast.error(`Complete ${sections[missing]?.title} before submission.`);
      return;
    }
    if (
      !declarationsConfirmed(declarations, application.sections[String(declarationStep)]?.[0] ?? {})
    ) {
      setStep(declarationStep);
      toast.error("Confirm all declarations before submission.");
      return;
    }
    const identity = application.sections["0"]?.[0] ?? {};
    if (
      !identity[
        platform === "finance" || !regulatory
          ? "Registered legal name"
          : "Official institutional name"
      ]?.trim()
    ) {
      setStep(0);
      toast.error("Enter the registered institutional name.");
      return;
    }
    const reference =
      application.reference ||
      `BLD-${platform === "finance" ? "FIN" : regulatory ? "REG" : "FCO"}-${new Date().getUTCFullYear()}-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;
    updateApplication(hub, { ...application, reference, status: "Submitted" });
    toast.success("Application marked as submitted in this browser. Your reference is ready.");
  };
  const importDraft = async (file: File) => {
    try {
      const parsed: unknown = JSON.parse(await file.text());
      if (
        !parsed ||
        typeof parsed !== "object" ||
        !("hub" in parsed) ||
        parsed.hub !== hub ||
        !("application" in parsed)
      )
        throw new Error();
      const candidate = parsed.application;
      if (
        !candidate ||
        typeof candidate !== "object" ||
        !("sections" in candidate) ||
        !candidate.sections ||
        typeof candidate.sections !== "object"
      )
        throw new Error();
      for (const [key, value] of Object.entries(candidate.sections)) {
        if (
          !/^\d+$/.test(key) ||
          Number(key) >= sections.length ||
          !Array.isArray(value) ||
          value.some(
            (row) =>
              !row ||
              typeof row !== "object" ||
              Object.values(row).some((item) => typeof item !== "string"),
          )
        )
          throw new Error();
      }
      updateApplication(hub, {
        sections: candidate.sections as HubApplication["sections"],
        reference: "",
        status: "Draft",
      });
      setStep(0);
      toast.success("Draft imported. Review your application before submission.");
    } catch {
      toast.error("Choose a valid draft exported from this onboarding pathway.");
    }
  };
  const documentTypes =
    sections[documentsStep]?.labels.filter(
      (label) => !DOCUMENT_FIELDS.includes(label) && fieldIsVisible(label, {}, classification),
    ) ?? [];
  return (
    <div>
      <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="font-heading text-xl font-semibold text-foreground">
            {platform === "finance"
              ? "Institutional Onboarding Application"
              : regulatory
                ? "Regulatory Organisation Onboarding"
                : "Compliance Organisation Onboarding"}
          </h2>
          <p className="mt-2 text-xs text-muted-foreground">
            Held in this browser tab only until the finance service is live. Export your draft to
            keep it. No email is sent and no file is stored.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => downloadJson(`${hub}-draft.json`, { hub, application })}
          >
            <Download /> Export Draft
          </Button>
          <Button variant="outline" size="sm" onClick={() => upload.current?.click()}>
            <Upload /> Import Draft
          </Button>
          <input
            ref={upload}
            type="file"
            accept="application/json"
            className="hidden"
            aria-label="Import onboarding draft"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) void importDraft(file);
              e.target.value = "";
            }}
          />
        </div>
      </div>
      {platform === "compliance" && (
        <label className="mb-6 block max-w-md space-y-2 text-sm">
          Institutional pathway
          <select
            aria-label="Institutional pathway"
            value={regulatory ? "regulatory" : "compliance"}
            onChange={(e) => {
              setRegulatory(e.target.value === "regulatory");
              setStep(0);
            }}
            className="block h-10 w-full rounded-md border border-input bg-background px-3"
          >
            <option value="compliance">Compliance Organisation</option>
            <option value="regulatory">Regulatory or Oversight Organisation</option>
          </select>
        </label>
      )}
      <div className="mb-6">
        <div className="mb-2 flex justify-between gap-2 text-xs text-muted-foreground">
          <span>
            Section {step + 1} of {sections.length}
          </span>
          <span>{done} sections started</span>
        </div>
        <Progress value={(done / sections.length) * 100} className="h-2" />
      </div>
      <div className="grid items-start gap-8 lg:grid-cols-[280px_minmax(0,1fr)]">
        <aside className="min-w-0">
          <select
            aria-label="Onboarding section"
            className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm lg:hidden"
            value={step}
            onChange={(e) => setStep(Number(e.target.value))}
          >
            {sections.map((item, index) => (
              <option key={item.title} value={index}>
                {index + 1}. {item.title}
              </option>
            ))}
          </select>
          <nav aria-label="Application sections" className="hidden space-y-1 lg:block">
            {sections.map((item, index) => (
              <Button
                key={item.title}
                variant={index === step ? "secondary" : "ghost"}
                onClick={() => setStep(index)}
                className="h-auto w-full justify-start whitespace-normal py-3 text-left text-xs"
              >
                <span className="w-5 shrink-0">
                  {(application.sections[String(index)] ?? []).some(hasData) ? (
                    <Check className="h-4 w-4" />
                  ) : (
                    index + 1
                  )}
                </span>
                {item.title}
              </Button>
            ))}
          </nav>
        </aside>
        <section className="min-w-0 border-t border-border pt-5">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-semibold">
              {step + 1}. {section.title}
            </h2>
            {repeatable && (
              <Button variant="outline" size="sm" onClick={() => changeRows([...rows, {}])}>
                <Plus /> Add{" "}
                {step === documentsStep
                  ? "Document"
                  : platform === "finance" && step === 3
                    ? "Licence"
                    : platform === "finance" && step === 5
                      ? "Product"
                      : "Record"}
              </Button>
            )}
          </div>
          {application.status === "Submitted" && (
            <div
              role="status"
              className="mb-6 space-y-3 border-l-4 border-success bg-secondary p-4"
            >
              <Badge>Submitted for independent review</Badge>
              <p className="break-all text-sm font-semibold">{application.reference}</p>
              <Button asChild variant="outline" size="sm">
                <Link to={platform === "finance" ? "/finance/operator" : "/finance/partner"}>
                  View Application Tracking
                </Link>
              </Button>
            </div>
          )}
          {isExemptInstitution(classification) && step === 2 && (
            <p className="mb-5 text-sm text-muted-foreground">
              Sovereign / multilateral pathway: natural-person beneficial ownership evidence is
              exempt; record applicable institutional governance.
            </p>
          )}
          {platform === "finance" && step === 4 && (
            <p className="mb-5 text-xs text-muted-foreground">
              Financial capacity is declared, not independently verified.
            </p>
          )}
          {regulatory && step === 2 && (
            <p className="mb-5 text-xs text-muted-foreground">
              Delegated authority remains subject to independent confirmation.
            </p>
          )}
          {!(last && platform !== "finance") &&
            rows.map((row, rowIndex) => {
              let labels = section.labels;
              if (step === documentsStep && !regulatory) labels = DOCUMENT_FIELDS;
              if (platform === "finance" && step === 7) labels = [];
              labels = labels.filter((label) => fieldIsVisible(label, row, classification));
              return (
                <div key={rowIndex} className="mb-8 space-y-5 border-b border-border pb-6">
                  {repeatable && (
                    <div className="flex items-center justify-between text-sm font-medium">
                      <span>Record {rowIndex + 1}</span>
                      {rows.length > 1 && (
                        <Button
                          aria-label={`Remove record ${rowIndex + 1}`}
                          title="Remove record"
                          variant="ghost"
                          size="icon"
                          onClick={() => changeRows(rows.filter((_, index) => index !== rowIndex))}
                        >
                          <Trash2 />
                        </Button>
                      )}
                    </div>
                  )}
                  {platform === "finance" && step === 6 && (
                    <FieldEditor
                      label="Sector experience pathway"
                      value={row["Sector experience pathway"] ?? ""}
                      onChange={(value) => change(rowIndex, "Sector experience pathway", value)}
                    />
                  )}
                  {platform === "finance" && step === 7 ? (
                    <>
                      <div className="space-y-4">
                        {section.labels.map((label) => (
                          <FieldEditor
                            key={label}
                            label={label}
                            value={row[label] ?? ""}
                            choices={["Mandatory", "Conditional", "Optional"]}
                            onChange={(value) => change(rowIndex, label, value)}
                          />
                        ))}
                      </div>
                      <FieldEditor
                        label="Institution-specific application form"
                        value={row["Institution-specific application form"] ?? ""}
                        onChange={(value) =>
                          change(rowIndex, "Institution-specific application form", value)
                        }
                      />
                      <FieldEditor
                        label="Direct lending checklist"
                        value={row["Direct lending checklist"] ?? ""}
                        onChange={(value) => change(rowIndex, "Direct lending checklist", value)}
                      />
                    </>
                  ) : platform === "compliance" && !regulatory && step === 2 ? (
                    <div className="grid gap-4 sm:grid-cols-2">
                      {labels.map((label) => (
                        <div key={label} className="flex items-start gap-3">
                          <Checkbox
                            id={`service-${label}`}
                            checked={row[label] === "true"}
                            onCheckedChange={(checked) =>
                              change(rowIndex, label, String(checked === true))
                            }
                          />
                          <Label htmlFor={`service-${label}`} className="leading-5">
                            {label}
                          </Label>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <FieldGrid
                      labels={labels}
                      values={row}
                      onChange={(label, value) => change(rowIndex, label, value)}
                      declaration={step === declarationStep}
                      lockedLabels={
                        step === documentsStep
                          ? [
                              "Verification status",
                              "Reviewer findings",
                              "Upload date",
                              "Resubmission history",
                              "File version",
                            ]
                          : []
                      }
                    />
                  )}
                  {step === documentsStep && !regulatory && (
                    <>
                      <FieldEditor
                        label="Required document category"
                        choices={documentTypes}
                        value={row["Required document category"] ?? ""}
                        onChange={(value) => change(rowIndex, "Required document category", value)}
                      />
                      <FieldEditor
                        label="Requirement classification"
                        value={row["Requirement classification"] ?? ""}
                        onChange={(value) => change(rowIndex, "Requirement classification", value)}
                      />
                      <p className="text-xs text-muted-foreground">
                        Files are selected for this demonstration, not securely uploaded. Do not
                        select sensitive documents.
                      </p>
                    </>
                  )}
                  {platform === "finance" && step === 4 && (
                    <FieldGrid
                      labels={["Capacity verification", "Access classification"]}
                      values={row}
                      onChange={(label, value) => change(rowIndex, label, value)}
                    />
                  )}
                  {platform === "finance" && step === 9 && (
                    <FieldGrid
                      labels={[
                        "Applicable FATF reference framework",
                        "Applicable IFC Performance Standards",
                        "Applicable OECD responsible sourcing guidance",
                      ]}
                      values={row}
                      onChange={(label, value) => change(rowIndex, label, value)}
                    />
                  )}
                </div>
              );
            })}
          {last && (
            <div className="mt-6 space-y-6">
              <h3 className="font-semibold">Application Review</h3>
              {sections.slice(0, -1).map((item, index) => (
                <div key={item.title} className="border-b border-border pb-5">
                  <div className="mb-3 flex items-start justify-between gap-2">
                    <h4 className="text-sm font-semibold">
                      {index + 1}. {item.title}
                    </h4>
                    <Button size="sm" variant="ghost" onClick={() => setStep(index)}>
                      <Edit3 /> Edit
                    </Button>
                  </div>
                  {(application.sections[String(index)] ?? []).length === 0 ? (
                    <p className="text-xs text-muted-foreground">Not completed</p>
                  ) : (
                    (application.sections[String(index)] ?? []).map((row, i) => (
                      <dl key={i} className="mb-3 grid gap-2 text-xs sm:grid-cols-2">
                        {Object.entries(row)
                          .filter(([label]) => fieldIsVisible(label, row, classification))
                          .map(([label, value]) => (
                            <div key={label} className="min-w-0">
                              <dt className="text-muted-foreground">{label}</dt>
                              <dd className="whitespace-pre-wrap break-words font-medium">
                                {value === "true"
                                  ? "Confirmed"
                                  : value === "false"
                                    ? "Not confirmed"
                                    : value || "Not provided"}
                              </dd>
                            </div>
                          ))}
                      </dl>
                    ))
                  )}
                </div>
              ))}
              <Button onClick={submit} disabled={application.status === "Submitted"}>
                <Send /> Submit Application
              </Button>
            </div>
          )}
          <div className="mt-8 flex flex-wrap justify-between gap-3 border-t border-border pt-5">
            <Button
              variant="outline"
              disabled={step === 0}
              onClick={() => setStep((previous) => previous - 1)}
            >
              Previous
            </Button>
            {!last && (
              <Button onClick={() => setStep((previous) => previous + 1)}>Next Section</Button>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
