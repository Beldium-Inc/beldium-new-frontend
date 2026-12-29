import * as React from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  BadgeCheck,
  BellRing,
  Building2,
  ChevronsLeft,
  ChevronsRight,
  ClipboardList,
  FileStack,
  Gauge,
  LayoutDashboard,
  LogOut,
  PlusCircle,
  ScrollText,
  Ship,
  Users,
  KeyRound,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useStore } from "@/shared/sectors/export/store";
import type { Role } from "@/shared/sectors/export/mock-data";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { BeldiumLogo } from "@/components/beldium-logo";
import { DashboardHeader } from "@/components/dashboard-header";

type NavItem = { to: string; label: string; icon: React.ElementType; exact?: boolean };

const NAV: Record<Role, NavItem[]> = {
  operator: [
    { to: "/export/queue", label: "Review queue", icon: ClipboardList },
    { to: "/export/shipments", label: "Shipments", icon: Ship },
    { to: "/export/exporters", label: "Exporters", icon: Building2 },
    { to: "/export/documents", label: "Documents", icon: FileStack },
    { to: "/export/monitoring", label: "Monitoring", icon: BellRing },
    { to: "/export/team", label: "Team", icon: Users },
    { to: "/export/security", label: "Security", icon: KeyRound },
  ],
  // The Export Hub (export.beldium.com). The first four are the exporter
  // workspace; "Beldium record" onwards are the live records the compliance
  // desk reviews (admission application, submitted shipments, documents).
  exporter: [
    { to: "/export/exporter", label: "Dashboard", icon: LayoutDashboard, exact: true },
    { to: "/export/exporter/onboarding", label: "Organisation onboarding", icon: Building2 },
    { to: "/export/exporter/shipments", label: "My shipments", icon: Ship },
    { to: "/export/exporter/shipments/new", label: "New shipment", icon: PlusCircle, exact: true },
    { to: "/export/dashboard", label: "Beldium record", icon: BadgeCheck },
    { to: "/export/shipments", label: "Submitted consignments", icon: ScrollText },
    { to: "/export/documents", label: "Documents", icon: FileStack },
    { to: "/export/monitoring", label: "Alerts", icon: BellRing },
    { to: "/export/team", label: "Team", icon: Users },
    { to: "/export/security", label: "Security", icon: KeyRound },
  ],
  regulator: [
    { to: "/export/oversight", label: "Oversight", icon: Gauge },
    { to: "/export/shipments", label: "Consignments", icon: Ship },
    { to: "/export/documents", label: "Document register", icon: ScrollText },
    { to: "/export/monitoring", label: "Monitoring", icon: BellRing },
    { to: "/export/team", label: "Team", icon: Users },
    { to: "/export/security", label: "Security", icon: KeyRound },
  ],
};

const ROLE_LABEL: Record<Role, string> = {
  operator: "Compliance operator",
  exporter: "Exporter",
  regulator: "Regulatory oversight",
};

export function AppShell({
  title,
  subtitle,
  actions,
  children,
}: {
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
}) {
  const { user, logout } = useStore();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [collapsed, setCollapsed] = React.useState(() => {
    if (typeof window === "undefined") return false;
    try {
      return window.localStorage.getItem("export-nav-collapsed") === "1";
    } catch {
      return false;
    }
  });

  React.useEffect(() => {
    try {
      window.localStorage.setItem("export-nav-collapsed", collapsed ? "1" : "0");
    } catch {
      // ignore write failures (private mode, disabled storage)
    }
  }, [collapsed]);

  if (!user) return null;
  const items = NAV[user.role];

  // "My shipments" stays lit on a shipment's page but not on New shipment,
  // which has its own entry; exact entries only light on their own page.
  const isActive = (item: NavItem) =>
    pathname === item.to ||
    pathname === `${item.to}/` ||
    (!item.exact &&
      pathname.startsWith(`${item.to}/`) &&
      !items.some(
        (other) => other.exact && (pathname === other.to || pathname === `${other.to}/`),
      ));

  // The same frame as the warehousing and processing sectors: sidebar, brand
  // block and nav from the shared standard, the shared header and a profile
  // menu that holds Log out.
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
            <p className="font-heading text-sm font-semibold text-sidebar-accent-foreground">
              Beldium
            </p>
            <p className="text-xs text-sidebar-foreground/70">
              {user.role === "exporter" ? "Export Hub" : "Export Compliance"}
            </p>
          </div>
        </div>

        <nav className="mt-8 flex flex-1 flex-col gap-1 overflow-y-auto">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                title={collapsed ? item.label : undefined}
                className={cn(
                  "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors",
                  collapsed && "lg:justify-center",
                  isActive(item)
                    ? "bg-sidebar-primary text-sidebar-primary-foreground"
                    : "text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                )}
              >
                <Icon className="size-4 shrink-0" />
                <span className={cn(collapsed && "lg:hidden")}>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <p
          className={cn(
            "mt-4 border-t border-sidebar-border pt-4 text-[11px] leading-relaxed text-sidebar-foreground/60",
            collapsed && "lg:hidden",
          )}
        >
          Compliance verification records issued by Beldium are independent assurance documents, not
          government permits.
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
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="outline"
                    className="h-11 gap-3 rounded-xl border-border pl-2 pr-3"
                  >
                    <span className="flex size-8 items-center justify-center rounded-lg bg-secondary font-heading text-xs font-semibold text-secondary-foreground">
                      {user.initials}
                    </span>
                    <span className="hidden text-left leading-tight sm:block">
                      <span className="block text-sm font-medium text-foreground">{user.name}</span>
                      <span className="block text-xs text-muted-foreground">
                        {ROLE_LABEL[user.role]}
                      </span>
                    </span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-72 rounded-2xl">
                  <DropdownMenuLabel className="text-xs font-normal text-muted-foreground">
                    {user.org}
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="gap-2 rounded-lg" onSelect={logout}>
                    <LogOut className="size-4" />
                    <span className="text-sm">Log out</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          }
        />
        <nav className="flex gap-1 overflow-x-auto border-b border-border bg-card/95 px-4 py-2 backdrop-blur lg:hidden">
          {items.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={cn(
                "whitespace-nowrap rounded-lg px-3 py-1.5 text-xs",
                isActive(item) ? "bg-secondary text-secondary-foreground" : "text-muted-foreground",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <main className="mx-auto w-full max-w-[1400px] flex-1 space-y-6 px-6 py-8">{children}</main>
      </div>
    </div>
  );
}
