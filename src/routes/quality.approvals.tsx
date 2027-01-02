import * as React from "react";
import { createFileRoute } from "@tanstack/react-router";

import { ApiError } from "@/lib/api/errors";
import { useSecondApprovals, type ApprovalQuery } from "@/lib/api/quality-approvals";
import { ServerPager } from "@/components/shared/server-pager";
import { Button } from "@/components/ui/button";
import { ApprovalRow } from "@/shared/sectors/quality/approval-row";
import { ApproverPanel } from "@/shared/sectors/quality/approver-panel";
import { OpenHolds } from "@/shared/sectors/quality/open-holds";
import { useMayReadApprovals } from "@/shared/sectors/quality/pending-approval";
import { AppShell } from "@/shared/sectors/quality/shell";
import { useBeldium } from "@/shared/sectors/quality/store";
import { EmptyState, PageHeader, SectionTitle, Surface } from "@/shared/sectors/quality/ui";

export const Route = createFileRoute("/quality/approvals")({
  head: () => ({ meta: [{ title: "Approvals | Beldium Quality & Control" }] }),
  component: () => (
    <AppShell>
      <ApprovalsPage />
    </AppShell>
  ),
});

const TABS: { status: NonNullable<ApprovalQuery["status"]>; label: string }[] = [
  { status: "pending", label: "Waiting" },
  { status: "", label: "All" },
];

function ApprovalsPage() {
  const { canDo } = useBeldium();
  const mayRead = useMayReadApprovals();
  const [status, setStatus] = React.useState<NonNullable<ApprovalQuery["status"]>>("pending");
  const [page, setPage] = React.useState(1);
  const requests = useSecondApprovals({ status, page }, mayRead);
  const refused = !mayRead || (requests.error instanceof ApiError && requests.error.status === 403);

  return (
    <>
      <PageHeader
        eyebrow="Two people"
        title="Approvals"
        description="Some actions wait here until a second person approves them. Nothing happens before that, and nobody decides their own request."
      />
      <Surface>
        <SectionTitle
          title="Requests"
          action={
            <div className="flex gap-2">
              {TABS.map((tab) => (
                <Button
                  key={tab.label}
                  size="sm"
                  variant={status === tab.status ? "default" : "outline"}
                  onClick={() => {
                    setStatus(tab.status);
                    setPage(1);
                  }}
                >
                  {tab.label}
                </Button>
              ))}
            </div>
          }
        />
        {refused ? (
          <EmptyState
            title="You don't have the approval queue"
            hint="It is open to the Q&C Partner and to the second approver."
          />
        ) : requests.isPending ? (
          <EmptyState title="Loading…" />
        ) : requests.isError ? (
          <EmptyState
            title={
              requests.error instanceof ApiError
                ? requests.error.message
                : "Requests could not be loaded."
            }
          />
        ) : requests.data.results.length === 0 ? (
          <EmptyState title={status ? "Nothing is waiting" : "No requests yet"} />
        ) : (
          <div className="divide-y divide-border">
            {requests.data.results.map((request) => (
              <ApprovalRow key={request.id} request={request} />
            ))}
          </div>
        )}
        {requests.data && !refused ? (
          <ServerPager
            page={page}
            count={requests.data.count}
            hasNext={Boolean(requests.data.next)}
            busy={requests.isFetching}
            onPage={setPage}
          />
        ) : null}
      </Surface>
      <ApproverPanel />
      <OpenHolds enabled={canDo("quality_decision", "read")} />
    </>
  );
}
