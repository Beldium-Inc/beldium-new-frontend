import * as React from "react";
import { useNavigate } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { PageHeader, Panel } from "@/shared/sectors/processing/bpc";
import { INVITATIONS, type Invitation } from "@/shared/sectors/processing/practice/data";
import { audit, mutate, readDb } from "@/shared/sectors/processing/practice/store";
import { CheckField, PracticeBanner, TextField } from "@/shared/sectors/processing/practice/ui";
import { useAppState } from "@/shared/sectors/processing/store";

const ACKNOWLEDGEMENTS = [
  ["identity", "I confirm the identity details above are mine."],
  ["role", "I accept the assigned role and will not exceed its authority."],
  ["scope", "I accept the assigned verification scope."],
] as const;

/**
 * Activate an administrator-issued reviewer invitation: validate the code,
 * confirm identity, accept the assigned role and scope. The Beldium account
 * is already real (the person is signed in); the reviewer role and scope are
 * practice data until the API issues invitations with them.
 */
export function ActivateReviewer() {
  const navigate = useNavigate();
  const { user } = useAppState();
  const [code, setCode] = React.useState("");
  const [invitation, setInvitation] = React.useState<Invitation | null>(null);
  const [phone, setPhone] = React.useState("");
  const [ack, setAck] = React.useState({ identity: false, role: false, scope: false });
  const [error, setError] = React.useState("");

  if (user?.role !== "operator") {
    return (
      <Panel className="p-5 text-sm text-muted-foreground">
        Reviewer invitations are activated by compliance operators. Oversight accounts read the
        verification record without a reviewer profile.
      </Panel>
    );
  }

  function validate(e: React.FormEvent) {
    e.preventDefault();
    const found = INVITATIONS.find((x) => x.code === code.trim().toUpperCase());
    if (!found)
      return setError(
        "Invitation code not recognised. Invitations can only be issued by an authorized Beldium administrator.",
      );
    if (readDb().reviewers.some((r) => r.email === found.email))
      return setError(
        "This invitation has already been activated. Choose the profile on the verification page.",
      );
    setError("");
    setInvitation(found);
  }

  function activate(e: React.FormEvent) {
    e.preventDefault();
    if (!invitation) return;
    if (!phone.trim()) return setError("Enter a phone number.");
    if (!ack.identity || !ack.role || !ack.scope)
      return setError("Confirm identity, assigned role and assigned scope to continue.");
    const inv = invitation;
    mutate((db) => {
      db.reviewers = db.reviewers.filter((r) => r.email !== inv.email);
      db.reviewers.push({
        email: inv.email,
        name: inv.name,
        phone: phone.trim(),
        title: inv.title,
        employer: inv.employer,
        sector: inv.sector,
        supervisor: inv.supervisor,
        role: inv.role,
        scope: inv.scope,
        personnelRef: `BPC-PER-${inv.code.slice(-4)}`,
      });
      db.activeReviewer = inv.email;
      audit(
        db,
        inv.name,
        inv.role,
        "Reviewer profile activated",
        inv.code,
        "Invitation validated; role and scope accepted as assigned by administrator.",
      );
    });
    navigate({ to: "/processing/verification" });
  }

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <PageHeader
        eyebrow="Processing compliance"
        title="Activate an invited reviewer profile"
        description="Authorized invitation → validate → confirm identity → accept role → confirm scope."
      />
      <PracticeBanner>
        Your Beldium sign in is real. The reviewer role and verification scope an invitation sets
        are practice data until the API issues invitations with them. Practice codes: BPC-INV-4821
        (reviewer) and BPC-INV-7305 (environmental reviewer).
      </PracticeBanner>
      <Panel className="p-5">
        {!invitation ? (
          <form onSubmit={validate} className="space-y-4">
            <TextField
              label="Invitation code"
              value={code}
              onChange={setCode}
              placeholder="BPC-INV-0000"
            />
            {error ? (
              <p role="alert" className="text-sm text-destructive">
                {error}
              </p>
            ) : null}
            <Button type="submit" className="w-full">
              Validate invitation
            </Button>
          </form>
        ) : (
          <form onSubmit={activate} className="space-y-4">
            <div className="grid gap-3 rounded-xl border border-border bg-muted p-4 text-sm sm:grid-cols-2">
              {(
                [
                  ["Full name", invitation.name],
                  ["Work email", invitation.email],
                  ["Job title", invitation.title],
                  ["Employer", invitation.employer],
                  ["Assigned sector", invitation.sector],
                  ["Supervisor", invitation.supervisor],
                  ["Assigned role", invitation.role],
                ] as const
              ).map(([k, v]) => (
                <div key={k}>
                  <p className="text-[11px] text-muted-foreground">{k}</p>
                  <p className="font-medium">{v}</p>
                </div>
              ))}
              <div className="sm:col-span-2">
                <p className="text-[11px] text-muted-foreground">Assigned verification scope</p>
                <p className="font-medium">{invitation.scope.join(" · ")}</p>
              </div>
            </div>
            <p className="text-xs text-muted-foreground">
              Identity, role and scope are set by the issuing administrator and cannot be edited
              here.
            </p>
            <TextField label="Phone number" type="tel" value={phone} onChange={setPhone} />
            {ACKNOWLEDGEMENTS.map(([k, label]) => (
              <CheckField key={k} checked={ack[k]} onChange={(v) => setAck({ ...ack, [k]: v })}>
                {label}
              </CheckField>
            ))}
            {error ? (
              <p role="alert" className="text-sm text-destructive">
                {error}
              </p>
            ) : null}
            <Button type="submit" className="w-full">
              Activate reviewer profile
            </Button>
          </form>
        )}
      </Panel>
    </div>
  );
}
