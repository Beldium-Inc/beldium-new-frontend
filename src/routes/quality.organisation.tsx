import { createFileRoute } from "@tanstack/react-router";
import { OrganisationProfile } from "@/components/organisation/OrganisationProfile";
import { AppShell } from "@/shared/sectors/quality/shell";

export const Route = createFileRoute("/quality/organisation")({ component: OrganisationPage });

function OrganisationPage() {
  return (
    <AppShell>
      <OrganisationProfile />
    </AppShell>
  );
}
