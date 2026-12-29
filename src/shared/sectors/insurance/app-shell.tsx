import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import {
  Activity,
  Briefcase,
  Building2,
  ChevronsLeft,
  ChevronsRight,
  ClipboardCheck,
  ClipboardList,
  FileText,
  KeyRound,
  LayoutDashboard,
  LogOut,
  PieChart,
  Repeat,
  Settings,
  ShieldAlert,
  Store,
} from "lucide-react";
import { useAuth } from "@/lib/auth";
import { useSession } from "@/lib/session";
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
import { PracticeBanner } from "./ui";

export type InsuranceRoleId = "operator" | "partner" | "regulator";

const NAV: Record<InsuranceRoleId, { to: string; label: string; icon: typeof LayoutDashboard }[]> =
  {
    operator: [
      { to: "/insurance/operator", label: "Overview", icon: LayoutDashboard },
      { to: "/insurance/operator/marketplace", label: "Marketplace", icon: Store },
      { to: "/insurance/operator/policies", label: "Policies", icon: FileText },
      { to: "/insurance/operator/claims", label: "Claims", icon: ShieldAlert },
      { to: "/insurance/operator/portfolio", label: "Portfolio", icon: PieChart },
      { to: "/insurance/operator/settings", label: "Settings", icon: Settings },
      {
        to: "/insurance/operator/application",
        label: "Institution application",
        icon: ClipboardList,
      },
      { to: "/insurance/security", label: "Security", icon: KeyRound },
    ],
    partner: [
      { to: "/insurance/partner", label: "Overview", icon: LayoutDashboard },
      { to: "/insurance/partner/applications", label: "Applications", icon: Briefcase },
      { to: "/insurance/partner/assessments", label: "Assessments", icon: ClipboardCheck },
      { to: "/insurance/partner/institutions", label: "Institutions", icon: Building2 },
      { to: "/insurance/partner/monitoring", label: "Monitoring", icon: Activity },
      { to: "/insurance/partner/settings", label: "Settings", icon: Settings },
      { to: "/insurance/security", label: "Security", icon: KeyRound },
    ],
    regulator: [
      { to: "/insurance/regulator", label: "Overview", icon: LayoutDashboard },
      { to: "/insurance/regulator/institutions", label: "Institutions", icon: Building2 },
      { to: "/insurance/regulator/monitoring", label: "Monitoring", icon: Activity },
      { to: "/insurance/security", label: "Security", icon: KeyRound },
    ],
  };

const HOME: Record<InsuranceRoleId, string> = {
  operator: "/insurance/operator",
  partner: "/insurance/partner",
  regulator: "/insurance/regulator",
};

/**
 * The insurance sector's dashboard frame, built the same way as the finance
 * and warehouse ones: a sidebar for the seat, the shared header and a role
 * switch between the two compliance-site seats. Insurance institutions work on
 * their own site (insurance.beldium.com), so they get no switch.
 */
export function AppShell({
  role,
  title,
  subtitle,
  actions,
  children,
}: {
  role: InsuranceRoleId;
  title: string;
  subtitle?: string;
  actions?: ReactNode;
  children: ReactNode;
}) {
  const { session, signIn } = useSession();
  const { user } = useAuth();
  const signOut = useSignOut();
  const navigate = useNavigate();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const seat = session?.vertical === "insurance" ? (session.role as InsuranceRoleId) : null;
  const profile = roleIn("insurance", role);
  const switchable: InsuranceRoleId[] =
    role === "operator" ? [] : (["partner", "regulator"] as const).filter((r) => r !== role);
  const [collapsed, setCollapsed] = useState(() => {
    if (typeof window === "undefined") return false;
    try {
      return window.localStorage.getItem("insurance-nav-collapsed") === "1";
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (seat === null) navigate({ to: "/signin", replace: true });
    else if (seat !== role) navigate({ to: HOME[seat], replace: true });
  }, [seat, role, navigate]);

  useEffect(() => {
    try {
      window.localStorage.setItem("insurance-nav-collapsed", collapsed ? "1" : "0");
    } catch {
      // ignore write failures (private mode, disabled storage)
    }
  }, [collapsed]);

  if (seat !== role) return null;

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
            <p className="text-xs text-sidebar-foreground/70">
              {role === "operator" ? "Insurance Hub" : "Insurance Compliance"}
            </p>
          </div>
        </div>

        <nav className="mt-8 flex flex-1 flex-col gap-1">
          {NAV[role].map((item) => {
            const Icon = item.icon;
            const active =
              item.to === HOME[role] ? pathname === item.to : pathname.startsWith(item.to);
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
                  {switchable.length > 0 && <DropdownMenuSeparator />}
                  {switchable.length > 0 && (
                    <DropdownMenuLabel className="text-xs uppercase tracking-wide text-muted-foreground">
                      Switch role
                    </DropdownMenuLabel>
                  )}
                  {switchable.map((r) => (
                    <DropdownMenuItem
                      key={r}
                      className="gap-2 rounded-lg"
                      onSelect={() => {
                        signIn("insurance", r);
                        navigate({ to: HOME[r] });
                      }}
                    >
                      <Repeat className="size-4" />
                      <span className="text-sm">{roleIn("insurance", r)?.label}</span>
                    </DropdownMenuItem>
                  ))}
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
          {NAV[role].map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="whitespace-nowrap rounded-lg px-3 py-1.5 text-xs text-muted-foreground data-[status=active]:bg-secondary data-[status=active]:text-secondary-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <main className="mx-auto w-full max-w-[1400px] flex-1 px-6 py-8">
          <div className="space-y-6">
            <PracticeBanner />
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
