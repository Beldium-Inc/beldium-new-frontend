import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import {
  Activity,
  Bell,
  Briefcase,
  Building2,
  ChevronsLeft,
  ChevronsRight,
  ClipboardCheck,
  LayoutDashboard,
  LogOut,
  Repeat,
  Settings,
  Users,
} from "lucide-react";

import { BeldiumLogo } from "@/components/beldium-logo";
import { DashboardHeader } from "@/components/dashboard-header";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { useAuth } from "@/lib/auth";
import { useSession } from "@/lib/session";
import { useSignOut } from "@/lib/sign-out";
import { roleIn } from "@/lib/verticals";
import { cn } from "@/lib/utils";
import { markSeen, setActing, useActing, usePractice, visibleEvents, type Seat } from "./store";
import { ActivityList, PracticeBanner, WorkingAs, report } from "./ui";

const HOME = "/marketplace/desk";

type NavItem = {
  to: string;
  label: string;
  icon: typeof LayoutDashboard;
  /** Only for people with buyer assessment work (not admin, entitlement or onboarding). */
  work?: boolean;
};

const NAV: NavItem[] = [
  { to: HOME, label: "Overview", icon: LayoutDashboard },
  { to: `${HOME}/applications`, label: "Applications", icon: Briefcase, work: true },
  { to: `${HOME}/assessments`, label: "Assessments", icon: ClipboardCheck, work: true },
  { to: `${HOME}/institutions`, label: "Institutions", icon: Building2, work: true },
  { to: `${HOME}/monitoring`, label: "Monitoring", icon: Activity, work: true },
  { to: `${HOME}/settings`, label: "Settings", icon: Settings, work: true },
  { to: `${HOME}/access`, label: "Professional access", icon: Users },
];

/** The desk seat of the signed-in session: Beldium personnel or a financial institution. */
function useDeskSeat(): Seat | null {
  const { session } = useSession();
  if (session?.vertical !== "marketplace") return null;
  if (session.role === "operator" || session.role === "assessor") return session.role;
  return null;
}

/** Practice only: the professional the signed-in person works as, within their seat. */
export function RoleBar({ seat }: { seat: Seat }) {
  const acting = useActing(seat);
  const options = acting.entries.map((e) => ({
    value: e.value,
    label: e.label,
    disabled: e.mode ? undefined : e.status,
  }));
  return (
    <WorkingAs
      value={acting.entry?.value ?? ""}
      options={options}
      onChange={(v) => report(setActing(seat, v))}
      note={
        seat === "operator"
          ? "Practice only. Beldium compliance personnel. Once the API exists, your appointment and scope come from your approved professional record."
          : "Practice only. Registered financial institutions. Once the API exists, your appointment and bank come from your approved professional record."
      }
    />
  );
}

/**
 * The Marketplace Compliance Hub frame on the compliance site, built like the
 * manufacturing, insurance and finance compliance shells: sidebar, the shared
 * header, the practice banner and the Working as picker on every page.
 * The real session decides the seat (operator or assessor); the picker only
 * chooses the practice person within it.
 */
export function AppShell({
  title,
  subtitle,
  actions,
  children,
}: {
  title: string;
  subtitle?: string;
  actions?: ReactNode;
  children: (seat: Seat) => ReactNode;
}) {
  const { signIn } = useSession();
  const { user } = useAuth();
  const signOut = useSignOut();
  const navigate = useNavigate();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const seat = useDeskSeat();
  const practice = usePractice();
  const acting = useActing(seat ?? "operator");
  const profile = seat ? roleIn("marketplace", seat) : undefined;
  const nav = useMemo(
    () => NAV.filter((item) => !item.work || acting.mode === "work"),
    [acting.mode],
  );
  const events = useMemo(() => visibleEvents(practice, acting), [practice, acting]);
  const unseen = Math.max(0, events.length - (practice.seen[acting.key] ?? 0));
  const [notes, setNotes] = useState(false);
  const [collapsed, setCollapsed] = useState(() => {
    if (typeof window === "undefined") return false;
    try {
      return window.localStorage.getItem("marketplace-desk-nav-collapsed") === "1";
    } catch {
      return false;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem("marketplace-desk-nav-collapsed", collapsed ? "1" : "0");
    } catch {
      // ignore write failures (private mode, disabled storage)
    }
  }, [collapsed]);

  // The marketplace layout only lets the two desk seats in; this is a guard.
  if (!seat) return null;

  const other: Seat = seat === "operator" ? "assessor" : "operator";
  const name = [user?.first_name, user?.last_name].filter(Boolean).join(" ");
  const initials =
    name
      .split(" ")
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() || "??";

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
            <p className="text-xs text-sidebar-foreground/70">Marketplace Compliance</p>
          </div>
        </div>

        <nav className="mt-8 flex flex-1 flex-col gap-1">
          {nav.map((item) => {
            const Icon = item.icon;
            const active =
              item.to === HOME
                ? pathname === HOME || pathname === `${HOME}/`
                : pathname.startsWith(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                title={collapsed ? item.label : undefined}
                className={cn(
                  "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors",
                  collapsed && "lg:justify-center",
                  active
                    ? "bg-sidebar-primary text-sidebar-primary-foreground"
                    : "text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                )}
              >
                <Icon className="size-4" />
                <span className={cn(collapsed && "lg:hidden")}>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div
          className={cn(
            "mt-4 border-t border-sidebar-border pt-4 text-[11px] leading-relaxed text-sidebar-foreground/60",
            collapsed && "lg:hidden",
          )}
        >
          <p>
            {seat === "operator"
              ? "Beldium compliance personnel"
              : "Registered financial institutions"}
          </p>
          {seat === "operator" && (
            <Link to="/marketplace/dashboard" className="mt-1 inline-block underline">
              Earlier workspace
            </Link>
          )}
        </div>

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
              <Button
                variant="outline"
                className="h-11 gap-2 rounded-xl"
                aria-label={`Notifications, ${unseen} new`}
                onClick={() => {
                  setNotes(true);
                  markSeen(seat);
                }}
              >
                <Bell className="size-4" />
                <span className="text-sm">{unseen}</span>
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
                  {acting.person && (
                    <DropdownMenuLabel className="text-xs font-normal text-muted-foreground">
                      Practice: {acting.person[0]} · {acting.person[1]}
                    </DropdownMenuLabel>
                  )}
                  <DropdownMenuSeparator />
                  <DropdownMenuLabel className="text-xs uppercase tracking-wide text-muted-foreground">
                    Switch role
                  </DropdownMenuLabel>
                  <DropdownMenuItem
                    className="gap-2 rounded-lg"
                    onSelect={() => {
                      signIn("marketplace", other);
                      navigate({ to: HOME });
                    }}
                  >
                    <Repeat className="size-4" />
                    <span className="text-sm">{roleIn("marketplace", other)?.label}</span>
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
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === HOME }}
              className="whitespace-nowrap rounded-lg px-3 py-1.5 text-xs text-muted-foreground data-[status=active]:bg-secondary data-[status=active]:text-secondary-foreground"
            >
              {item.label}
            </Link>
          ))}
          {seat === "operator" && (
            <Link
              to="/marketplace/dashboard"
              className="whitespace-nowrap rounded-lg px-3 py-1.5 text-xs text-muted-foreground"
            >
              Earlier workspace
            </Link>
          )}
        </nav>

        <main className="mx-auto w-full max-w-[1400px] flex-1 px-6 py-8">
          <div className="space-y-6">
            <PracticeBanner />
            <RoleBar seat={seat} />
            {children(seat)}
          </div>
        </main>
      </div>

      <Sheet open={notes} onOpenChange={setNotes}>
        <SheetContent className="overflow-y-auto sm:max-w-md">
          <SheetHeader>
            <SheetTitle>Notifications</SheetTitle>
            <SheetDescription>
              Practice activity on the cases {acting.person?.[0] ?? "this person"} may see.
            </SheetDescription>
          </SheetHeader>
          <div className="mt-4">
            <ActivityList events={events.slice().reverse()} roster={acting.roster} />
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
