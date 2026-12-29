import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import {
  ArrowLeftRight,
  Bell,
  Building2,
  ChevronsLeft,
  ChevronsRight,
  ClipboardList,
  FileText,
  LayoutDashboard,
  LineChart,
  LogOut,
  Network,
  Settings,
  Store,
  Workflow,
} from "lucide-react";
import { useAuth } from "@/lib/auth";
import { useSignOut } from "@/lib/sign-out";
import { roleIn } from "@/lib/verticals";
import { cn } from "@/lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { BeldiumLogo } from "@/components/beldium-logo";
import { DashboardHeader } from "@/components/dashboard-header";
import type { Mode } from "./domain";
import { setMode, useHub } from "./store";
import { Notice, PracticeBanner } from "./ui";

export const HUB = "/marketplace/hub";

type NavItem = { to: string; label: string; icon: typeof LayoutDashboard };

const GROUPS: { label: string; items: NavItem[] }[] = [
  {
    label: "Buyer workspace",
    items: [
      { to: HUB, label: "Overview", icon: LayoutDashboard },
      { to: `${HUB}/marketplace`, label: "Marketplace", icon: Store },
      { to: `${HUB}/rfqs`, label: "Requests for Quotation", icon: ClipboardList },
      { to: `${HUB}/transactions`, label: "Transactions", icon: ArrowLeftRight },
      { to: `${HUB}/intelligence`, label: "Intelligence", icon: LineChart },
      { to: `${HUB}/settings`, label: "Settings", icon: Settings },
    ],
  },
  {
    label: "Account",
    items: [
      { to: `${HUB}/application`, label: "Application and status", icon: FileText },
      { to: `${HUB}/notifications`, label: "Notifications", icon: Bell },
    ],
  },
  {
    label: "Demonstration views",
    items: [
      { to: `${HUB}/operations`, label: "Operations view", icon: Workflow },
      { to: `${HUB}/sector`, label: "Sector partner view", icon: Network },
    ],
  },
];

const ALL = GROUPS.flatMap((g) => g.items);

/**
 * The Marketplace Hub frame on marketplace.beldium.com, built like the other
 * sector shells (style standard): sidebar, shared header, profile menu with
 * Log out, phone nav strip, practice banner. The marketplace layout already
 * limits these pages to the buyer institution seat.
 */
export function AppShell({
  title,
  subtitle,
  actions,
  mode = "buyer",
  children,
}: {
  title: string;
  subtitle?: string;
  actions?: ReactNode;
  /** Who practice actions on this page are recorded as. */
  mode?: Mode;
  children: ReactNode;
}) {
  const { user } = useAuth();
  const signOut = useSignOut();
  const navigate = useNavigate();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const db = useHub();
  const unread = db.notices.filter((n) => !n.read).length;
  const profile = roleIn("marketplace", "institution");
  const [collapsed, setCollapsed] = useState(() => {
    if (typeof window === "undefined") return false;
    try {
      return window.localStorage.getItem("marketplace-hub-nav-collapsed") === "1";
    } catch {
      return false;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem("marketplace-hub-nav-collapsed", collapsed ? "1" : "0");
    } catch {
      // ignore write failures (private mode, disabled storage)
    }
  }, [collapsed]);

  // The prototype recorded every action against the view it was taken in.
  useEffect(() => {
    setMode(mode);
  }, [mode]);

  const name = [user?.first_name, user?.last_name].filter(Boolean).join(" ");
  const initials =
    name
      .split(" ")
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() || "??";
  const isActive = (to: string) =>
    to === HUB ? pathname === HUB || pathname === `${HUB}/` : pathname.startsWith(to);

  return (
    <div className="flex min-h-screen bg-background">
      <aside
        className={cn(
          "sticky top-0 relative hidden h-screen shrink-0 flex-col bg-sidebar px-4 py-6 text-sidebar-foreground transition-[width] duration-200 lg:flex",
          collapsed ? "lg:w-20" : "w-72",
        )}
      >
        <div className={cn("flex items-center gap-3 px-2", collapsed && "lg:justify-center")}>
          <BeldiumLogo className="size-10" />
          <div className={cn(collapsed && "lg:hidden")}>
            <p className="font-heading text-sm font-semibold text-sidebar-accent-foreground">
              Beldium
            </p>
            <p className="text-xs text-sidebar-foreground/70">Marketplace Hub</p>
          </div>
        </div>

        <nav className="mt-8 flex flex-1 flex-col gap-1 overflow-y-auto">
          {GROUPS.map((group) => (
            <div key={group.label} className="mb-3 flex flex-col gap-1">
              <p
                className={cn(
                  "px-3 pb-1 text-[10px] uppercase tracking-[0.16em] text-sidebar-foreground/50",
                  collapsed && "lg:hidden",
                )}
              >
                {group.label}
              </p>
              {group.items.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    title={collapsed ? item.label : undefined}
                    className={cn(
                      "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors",
                      collapsed && "lg:justify-center",
                      isActive(item.to)
                        ? "bg-sidebar-primary text-sidebar-primary-foreground"
                        : "text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                    )}
                  >
                    <Icon className="size-4" />
                    <span className={cn("flex-1", collapsed && "lg:hidden")}>{item.label}</span>
                    {item.label === "Notifications" && unread > 0 && (
                      <span
                        className={cn(
                          "rounded-full bg-sidebar-accent px-2 py-0.5 text-[10px] font-semibold text-sidebar-accent-foreground",
                          collapsed && "lg:hidden",
                        )}
                      >
                        {unread}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>

        <p
          className={cn(
            "border-t border-sidebar-border pt-4 text-[11px] text-sidebar-foreground/60",
            collapsed && "lg:hidden",
          )}
        >
          Practice records in this browser. Beldium coordinates procurement; sector partners keep
          their own decisions.
        </p>

        <button
          onClick={() => setCollapsed((c) => !c)}
          aria-label={collapsed ? "Expand navigation" : "Collapse navigation"}
          className="absolute top-8 -right-3 z-10 hidden size-6 items-center justify-center rounded-full border border-border bg-card text-muted-foreground shadow-sm hover:text-foreground lg:flex"
        >
          {collapsed ? (
            <ChevronsRight className="size-3.5" />
          ) : (
            <ChevronsLeft className="size-3.5" />
          )}
        </button>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <DashboardHeader
          title={title}
          subtitle={subtitle}
          actions={
            <>
              {actions}
              <Button asChild variant="outline" className="relative h-11 rounded-xl">
                <Link to={`${HUB}/notifications`} aria-label={`Notifications, ${unread} unread`}>
                  <Bell className="size-4" />
                  {unread > 0 && (
                    <span className="rounded-full bg-primary px-1.5 text-[10px] font-semibold text-primary-foreground">
                      {unread}
                    </span>
                  )}
                </Link>
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="outline"
                    className="h-11 gap-3 rounded-xl border-border pl-2 pr-3"
                  >
                    <span className="flex size-8 items-center justify-center rounded-lg bg-secondary font-heading text-xs font-semibold text-secondary-foreground">
                      {initials}
                    </span>
                    <span className="hidden text-left leading-tight sm:block">
                      <span className="block text-sm font-medium text-foreground">
                        {name || profile?.label}
                      </span>
                      <span className="block text-xs text-muted-foreground">{profile?.label}</span>
                    </span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-72 rounded-xl">
                  <DropdownMenuLabel className="text-xs font-normal text-muted-foreground">
                    {user?.email}
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuLabel className="flex items-start gap-2 font-normal">
                    <Building2 className="mt-0.5 size-4 text-muted-foreground" />
                    <span className="leading-tight">
                      <span className="block text-sm">{db.profile.name}</span>
                      <span className="block text-xs text-muted-foreground">
                        {profile?.label} · practice organisation
                      </span>
                    </span>
                  </DropdownMenuLabel>
                  <DropdownMenuItem
                    className="gap-2 rounded-lg"
                    onSelect={() => navigate({ to: `${HUB}/settings` })}
                  >
                    <Settings className="size-4" />
                    <span className="text-sm">Organisation settings</span>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    className="gap-2 rounded-lg"
                    onSelect={() => {
                      signOut();
                      navigate({ to: "/signin" });
                    }}
                  >
                    <LogOut className="size-4" />
                    <span className="text-sm">Log out</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          }
        />
        <nav className="flex gap-1 overflow-x-auto border-b border-border bg-card/95 px-4 py-2 backdrop-blur lg:hidden">
          {ALL.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={cn(
                "whitespace-nowrap rounded-lg px-3 py-1.5 text-xs",
                isActive(item.to)
                  ? "bg-secondary text-secondary-foreground"
                  : "text-muted-foreground",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <main className="mx-auto w-full max-w-[1400px] flex-1 px-6 py-8">
          <div className="space-y-6">
            <PracticeBanner />
            {mode !== "buyer" && (
              <Notice>
                <span className="font-medium">Demonstration view.</span>{" "}
                {mode === "operations"
                  ? "This shows how Beldium's Marketplace Operations Hub sees your RFQs. In production it is a separate workspace with server-enforced access for Beldium staff only; buyers never see bids or the audit trail."
                  : "This shows how eligible sector partners see the requests Beldium distributes. In production each partner sees only its own requests in its sector hub; buyer identity and competing bids stay hidden."}
              </Notice>
            )}
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
