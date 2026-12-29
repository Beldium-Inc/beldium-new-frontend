import { createFileRoute } from "@tanstack/react-router";
import { SecurityWorkspace } from "@/components/security/SecurityWorkspace";
import { useSession } from "@/lib/session";
import { AppShell, type InsuranceRoleId } from "@/shared/sectors/insurance/app-shell";

export const Route = createFileRoute("/insurance/security")({ component: SecurityPage });

function SecurityPage() {
  const { session } = useSession();
  const role = (session?.vertical === "insurance" ? session.role : "operator") as InsuranceRoleId;
  return (
    <AppShell role={role} title="Security" subtitle="Two-step sign-in with an authenticator app">
      <SecurityWorkspace />
    </AppShell>
  );
}
