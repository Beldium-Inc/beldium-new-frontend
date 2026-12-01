import * as React from "react";
import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, FileText, Loader2, Paperclip, Send, Upload } from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/verticals/logistics/AppShell";
import { PageHeader, Panel, Pill } from "@/verticals/logistics/bits";
import { useApp } from "@/verticals/logistics/store";
import { ApiError } from "@/lib/api/errors";

export const Route = createFileRoute("/logistics/partner/requests")({
  head: () => ({
    meta: [
      { title: "Information requests | Beldium Logistics Partner Portal" },
      {
        name: "description",
        content:
          "Respond to Beldium compliance information requests and upload the exact missing documents.",
      },
      { property: "og:title", content: "Information requests | Beldium Logistics Partner Portal" },
      {
        property: "og:description",
        content: "Upload missing compliance documents and reply to reviewers.",
      },
    ],
  }),
  component: PartnerRequests,
});

function PartnerRequests() {
  const { requests, myCompany } = useApp();
  const mine = requests.filter((r) => r.companyId === myCompany?.id);

  return (
    <AppShell
      role="partner"
      breadcrumbs={[
        { label: myCompany?.name ?? "Your company", to: "/logistics/partner" },
        { label: "Information requests" },
      ]}
    >
      <PageHeader
        title="Information requests"
        description="Beldium compliance has asked for the items below. Upload each document and reply to close the request."
      />
      <div className="space-y-4">
        {mine.map((r) => (
          <RequestCard key={r.id} id={r.id} />
        ))}
        {mine.length === 0 ? (
          <Panel>
            <p className="py-6 text-center text-sm text-muted-foreground">
              No information requests. Beldium compliance will raise one here if it needs more
              evidence.
            </p>
          </Panel>
        ) : null}
      </div>
    </AppShell>
  );
}

const describe = (err: unknown) =>
  err instanceof ApiError || err instanceof Error ? err.message : "Please try again.";

function RequestCard({ id }: { id: string }) {
  const { requests, respondToRequest } = useApp();
  const req = requests.find((r) => r.id === id);
  // One file per requested item; a request with no listed items takes one file.
  const [files, setFiles] = React.useState<Record<string, File>>({});
  const [message, setMessage] = React.useState("");
  const [busy, setBusy] = React.useState(false);
  if (!req) return null;
  const open = req.status === "Open";
  const items = req.items.length ? req.items : [req.reason];
  const attached = Object.entries(files).map(([item, file]) => ({ item, file }));

  const submit = async () => {
    if (attached.length === 0) {
      toast.error("Attach at least one document before replying.");
      return;
    }
    setBusy(true);
    try {
      await respondToRequest(
        req.id,
        message.trim() || "Requested documents attached for review.",
        attached,
      );
      setFiles({});
      setMessage("");
      toast.success("Response sent to Beldium compliance");
    } catch (err) {
      toast.error("Your response was not sent", { description: describe(err) });
    } finally {
      setBusy(false);
    }
  };

  return (
    <Panel bodyClassName="p-5">
      <div className="flex flex-wrap items-center gap-2">
        <h3 className="font-display text-sm font-semibold text-[var(--brand)]">{req.reason}</h3>
        <Pill tone={open ? "warning" : req.status === "Responded" ? "info" : "success"}>
          {open ? "Action required" : req.status === "Responded" ? "With the reviewer" : "Closed"}
        </Pill>
        <span
          className={
            "ml-auto text-xs " + (req.overdue && open ? "text-red-600" : "text-muted-foreground")
          }
        >
          Raised {req.raisedAt} · due {req.due}
          {req.overdue && open ? " (overdue)" : ""}
        </span>
      </div>
      <p className="mt-2 text-sm text-muted-foreground">{req.message}</p>
      {open && req.reviewNotes ? (
        <p className="mt-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900">
          Sent back by the reviewer: {req.reviewNotes}
        </p>
      ) : null}

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <div>
          <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
            Exactly what is missing
          </p>
          <ul className="mt-2 space-y-2">
            {items.map((item) => {
              const file = files[item];
              return (
                <li
                  key={item}
                  className="flex items-center gap-2 rounded-lg border border-border bg-muted/50 px-3 py-2"
                >
                  <FileText className="h-3.5 w-3.5 shrink-0 text-[var(--warning)]" />
                  <span className="min-w-0 flex-1 text-xs text-[var(--brand)]">
                    {item}
                    {file ? (
                      <span className="block truncate text-[11px] text-muted-foreground">
                        {file.name}
                      </span>
                    ) : null}
                  </span>
                  {file ? (
                    <Pill tone="success">
                      <CheckCircle2 className="h-3 w-3" /> Attached
                    </Pill>
                  ) : null}
                  {open ? (
                    <label className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-border bg-white px-2 py-1 text-[11px] font-medium text-[var(--brand)] hover:border-[var(--link)]/60">
                      <input
                        type="file"
                        className="hidden"
                        accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                        disabled={busy}
                        onChange={(event) => {
                          const picked = event.target.files?.[0];
                          event.target.value = "";
                          if (picked) setFiles((f) => ({ ...f, [item]: picked }));
                        }}
                      />
                      <Upload className="h-3 w-3" /> {file ? "Change" : "Upload"}
                    </label>
                  ) : null}
                </li>
              );
            })}
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
            Reply to reviewer
          </p>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            disabled={!open || busy}
            rows={5}
            placeholder="Add context for the compliance reviewer…"
            className="mt-2 w-full rounded-lg border border-border bg-white px-3 py-2 text-sm outline-none focus:border-[var(--link)] disabled:bg-muted"
          />
          {attached.length > 0 ? (
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {attached.map(({ item, file }) => (
                <li key={item}>
                  <Pill tone="info">
                    <Paperclip className="h-3 w-3" /> {file.name}
                  </Pill>
                </li>
              ))}
            </ul>
          ) : null}
          <button
            type="button"
            onClick={() => void submit()}
            disabled={!open || busy}
            className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-[var(--brand)] px-3.5 py-2 text-xs font-medium text-white hover:bg-[var(--brand)]/90 disabled:opacity-50"
          >
            {busy ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Send className="h-3.5 w-3.5" />
            )}
            {busy ? "Sending…" : "Submit response"}
          </button>
        </div>
      </div>

      {req.response ? (
        <div className="mt-4 rounded-lg border border-[#b9d3fb] bg-[var(--brand-soft)]/50 px-3 py-2 text-xs">
          <p className="font-medium text-[var(--brand)]">Your response · {req.response.at}</p>
          <p className="mt-0.5 text-muted-foreground">{req.response.message}</p>
          {(req.response.fileNames ?? []).map((f) => (
            <p key={f.id} className="mt-1 flex items-center gap-1.5 text-[var(--link)]">
              <Paperclip className="h-3 w-3" /> {f.name}
            </p>
          ))}
        </div>
      ) : null}
    </Panel>
  );
}
