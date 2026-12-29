import { createFileRoute } from "@tanstack/react-router";
import { SecurityWorkspace } from "@/components/security/SecurityWorkspace";
import { useSession } from "@/lib/session";
import { AppShell, type FinanceRoleId } from "@/shared/sectors/finance/app-shell";

export const Route = createFileRoute("/finance/security")({ component: SecurityPage });

function SecurityPage() {
  const { session } = useSession();
  const role = (session?.vertical === "finance" ? session.role : "operator") as FinanceRoleId;
  return (
    <AppShell role={role} title="Security" subtitle="Two-step sign-in with an authenticator app">
      <SecurityWorkspace />
    </AppShell>
  );
}
