import { createFileRoute } from "@tanstack/react-router";

import { InsteadOfPracticeForm } from "@/components/onboarding/operator-application-notice";
import { useCurrentUser } from "@/lib/api/queries";
import { AppShell } from "@/shared/sectors/warehousing/app-shell";
import { OperatorApplicationWizard } from "@/verticals/warehousing/practice/operator-application";
import { OperatorApplicationStatus } from "@/verticals/warehousing/practice/operator-status";
import { SELF, usePracticeDb } from "@/shared/sectors/warehousing/practice/store";
import { useDemo } from "@/shared/sectors/warehousing/store";

export const Route = createFileRoute("/warehousing/operator/application")({
  head: () => ({
    meta: [
      { title: "Compliance application | Beldium Warehouse Operator" },
      {
        name: "description",
        content:
          "Register your warehousing organization, facilities, infrastructure, declarations and evidence readiness, then follow its independent verification.",
      },
    ],
  }),
  component: ApplicationPage,
});

/**
 * The eight-step application while it is a draft; its review status,
 * information requests, findings and decisions once submitted.
 */
function ApplicationPage() {
  const { user, myWarehouse } = useDemo();
  const me = useCurrentUser();
  const db = usePracticeDb();
  const app = db?.applications.find((a) => a.owner === SELF);
  const actor = user?.name ?? "Warehouse operator";
  const submitted = app !== undefined && app.status !== "Draft";

  return (
    <AppShell
      role="operator"
      title={
        submitted ? (app.values["company"] ?? "Compliance application") : "Compliance application"
      }
      subtitle={
        submitted
          ? `${app.id} · Organization reference ${app.orgRef}`
          : "Eight steps: organization, representatives, services, facilities, infrastructure, declarations, evidence, review"
      }
    >
      <InsteadOfPracticeForm sector="warehousing">
        {!db ? (
          <p className="text-sm text-muted-foreground">Loading saved application…</p>
        ) : submitted ? (
          <OperatorApplicationStatus db={db} app={app} actor={actor} />
        ) : (
          <OperatorApplicationWizard
            existing={app}
            actor={actor}
            company={myWarehouse?.name ?? ""}
            email={me.data?.email ?? ""}
            onSubmitted={() => window.scrollTo({ top: 0 })}
          />
        )}
      </InsteadOfPracticeForm>
    </AppShell>
  );
}
