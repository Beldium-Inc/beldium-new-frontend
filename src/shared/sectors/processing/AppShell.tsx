import * as React from "react";
import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import {
  AlertTriangle,
  Bell,
  Boxes,
  ChevronsLeft,
  ChevronsRight,
  ClipboardCheck,
  FileBarChart,
  FileStack,
  Gauge,
  History,
  LayoutDashboard,
  Leaf,
  LogOut,
  ScrollText,
  Search,
  Siren,
  Factory,
  Users,
  KeyRound,
  Building2,
  ClipboardList,
  Cog,
  FileSearch,
  ListChecks,
  MessageSquareWarning,
  PackageOpen,
  ScanSearch,
  Truck,
  Workflow,
} from "lucide-react";
import { useAppState } from "@/shared/sectors/processing/store";
import { Pill } from "@/shared/sectors/processing/bpc";
import { cn } from "@/lib/utils";
import { BeldiumLogo } from "@/components/beldium-logo";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { GetHelpLink } from "@/components/get-help-link";

const PROCESSOR_HOME = "/processing/processor";
/** Landing pages match only exactly, so they do not light up for every page below them. */
const HOME_PATHS = ["/processing/dashboard", PROCESSOR_HOME];

type NavItem = { to: string; label: string; icon: React.ElementType; badge?: string | undefined };

/** Counts pulled live from the store, so a nav badge never drifts from what its page actually shows. */
type NavBadgeCounts = {
  pendingApplications: number;
  openNonConformities: number;
  openEnvironmentalAlerts: number;
};

function buildOperatorNav(counts: NavBadgeCounts): { group: string; items: NavItem[] }[] {
  return [
    {
      group: "Compliance",
      items: [
        { to: "/processing/dashboard", label: "Dashboard", icon: LayoutDashboard },
        {
          to: "/processing/applications",
          label: "Applications",
          icon: FileStack,
          badge: counts.pendingApplications ? String(counts.pendingApplications) : undefined,
        },
        {
          to: "/processing/nonconformities",
          label: "Non-conformities",
          icon: AlertTriangle,
          badge: counts.openNonConformities ? String(counts.openNonConformities) : undefined,
        },
        { to: "/processing/inspections", label: "Inspections", icon: ClipboardCheck },
      ],
    },
    ...operatorVerificationNav(),
    {
      group: "Context",
      items: [
        { to: "/processing/traceability", label: "Operational Traceability", icon: Boxes },
        { to: "/processing/audit", label: "Audit Trail", icon: History },
        { to: "/processing/team", label: "Team", icon: Users },
        { to: "/processing/security", label: "Security", icon: KeyRound },
      ],
    },
  ];
}

/**
 * The prototype's operator verification screens, held as practice data until
 * the processing API stores operator applications (see processing-backend-needs).
 */
function operatorVerificationNav(): { group: string; items: NavItem[] }[] {
  return [
    {
      group: "Operator verification · practice",
      items: [
        { to: "/processing/verification", label: "Verification", icon: ScanSearch },
        {
          to: "/processing/information-requests",
          label: "Information requests",
          icon: MessageSquareWarning,
        },
        { to: "/processing/operators", label: "Operators", icon: Building2 },
        { to: "/processing/facilities", label: "Facilities", icon: Factory },
        { to: "/processing/documents", label: "Documents", icon: FileSearch },
      ],
    },
  ];
}

/** The processing company's own workspace, on processing.beldium.com. */
const PROCESSOR_NAV: { group: string; items: NavItem[] }[] = [
  {
    group: "Compliance application",
    items: [
      { to: PROCESSOR_HOME, label: "Dashboard", icon: LayoutDashboard },
      { to: "/processing/processor/application", label: "Application", icon: ScrollText },
      { to: "/processing/processor/findings", label: "Findings", icon: AlertTriangle },
      { to: "/processing/processor/inspections", label: "Inspections", icon: ClipboardCheck },
    ],
  },
  {
    group: "Operator workspace · practice",
    items: [
      { to: "/processing/processor/registration", label: "Operator application", icon: ListChecks },
      { to: "/processing/processor/facilities", label: "Facilities", icon: Factory },
      { to: "/processing/processor/equipment", label: "Equipment", icon: Cog },
      { to: "/processing/processor/capacity", label: "Capacity", icon: Gauge },
      { to: "/processing/processor/assignments", label: "Assignments", icon: ClipboardList },
      { to: "/processing/processor/intake", label: "Mineral intake", icon: PackageOpen },
      { to: "/processing/processor/production", label: "Production batches", icon: Workflow },
      { to: "/processing/processor/output", label: "Output & dispatch", icon: Truck },
      { to: "/processing/processor/personnel", label: "Personnel", icon: Users },
    ],
  },
  {
    group: "My operation",
    items: [
      { to: "/processing/processor/traceability", label: "Operational Traceability", icon: Boxes },
      { to: "/processing/processor/incidents", label: "Incidents", icon: Siren },
      { to: "/processing/processor/team", label: "Team", icon: Users },
      { to: "/processing/processor/security", label: "Security", icon: KeyRound },
    ],
  },
];

function buildRegulatorNav(counts: NavBadgeCounts): { group: string; items: NavItem[] }[] {
  return [
    {
      group: "Oversight",
      items: [
        { to: "/processing/dashboard", label: "Dashboard", icon: LayoutDashboard },
        { to: "/processing/processors", label: "Processors & Facilities", icon: Factory },
        { to: "/processing/monitoring", label: "Compliance Monitoring", icon: Gauge },
        { to: "/processing/inspections", label: "Inspection Queue", icon: ClipboardCheck },
      ],
    },
    ...operatorVerificationNav(),
    {
      group: "Signals",
      items: [
        {
          to: "/processing/environmental",
          label: "Environmental Alerts",
          icon: Leaf,
          badge: counts.openEnvironmentalAlerts
            ? String(counts.openEnvironmentalAlerts)
            : undefined,
        },
        { to: "/processing/incidents", label: "Incidents", icon: Siren },
        {
          to: "/processing/nonconformities",
          label: "Non-conformities",
          icon: AlertTriangle,
          badge: counts.openNonConformities ? String(counts.openNonConformities) : undefined,
        },
      ],
    },
    {
      group: "Records",
      items: [
        { to: "/processing/reports", label: "Reports", icon: FileBarChart },
        { to: "/processing/audit", label: "Audit History", icon: History },
        { to: "/processing/traceability", label: "Operational Traceability", icon: Boxes },
        { to: "/processing/team", label: "Team", icon: Users },
        { to: "/processing/security", label: "Security", icon: KeyRound },
      ],
    },
  ];
}

/**
 * Closes a popover when a press lands outside it, or on Escape.
 *
 * Listens for `pointerdown` rather than `click` so the menu is gone by the time
 * whatever was underneath reacts; a click handler would leave it hanging open
 * over the page for the rest of the gesture. The toggle button lives inside the
 * returned ref, so pressing it is not "outside": its own handler does the
 * toggling and this one leaves it alone.
 */
function useDismissOnOutside<T extends HTMLElement>(open: boolean, close: () => void) {
  const ref = React.useRef<T>(null);

  React.useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: PointerEvent) => {
      if (!ref.current?.contains(event.target as Node)) close();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, close]);

  return ref;
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const { user, signOut, notifications, applications, nonConformities, envAlerts } = useAppState();
  const navigate = useNavigate();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [notifOpen, setNotifOpen] = React.useState(false);
  const [collapsed, setCollapsed] = React.useState(() => {
    if (typeof window === "undefined") return false;
    try {
      return window.localStorage.getItem("processing-nav-collapsed") === "1";
    } catch {
      return false;
    }
  });

  const closeNotif = React.useCallback(() => setNotifOpen(false), []);
  const notifRef = useDismissOnOutside<HTMLDivElement>(notifOpen, closeNotif);

  React.useEffect(() => {
    setNotifOpen(false);
  }, [pathname]);

  React.useEffect(() => {
    try {
      window.localStorage.setItem("processing-nav-collapsed", collapsed ? "1" : "0");
    } catch {
      // ignore write failures (private mode, disabled storage)
    }
  }, [collapsed]);

  // Same "still needs attention" semantics the dashboard stat cards use, so a
  // nav badge and the number on the page it links to never disagree.
  const badgeCounts: NavBadgeCounts = {
    pendingApplications: applications.filter((a) => a.stage !== "Decided").length,
    openNonConformities: nonConformities.filter((n) => n.status !== "Closed").length,
    openEnvironmentalAlerts: envAlerts.filter((a) => a.status !== "Resolved").length,
  };

  if (!user) return null;
  const nav =
    user.role === "operator"
      ? buildOperatorNav(badgeCounts)
      : user.role === "processor"
        ? PROCESSOR_NAV
        : buildRegulatorNav(badgeCounts);
  const isActive = (to: string) =>
    pathname === to || (!HOME_PATHS.includes(to) && pathname.startsWith(to));

  // The same frame as the export and warehousing sectors: sidebar, brand
  // block, nav and header from the shared standard, a nav strip on phones.
  return (
    <div className="flex min-h-screen bg-background">
      <aside
        className={cn(
          "sticky top-0 relative hidden h-screen shrink-0 flex-col bg-sidebar px-4 py-6 text-sidebar-foreground transition-[width] duration-200 lg:flex",
          collapsed ? "lg:w-20" : "w-72",
        )}
      >
        <div className={cn("flex items-center gap-3 px-2", collapsed && "lg:justify-center")}>
          <BeldiumLogo className="size-10 shrink-0" />
          <div className={cn("leading-tight", collapsed && "lg:hidden")}>
            <p className="font-display text-sm font-semibold text-sidebar-accent-foreground">
              Beldium
            </p>
            <p className="text-xs text-sidebar-foreground/70">
              {user.role === "processor" ? "Processing Operator" : "Processing Compliance"}
            </p>
          </div>
        </div>

        <div
          className={cn(
            "mt-6 rounded-xl border border-sidebar-border bg-sidebar-accent/60 px-3 py-2.5",
            collapsed && "lg:hidden",
          )}
        >
          <p className="text-[10px] font-semibold tracking-[0.16em] text-sidebar-foreground/50 uppercase">
            Active role
          </p>
          <p className="mt-1 text-xs font-medium text-sidebar-accent-foreground">{user.title}</p>
          <p className="text-[11px] text-sidebar-foreground/70">{user.org}</p>
        </div>

        <nav className="mt-6 flex-1 space-y-5 overflow-y-auto">
          {nav.map((group) => (
            <div key={group.group}>
              <p
                className={cn(
                  "px-3 pb-2 text-[10px] font-semibold tracking-[0.16em] text-sidebar-foreground/50 uppercase",
                  collapsed && "lg:hidden",
                )}
              >
                {group.group}
              </p>
              <div className="flex flex-col gap-1">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const active = isActive(item.to);
                  return (
                    <Link
                      key={item.to}
                      to={item.to}
                      title={collapsed ? item.label : undefined}
                      className={cn(
                        "relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors",
                        collapsed && "lg:justify-center",
                        active
                          ? "bg-sidebar-primary text-sidebar-primary-foreground"
                          : "text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                      )}
                    >
                      <Icon className="size-4 shrink-0" />
                      <span className={cn("truncate", collapsed && "lg:hidden")}>{item.label}</span>
                      {item.badge ? (
                        <span
                          className={cn(
                            "ml-auto rounded-full px-2 py-0.5 text-[10px] font-semibold",
                            active
                              ? "bg-sidebar text-sidebar-foreground"
                              : "bg-sidebar-accent text-sidebar-foreground",
                            collapsed && "lg:absolute lg:top-1 lg:right-1 lg:ml-0",
                          )}
                        >
                          {item.badge}
                        </span>
                      ) : null}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        <p
          className={cn(
            "mt-4 border-t border-sidebar-border pt-4 text-[11px] leading-relaxed text-sidebar-foreground/60",
            collapsed && "lg:hidden",
          )}
        >
          {user.role === "processor"
            ? "Live application · practice workspace records in this browser"
            : "Live register · Beldium Processing Compliance API"}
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
        <header className="sticky top-0 z-20 border-b border-border bg-card/90 backdrop-blur">
          <div className="flex flex-wrap items-center gap-3 px-4 py-3 sm:px-6 sm:py-4 lg:px-8">
            <div className="relative hidden min-w-0 flex-1 md:block">
              <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
              <input
                className="flex h-9 w-full max-w-md rounded-md border border-input bg-transparent py-1 pr-3 pl-9 text-sm shadow-sm outline-none placeholder:text-muted-foreground focus-visible:ring-1 focus-visible:ring-ring"
                placeholder="Search applications, processors, Beldium Batch IDs…"
              />
            </div>

            <div className="ml-auto flex flex-wrap items-center gap-2">
              <GetHelpLink compact className="sm:hidden" />
              <GetHelpLink className="hidden sm:inline-flex" />
              <Pill
                tone={
                  user.role === "operator"
                    ? "primary"
                    : user.role === "processor"
                      ? "warning"
                      : "info"
                }
              >
                {user.role === "operator"
                  ? "Compliance Operator"
                  : user.role === "processor"
                    ? "Applicant"
                    : "Oversight · read-only"}
              </Pill>

              <div className="relative" ref={notifRef}>
                <Button
                  variant="outline"
                  onClick={() => setNotifOpen((v) => !v)}
                  className="relative size-11 rounded-xl border-border p-0"
                  aria-label="Notifications"
                  aria-expanded={notifOpen}
                  aria-haspopup="menu"
                >
                  <Bell className="size-4" />
                  <span className="absolute top-2 right-2 size-2 rounded-full bg-destructive" />
                </Button>
                {notifOpen ? (
                  <div className="absolute right-0 z-40 mt-2 w-80 rounded-xl border border-border bg-popover p-2 text-popover-foreground shadow-md">
                    <p className="px-3 py-2 text-xs font-semibold text-muted-foreground uppercase">
                      Notifications
                    </p>
                    {notifications.length === 0 ? (
                      <p className="px-3 py-6 text-center text-xs text-muted-foreground">
                        Nothing needs your attention.
                      </p>
                    ) : null}
                    {notifications.map((n) => {
                      const body = (
                        <>
                          <div className="flex items-start gap-2">
                            <span
                              className={cn(
                                "mt-1 size-2 shrink-0 rounded-full",
                                n.kind === "error"
                                  ? "bg-destructive"
                                  : n.kind === "warn"
                                    ? "bg-warning"
                                    : "bg-primary",
                              )}
                            />
                            <p className="text-xs font-medium">{n.title}</p>
                            <span className="ml-auto shrink-0 text-[10px] text-muted-foreground">
                              {n.at}
                            </span>
                          </div>
                          <p className="mt-1 pl-4 text-[11px] text-muted-foreground">{n.body}</p>
                          {n.target ? (
                            <p className="mt-1 pl-4 text-[11px] font-medium text-primary">
                              View record →
                            </p>
                          ) : null}
                        </>
                      );
                      // Only a row that leads somewhere is a link; the rest keep
                      // the same shape without pretending to be clickable.
                      return n.target ? (
                        <Link
                          key={n.id}
                          to={n.target.to}
                          search={n.target.search ?? {}}
                          onClick={() => setNotifOpen(false)}
                          className="block rounded-lg px-3 py-2 text-left hover:bg-accent"
                        >
                          {body}
                        </Link>
                      ) : (
                        <div key={n.id} className="rounded-lg px-3 py-2">
                          {body}
                        </div>
                      );
                    })}
                    <div className="mt-1 flex gap-1 border-t border-border pt-1">
                      {(user.role === "processor"
                        ? [
                            { to: "/processing/processor/findings", label: "All findings" },
                            { to: "/processing/processor/inspections", label: "Inspections" },
                          ]
                        : [
                            { to: "/processing/nonconformities", label: "All findings" },
                            { to: "/processing/environmental", label: "All alerts" },
                            { to: "/processing/inspections", label: "Inspections" },
                          ]
                      ).map((link) => (
                        <Link
                          key={link.to}
                          to={link.to}
                          onClick={() => setNotifOpen(false)}
                          className="flex-1 rounded-lg px-3 py-2 text-center text-[11px] font-medium hover:bg-accent"
                        >
                          {link.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="outline"
                    className="h-11 gap-3 rounded-xl border-border pl-2 pr-3"
                  >
                    <span className="flex size-8 items-center justify-center rounded-lg bg-secondary font-display text-xs font-semibold text-secondary-foreground">
                      {user.initials}
                    </span>
                    <span className="hidden text-left leading-tight sm:block">
                      <span className="block text-sm font-medium text-foreground">{user.name}</span>
                      <span className="block text-xs text-muted-foreground">{user.title}</span>
                    </span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-72 rounded-xl">
                  <DropdownMenuLabel className="text-xs font-normal text-muted-foreground">
                    {user.org}
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    className="gap-2 rounded-lg"
                    onSelect={() => {
                      signOut();
                      navigate({ to: "/signin" });
                    }}
                  >
                    <LogOut className="size-4" />
                    <span className="text-sm">Sign out</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </header>
        <nav className="flex gap-1 overflow-x-auto border-b border-border bg-card/95 px-4 py-2 backdrop-blur lg:hidden">
          {nav
            .flatMap((group) => group.items)
            .map((item) => (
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

        <main className="mx-auto w-full max-w-[1400px] min-w-0 flex-1 space-y-6 px-6 py-8">
          {children}
        </main>
      </div>
    </div>
  );
}
