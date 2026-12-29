import * as React from "react";
import { Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { PageHeader, Panel } from "@/shared/sectors/processing/bpc";
import { PERSONNEL_ROLES, rid } from "@/shared/sectors/processing/practice/data";
import { usePracticeOperator } from "@/verticals/processing/practice/operator";
import { audit, mutate, SELF_ID } from "@/shared/sectors/processing/practice/store";
import {
  DataTable,
  Loading,
  MultiChips,
  PracticeBanner,
  SelectField,
  StatusPill,
  TextField,
} from "@/shared/sectors/processing/practice/ui";

/**
 * Plant personnel and the facilities each may see. Real sign-in access for
 * colleagues is managed on the Team page; this register adds the facility
 * assignment the API does not hold yet.
 */
export function PersonnelScreen() {
  const ctx = usePracticeOperator();
  const [f, setF] = React.useState({ name: "", email: "", role: "" });
  const [assigned, setAssigned] = React.useState<string[]>([]);
  const [error, setError] = React.useState("");
  if (!ctx) return <Loading />;
  const { db, app, actor } = ctx;
  const facilities = (app?.facilities ?? []).map((x) => ({ ref: x.ref, name: x.name }));
  const list = db.personnel[SELF_ID] ?? [];

  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="Operator workspace"
        title="Organization personnel"
        description="Personnel belong to your organization and see only assigned facilities. Membership never grants Beldium Compliance Officer privileges."
      />
      <PracticeBanner>
        This register does not send invitations. To give a colleague a real Beldium sign in, use{" "}
        <Link to="/processing/processor/team" className="font-semibold underline">
          Team
        </Link>
        .
      </PracticeBanner>
      <Panel className="p-5">
        <h2 className="font-semibold">Add personnel</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          <TextField label="Full name" value={f.name} onChange={(v) => setF({ ...f, name: v })} />
          <TextField
            label="Work email"
            value={f.email}
            onChange={(v) => setF({ ...f, email: v })}
          />
          <SelectField
            label="Role"
            value={f.role}
            onChange={(v) => setF({ ...f, role: v })}
            options={PERSONNEL_ROLES}
          />
        </div>
        <div className="mt-3">
          <MultiChips
            label="Assigned facilities"
            options={facilities.map((x) => x.name)}
            value={assigned}
            onChange={setAssigned}
          />
        </div>
        {error ? (
          <p role="alert" className="mt-2 text-sm text-destructive">
            {error}
          </p>
        ) : null}
        <Button
          className="mt-3"
          onClick={() => {
            if (!f.name || !/^\S+@\S+\.\S+$/.test(f.email) || !f.role)
              return setError("Name, valid email and role are required.");
            setError("");
            mutate((d) => {
              (d.personnel[SELF_ID] ??= []).push({
                id: rid("P"),
                ...f,
                facilities: facilities.filter((x) => assigned.includes(x.name)).map((x) => x.ref),
                status: "Invited",
              });
              audit(
                d,
                actor,
                "Processing Organization Administrator",
                "Personnel added",
                f.email,
                f.role,
              );
            });
            setF({ name: "", email: "", role: "" });
            setAssigned([]);
          }}
        >
          Add to register
        </Button>
      </Panel>
      <DataTable
        head={["Name", "Email", "Role", "Assigned facilities", "Status"]}
        rows={list.map((p) => [
          p.name,
          p.email,
          p.role,
          p.facilities.map((r) => facilities.find((x) => x.ref === r)?.name ?? r).join(", ") ||
            "None",
          <StatusPill key="s" status={p.status} />,
        ])}
      />
    </div>
  );
}
