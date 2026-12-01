import { Link } from "@tanstack/react-router";
import { Bell } from "lucide-react";

import { Panel, Pill } from "./bits";
import type { Notification } from "./mock-data";
import { useApp } from "./store";

const TONE = { critical: "danger", warning: "warning", success: "success", info: "info" } as const;
const TONE_LABEL = {
  critical: "Action needed",
  warning: "Action needed",
  success: "Decision",
  info: "Update",
} as const;

const PARTNER_TAB_TO = {
  requests: "/logistics/partner/requests",
  documents: "/logistics/partner/documents",
  decision: "/logistics/partner/application",
  overview: "/logistics/partner",
} as const;

/**
 * The notification feed for one side of the desk. Each entry says what
 * happened in the API's own words (which documents were asked for, which file
 * was replaced) and opens the screen where it is dealt with; opening it marks
 * it read.
 */
export function NotificationList({ side }: { side: "operator" | "partner" }) {
  const { notifications, markNotificationRead } = useApp();

  if (notifications.length === 0) {
    return (
      <Panel>
        <p className="py-6 text-center text-sm text-muted-foreground">No notifications yet.</p>
      </Panel>
    );
  }

  return (
    <Panel bodyClassName="p-0">
      <ul className="divide-y divide-border">
        {notifications.map((n) => (
          <li
            key={n.id}
            className={"flex gap-3 px-5 py-4 " + (n.read ? "" : "bg-[var(--brand-soft)]/30")}
          >
            <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-muted text-[var(--brand)]">
              <Bell className="h-4 w-4" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <p
                  className={
                    "text-sm text-[var(--brand)] " + (n.read ? "font-normal" : "font-semibold")
                  }
                >
                  {n.title}
                </p>
                <Pill tone={TONE[n.tone]}>{TONE_LABEL[n.tone]}</Pill>
                <span className="ml-auto text-xs text-muted-foreground">{n.at}</span>
              </div>
              <p className="mt-0.5 text-xs whitespace-pre-line text-muted-foreground">{n.body}</p>
              <NotificationLink notification={n} side={side} onOpen={markNotificationRead} />
            </div>
            {!n.read ? (
              <button
                type="button"
                onClick={() => markNotificationRead(n.id)}
                className="self-start text-xs font-medium text-[var(--link)] hover:underline"
              >
                Mark read
              </button>
            ) : null}
          </li>
        ))}
      </ul>
    </Panel>
  );
}

function NotificationLink({
  notification: n,
  side,
  onOpen,
}: {
  notification: Notification;
  side: "operator" | "partner";
  onOpen: (id: string) => void;
}) {
  const className = "mt-1.5 inline-block text-xs font-medium text-[var(--link)] hover:underline";
  const open = () => {
    if (!n.read) onOpen(n.id);
  };
  if (side === "partner") {
    return (
      <Link to={PARTNER_TAB_TO[n.tab ?? "overview"]} onClick={open} className={className}>
        Open
      </Link>
    );
  }
  if (!n.companyId) return null;
  return (
    <Link
      to="/logistics/operator/applications/$companyId"
      params={{ companyId: n.companyId }}
      search={{ tab: n.tab === "decision" ? "decision" : (n.tab ?? "overview") }}
      onClick={open}
      className={className}
    >
      Open application
    </Link>
  );
}
