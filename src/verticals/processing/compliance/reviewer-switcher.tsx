import { Link } from "@tanstack/react-router";
import { Lock } from "lucide-react";

import { Panel } from "@/shared/sectors/processing/bpc";
import { DECISION_AUTHORITY } from "@/shared/sectors/processing/practice/data";
import { mutate } from "@/shared/sectors/processing/practice/store";
import { SelectField } from "@/shared/sectors/processing/practice/ui";
import type { ReviewerContext } from "./reviewer";

export function ReviewerSwitcher({ ctx }: { ctx: ReviewerContext }) {
  const { db, reviewer, readOnly } = ctx;
  if (readOnly) {
    return (
      <Panel className="flex items-center gap-2 p-4 text-sm text-muted-foreground">
        <Lock className="size-4" /> Oversight role: you can read every verification record but
        cannot record findings, requests or decisions.
      </Panel>
    );
  }
  return (
    <Panel className="grid gap-4 p-4 sm:grid-cols-[1fr_2fr] sm:items-end">
      <SelectField
        label="Acting as reviewer profile"
        value={reviewer.email}
        placeholder="Choose a profile"
        options={db.reviewers.map((r) => ({ value: r.email, label: `${r.name} · ${r.role}` }))}
        onChange={(email) =>
          email &&
          mutate((d) => {
            d.activeReviewer = email;
          })
        }
      />
      <div className="text-xs text-muted-foreground">
        <p>
          <span className="font-medium text-foreground">{reviewer.role}</span>
          {DECISION_AUTHORITY.includes(reviewer.role)
            ? " · can issue authorised decisions"
            : " · may recommend decisions only"}
        </p>
        <p className="mt-1">Scope: {reviewer.scope.join(" · ")}</p>
        <p className="mt-1">
          Received an invitation code?{" "}
          <Link to="/processing/activate" className="font-semibold text-primary underline">
            Activate an invited reviewer profile
          </Link>
        </p>
      </div>
    </Panel>
  );
}
