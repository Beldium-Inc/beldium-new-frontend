import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/shared/sectors/manufacturing/app-shell";
import { MyProfessionalAccess } from "@/verticals/manufacturing/access-screens";

export const Route = createFileRoute("/manufacturing/partner/professional")({
  head: () => ({ meta: [{ title: "My professional access | Beldium Manufacturing Compliance" }] }),
  component: Page,
});

function Page() {
  return (
    <AppShell
      role="partner"
      title="My professional access"
      subtitle="Your application to work in manufacturing compliance"
    >
      <MyProfessionalAccess />
    </AppShell>
  );
}
