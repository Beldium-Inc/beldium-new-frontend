import { createFileRoute } from "@tanstack/react-router";

import { AppShell } from "@/shared/sectors/warehousing/app-shell";
import { PersonnelWorkspace } from "@/verticals/warehousing/practice/operator-status";
import { SELF, usePracticeDb } from "@/shared/sectors/warehousing/practice/store";
import { useDemo } from "@/shared/sectors/warehousing/store";

export const Route = createFileRoute("/warehousing/operator/personnel")({
  head: () => ({
    meta: [
      { title: "Warehouse personnel | Beldium Warehouse Operator" },
      {
        name: "description",
        content:
          "Assign warehouse managers, inventory, receiving and dispatch officers to facilities.",
      },
    ],
  }),
  component: PersonnelPage,
});

function PersonnelPage() {
  const { user } = useDemo();
  const db = usePracticeDb();
  return (
    <AppShell
      role="operator"
      title="Warehouse personnel"
      subtitle="Operational assignments do not grant independent compliance authority"
    >
      {db ? (
        <PersonnelWorkspace
          db={db}
          app={db.applications.find((a) => a.owner === SELF)}
          actor={user?.name ?? "Warehouse operator"}
        />
      ) : (
        <p className="text-sm text-muted-foreground">Loading…</p>
      )}
    </AppShell>
  );
}
