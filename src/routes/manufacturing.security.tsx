import { createFileRoute } from "@tanstack/react-router";
import { SecurityWorkspace } from "@/components/security/SecurityWorkspace";
import { useSession } from "@/lib/session";
import { AppShell, type ManufacturingRoleId } from "@/shared/sectors/manufacturing/app-shell";

export const Route = createFileRoute("/manufacturing/security")({ component: SecurityPage });

function SecurityPage() {
  const { session } = useSession();
  const role = (
    session?.vertical === "manufacturing" ? session.role : "partner"
  ) as ManufacturingRoleId;
  return (
    <AppShell role={role} title="Security" subtitle="Two-step sign-in with an authenticator app">
      <SecurityWorkspace />
    </AppShell>
  );
}
