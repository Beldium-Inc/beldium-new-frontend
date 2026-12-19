import { useState } from "react";
import { Download, Edit3, Plus, Save } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FieldGrid } from "@/verticals/finance/field-editor";
import { downloadJson, useWorkspace, type WorkspaceRecord } from "@/verticals/finance/workspace";
import {
  REVIEW_SECTIONS,
  REVIEW_FIELDS,
  requirementCanPass,
  type FieldValues,
} from "@/verticals/finance/fields";
import type { DashboardSection } from "@/verticals/finance/dashboard-fields";

export function RecordWorkspace({
  section,
  scope,
  readOnly = false,
}: {
  section: DashboardSection;
  scope: string;
  readOnly?: boolean;
}) {
  const { records, saveRecord } = useWorkspace();
  const key = `${scope}/${section.id}`;
  const entries = records[key] ?? [];
  const [values, setValues] = useState<FieldValues>({});
  const [id, setId] = useState("");
  const [editing, setEditing] = useState(false);
  const save = () => {
    if (readOnly) return;
    if (!Object.values(values).some((value) => value.trim())) {
      toast.error("Enter record details before saving.");
      return;
    }
    if (
      !requirementCanPass(
        values["Review status"] ?? "",
        values["Mandatory evidence"] ?? "",
        values["Material deficiency"] ?? "",
      )
    ) {
      toast.error(
        "A review cannot pass with missing mandatory evidence or an unresolved material deficiency.",
      );
      return;
    }
    const record: WorkspaceRecord = {
      id: id || crypto.randomUUID().slice(0, 8).toUpperCase(),
      values,
      updatedAt: new Date().toISOString(),
    };
    saveRecord(key, record);
    setId(record.id);
    setEditing(false);
    toast.success("Demonstration record saved for this session.");
  };
  return (
    <section className="min-w-0 border-t border-border py-5">
      <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold">{section.title}</h2>
          <p className="mt-1 text-xs text-muted-foreground">
            {entries.length} session record{entries.length === 1 ? "" : "s"}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            size="sm"
            disabled={entries.length === 0}
            onClick={() => downloadJson(`${section.id}-records.json`, entries)}
          >
            <Download /> Export
          </Button>
          <Button
            size="sm"
            disabled={readOnly}
            onClick={() => {
              setValues({});
              setId("");
              setEditing(true);
            }}
          >
            <Plus /> New Record
          </Button>
        </div>
      </div>
      {entries.length === 0 && !editing && (
        <div className="py-8 text-sm text-muted-foreground">
          No {section.title.toLowerCase()} records.
        </div>
      )}
      {!editing &&
        entries.map((entry) => (
          <article key={entry.id} className="mb-4 border-b border-border pb-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <strong className="text-sm">{entry.id}</strong>
                <Badge variant="outline">
                  {entry.values["Status"] ?? entry.values["Review status"] ?? "Recorded"}
                </Badge>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setValues(entry.values);
                  setId(entry.id);
                  setEditing(true);
                }}
              >
                <Edit3 /> {readOnly ? "View" : "Edit"}
              </Button>
            </div>
            <dl className="grid gap-3 text-xs sm:grid-cols-2 lg:grid-cols-3">
              {Object.entries(entry.values).map(([label, value]) => (
                <div key={label} className="min-w-0">
                  <dt className="text-muted-foreground">{label}</dt>
                  <dd className="whitespace-pre-wrap break-words font-medium">{value || "—"}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-xs text-muted-foreground">
              Updated {new Date(entry.updatedAt).toLocaleString()}
            </p>
          </article>
        ))}
      {editing && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            save();
          }}
          className="space-y-6"
        >
          <FieldGrid
            labels={section.fields}
            values={values}
            onChange={(label, value) => setValues((previous) => ({ ...previous, [label]: value }))}
            disabled={readOnly}
          />
          <div className="flex flex-wrap gap-2">
            <Button type="submit" disabled={readOnly}>
              <Save /> Save Record
            </Button>
            <Button variant="outline" type="button" onClick={() => setEditing(false)}>
              Cancel
            </Button>
          </div>
        </form>
      )}
    </section>
  );
}

export function ApplicationTracking({ platform }: { platform: "finance" | "compliance" }) {
  const { applications } = useWorkspace();
  const visible = Object.entries(applications).filter(
    ([key]) => platform === "compliance" || key === "finance",
  );
  return (
    <section className="mb-6 border-y border-border py-5">
      <h2 className="mb-3 text-base font-semibold">Onboarding Application Tracking</h2>
      {visible.length === 0 ? (
        <p className="text-xs text-muted-foreground">No onboarding applications in this session.</p>
      ) : (
        visible.map(([hub, application]) => (
          <details key={hub} className="mb-3">
            <summary className="cursor-pointer text-sm font-medium">
              {hub === "finance"
                ? "Financing Institution"
                : hub === "regulatory"
                  ? "Regulatory Organisation"
                  : "Compliance Organisation"}{" "}
              · {application.reference || "Draft"} · {application.status}
            </summary>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {Object.values(application.sections)
                .flat()
                .map((row, index) => (
                  <dl key={index} className="space-y-2 text-xs">
                    {Object.entries(row).map(([label, value]) => (
                      <div key={label}>
                        <dt className="text-muted-foreground">{label}</dt>
                        <dd className="break-words">
                          {value === "true" ? "Confirmed" : value || "—"}
                        </dd>
                      </div>
                    ))}
                  </dl>
                ))}
            </div>
          </details>
        ))
      )}
      <Button asChild variant="outline" size="sm" className="mt-3">
        <Link
          to={
            platform === "finance" ? "/finance/operator/onboarding" : "/finance/partner/onboarding"
          }
          search={platform === "finance" ? {} : { pathway: "compliance" as const }}
        >
          Open Onboarding
        </Link>
      </Button>
    </section>
  );
}

export function ReviewCase({ readOnly }: { readOnly: boolean }) {
  const [institution, setInstitution] = useState("FIN-001");
  const [reviewSection, setReviewSection] = useState(
    REVIEW_SECTIONS[0] ?? "Corporate verification",
  );
  const { records } = useWorkspace();
  const completed = REVIEW_SECTIONS.filter((title) =>
    records[`review/${institution}/${title}`]?.some((record) =>
      ["Passed", "Not Applicable"].includes(record.values["Review status"] ?? ""),
    ),
  ).length;
  return (
    <div className="mt-6">
      <div className="mb-5 flex flex-wrap gap-4">
        <label className="space-y-2 text-sm">
          Institution
          <select
            aria-label="Review institution"
            value={institution}
            onChange={(e) => setInstitution(e.target.value)}
            className="block h-10 w-full rounded-md border border-input bg-background px-3"
          >
            <option>FIN-001</option>
            <option>FIN-002</option>
            <option>FIN-003</option>
          </select>
        </label>
        <label className="min-w-0 flex-1 space-y-2 text-sm">
          Independent review section
          <select
            aria-label="Independent review section"
            value={reviewSection}
            onChange={(e) => setReviewSection(e.target.value)}
            className="block h-10 w-full min-w-0 rounded-md border border-input bg-background px-3"
          >
            {REVIEW_SECTIONS.map((title) => (
              <option key={title}>{title}</option>
            ))}
          </select>
        </label>
      </div>
      <p className="mb-4 text-xs text-muted-foreground">
        {completed} of 12 review sections completed · No automatic compliance score
      </p>
      <RecordWorkspace
        key={`${institution}/${reviewSection}`}
        scope={`review/${institution}`}
        section={{ id: reviewSection, title: reviewSection, fields: REVIEW_FIELDS }}
        readOnly={readOnly}
      />
    </div>
  );
}
