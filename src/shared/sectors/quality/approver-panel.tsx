import * as React from "react";
import { toast } from "sonner";

import {
  useApproverStatus,
  useCloseAwayPeriod,
  useOpenAwayPeriod,
} from "@/lib/api/quality-approvals";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { FormField, StepDialog } from "./step-dialog";
import { Pill, SectionTitle, Surface } from "./ui";

const when = (iso: string) =>
  new Date(iso).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });

/**
 * Who may approve now. The deputy acts only during an away period, and an away
 * period always has a reason and a name on it. Hidden until the server has it.
 */
export function ApproverPanel() {
  const status = useApproverStatus();
  const close = useCloseAwayPeriod();
  const [opening, setOpening] = React.useState(false);
  const data = status.data;
  if (!data) return null;
  const away = data.away_now;

  return (
    <Surface className="mt-6">
      <SectionTitle
        title="Who approves now"
        action={
          <div className="flex gap-2">
            {away && data.can_close_away ? (
              <Button
                size="sm"
                variant="outline"
                disabled={close.isPending}
                onClick={() =>
                  close.mutate(away.id, {
                    onSuccess: () =>
                      toast.success("Away period ended. The deputy can no longer decide."),
                    onError: (error) => toast.error(error.message),
                  })
                }
              >
                End the away period
              </Button>
            ) : null}
            {!away && data.can_open_away ? (
              <Button size="sm" variant="outline" onClick={() => setOpening(true)}>
                Record time away
              </Button>
            ) : null}
          </div>
        }
      />
      <div className="space-y-3 px-6 py-5 text-sm">
        <p className="flex flex-wrap items-center gap-2">
          <span className="font-medium text-navy">{data.approver}</span>
          <Pill tone={away ? "warning" : "success"}>{away ? "Away" : "Approves now"}</Pill>
        </p>
        {data.deputy ? (
          <p className="flex flex-wrap items-center gap-2">
            <span className="font-medium text-navy">{data.deputy}</span>
            <Pill tone={away ? "success" : "neutral"}>
              {away ? "Deputy, may approve now" : "Deputy, not active"}
            </Pill>
          </p>
        ) : null}
        <p className="text-xs text-muted-foreground">
          {away
            ? `Away from ${when(away.starts_at)} to ${when(away.ends_at)}: ${away.reason}. Recorded by ${away.opened_by}. Requests the deputy raised still wait for the approver.`
            : "The deputy can decide only while an away period is open, and never on their own request."}
        </p>
        {data.periods.length ? (
          <details className="text-xs text-muted-foreground">
            <summary className="cursor-pointer font-medium">Earlier and planned time away</summary>
            <ul className="mt-2 space-y-1">
              {data.periods.map((period) => (
                <li key={period.id}>
                  {when(period.starts_at)} to {when(period.closed_at ?? period.ends_at)}:{" "}
                  {period.reason}. Recorded by {period.opened_by}.
                </li>
              ))}
            </ul>
          </details>
        ) : null}
      </div>
      {opening ? <AwayForm onClose={() => setOpening(false)} /> : null}
    </Surface>
  );
}

function AwayForm({ onClose }: { onClose: () => void }) {
  const open = useOpenAwayPeriod();
  const [from, setFrom] = React.useState("");
  const [to, setTo] = React.useState("");
  const [reason, setReason] = React.useState("");
  const ordered = Boolean(from && to) && new Date(from) < new Date(to);
  return (
    <StepDialog
      title="Record time away"
      description="The deputy can approve requests during this time. Your name and the reason are kept on the record."
      submitLabel="Record"
      ready={ordered && Boolean(reason.trim())}
      onClose={onClose}
      onSubmit={async () => {
        await open.mutateAsync({
          starts_at: new Date(from).toISOString(),
          ends_at: new Date(to).toISOString(),
          reason: reason.trim(),
        });
        toast.success("Time away recorded.");
      }}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField id="away-from" label="From">
          <Input
            id="away-from"
            type="datetime-local"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
          />
        </FormField>
        <FormField
          id="away-to"
          label="To"
          hint={from && to && !ordered ? "The end must be after the start." : undefined}
        >
          <Input
            id="away-to"
            type="datetime-local"
            value={to}
            onChange={(e) => setTo(e.target.value)}
          />
        </FormField>
      </div>
      <FormField id="away-reason" label="Reason">
        <Textarea id="away-reason" value={reason} onChange={(e) => setReason(e.target.value)} />
      </FormField>
    </StepDialog>
  );
}
