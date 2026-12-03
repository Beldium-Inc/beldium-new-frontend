import { Link, useNavigate } from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { FileArchive, LogOut } from "lucide-react";

import { BeldiumLogo } from "@/components/beldium-logo";
import { GetHelpLink } from "@/components/get-help-link";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth";
import { useCanExportEvidence } from "@/lib/evidence-export";
import { cn } from "@/lib/utils";

/**
 * Page frame for the transaction evidence screens. They serve Beldium staff
 * and verified compliance partners, who otherwise work inside different
 * dashboards, so the frame stands on its own like the staff vetting desk.
 */
export function EvidenceShell({ children }: { children: ReactNode }) {
  const { user, status, signOut } = useAuth();
  const navigate = useNavigate();
  const { canExport, isLoading } = useCanExportEvidence();

  useEffect(() => {
    if (status === "unauthenticated") navigate({ to: "/signin" });
  }, [status, navigate]);

  if (status === "loading" || (status === "authenticated" && isLoading)) {
    return (
      <div className="flex min-h-screen items-center justify-center text-sm text-muted-foreground">
        Loading…
      </div>
    );
  }
  if (status === "unauthenticated") return null;

  return (
    <div className="min-h-screen bg-muted/40">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-surface px-4 py-4 sm:px-6">
        <Link to="/transactions" className="flex items-center gap-3">
          <BeldiumLogo className="size-9 rounded-2xl" />
          <div>
            <p className="font-display text-sm font-semibold">Beldium</p>
            <p className="text-[11px] uppercase tracking-wide text-muted-foreground">
              Transaction evidence
            </p>
          </div>
        </Link>
        <div className="flex items-center gap-3">
          <p className="hidden text-sm text-muted-foreground sm:block">{user?.email}</p>
          <GetHelpLink compact />
          <Button
            variant="outline"
            size="sm"
            onClick={() => void signOut().then(() => navigate({ to: "/signin" }))}
          >
            <LogOut className="size-4" /> Log out
          </Button>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8">
        {canExport ? (
          children
        ) : (
          <div className="mx-auto max-w-md rounded-2xl border border-border bg-card p-8 text-center shadow-sm">
            <h1 className="font-display text-lg font-semibold">Not available on this account</h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Transaction evidence can be exported by Beldium staff and by members of a verified
              compliance partner firm.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}

/** A header link to the evidence screens, shown only to people who can export. */
export function EvidenceExportLink({ className }: { className?: string }) {
  const { canExport } = useCanExportEvidence();
  if (!canExport) return null;
  return (
    <Button asChild variant="ghost" size="sm" className={cn("gap-1.5", className)}>
      <Link to="/transactions">
        <FileArchive className="size-4" />
        <span className="hidden md:inline">Transaction evidence</span>
      </Link>
    </Button>
  );
}
