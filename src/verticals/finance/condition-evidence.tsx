import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FieldGrid } from "@/verticals/finance/field-editor";
import {
  CONDITION_FIELDS,
  conditionCanResolve,
  type FieldValues,
} from "@/verticals/finance/fields";
import { useWorkspace } from "@/verticals/finance/workspace";
import { useBeldium } from "@/verticals/finance/store";
import type { ComplianceCondition } from "@/verticals/finance/data";
export function ConditionEvidence({
  condition,
  reviewer = false,
  readOnly = false,
  actor = "Authorised Reviewer",
}: {
  condition: ComplianceCondition;
  reviewer?: boolean;
  readOnly?: boolean;
  actor?: string;
}) {
  const { records, saveRecord } = useWorkspace();
  const { resubmitConditionDoc, resolveCondition } = useBeldium();
  const key = `condition/${condition.id}`;
  const entries = records[key] ?? [];
  const [values, setValues] = useState<FieldValues>(
    entries[0]?.values ?? {
      Institution: condition.institutionId,
      "Specific approval condition": condition.title,
      "Required document or action": condition.requirement,
    },
  );
  return (
    <details className="mt-3 w-full border-t border-border pt-3">
      <summary className="cursor-pointer text-xs font-medium">
        {reviewer ? "Review Evidence & Condition Details" : "Condition Details & Resubmission"}
      </summary>
      <div className="mt-5 space-y-5">
        <FieldGrid
          labels={CONDITION_FIELDS}
          values={values}
          onChange={(label, value) => setValues((previous) => ({ ...previous, [label]: value }))}
          disabled={!reviewer || readOnly}
        />
        {!reviewer && condition.status !== "Resolved" && (
          <div className="space-y-3">
            <label className="block space-y-2 text-sm">
              Replacement evidence
              <Input
                type="file"
                aria-label={`Replacement evidence ${condition.id}`}
                accept=".pdf,.png,.jpg,.docx"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;
                  resubmitConditionDoc(condition.id, file.name);
                  saveRecord(key, {
                    id: crypto.randomUUID().slice(0, 8),
                    values: {
                      ...values,
                      File: file.name,
                      "File version": String(entries.length + 1),
                      "Verification status": "Pending",
                    },
                    updatedAt: new Date().toISOString(),
                  });
                  toast.success("Demonstration evidence attached to the original condition.");
                }}
              />
            </label>
            <p className="text-xs text-muted-foreground">
              Session-only file reference; do not select sensitive documents.
            </p>
          </div>
        )}
        {reviewer && (
          <div className="flex flex-wrap gap-2">
            <Button
              disabled={readOnly}
              variant="outline"
              onClick={() => {
                saveRecord(key, {
                  id: crypto.randomUUID().slice(0, 8),
                  values,
                  updatedAt: new Date().toISOString(),
                });
                toast.success("Condition review recorded.");
              }}
            >
              Save Evidence Decision
            </Button>
            <Button
              disabled={readOnly || condition.status !== "Resubmitted"}
              onClick={() => {
                if (
                  !conditionCanResolve(
                    values["Evidence decision"] ?? "",
                    values["Resolution notes"] ?? "",
                  )
                ) {
                  toast.error(
                    "Accept the evidence and enter resolution notes before resolving this condition.",
                  );
                  return;
                }
                saveRecord(key, {
                  id: crypto.randomUUID().slice(0, 8),
                  values: { ...values, Status: "Resolved" },
                  updatedAt: new Date().toISOString(),
                });
                resolveCondition(condition.id, actor);
                toast.success("Condition resolved with evidence and resolution notes.");
              }}
            >
              Mark Condition as Resolved
            </Button>
          </div>
        )}
        <h4 className="text-sm font-semibold">Evidence and decision history</h4>
        {entries.length === 0 ? (
          <p className="text-xs text-muted-foreground">No resubmission history in this session.</p>
        ) : (
          entries.map((entry) => (
            <div key={entry.id} className="space-y-1 border-b border-border pb-3 text-xs">
              <p className="break-all font-medium">
                {entry.values["File"] ?? entry.values["Evidence decision"] ?? "Review recorded"}
              </p>
              <p>
                {entry.values["File version"] ? `Version ${entry.values["File version"]} · ` : ""}
                {entry.updatedAt}
              </p>
              <p>{entry.values["Resolution notes"]}</p>
            </div>
          ))
        )}
      </div>
    </details>
  );
}
