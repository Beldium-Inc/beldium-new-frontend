import { i as __toESM } from "../_runtime.mjs";
import { o as roleIn } from "./verticals-qj1aJwpj.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { r as useSession } from "./session-kMVJ3CWi.mjs";
import { n as useAuth } from "./auth-Vm7pVrJ0.mjs";
import { t as useSignOut } from "./sign-out-CsvLx1AH.mjs";
import { S as useNavigate, b as Link, g as Outlet, p as useRouterState } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { t as BeldiumLogo } from "./beldium-logo-Ct9i_Opf.mjs";
import { A as Scale, An as Activity, At as FileText, Ct as FolderOpen, T as Settings, at as LogOut, bt as Gavel, dt as LayoutDashboard, et as Map, pt as KeyRound, r as Users, t as X, v as Sparkles, w as ShieldAlert } from "../_libs/lucide-react.mjs";
import { t as DashboardHeader } from "./dashboard-header-BdpwG8CL.mjs";
import { R as useGovernanceMe, i as Loading, r as LoadError } from "./ui-ndn5eUQo.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/governance-BiWAU-CJ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var NAV = [
	{
		to: "/governance/dashboard",
		label: "Dashboard",
		icon: LayoutDashboard
	},
	{
		to: "/governance/policies",
		label: "Policy Briefing",
		icon: FileText
	},
	{
		to: "/governance/impact",
		label: "Regulatory Impact",
		icon: Scale
	},
	{
		to: "/governance/regulatory",
		label: "Regulatory Analysis",
		icon: Gavel
	},
	{
		to: "/governance/risks",
		label: "Risk Management",
		icon: ShieldAlert
	},
	{
		to: "/governance/compliance",
		label: "Compliance Intelligence",
		icon: Activity
	},
	{
		to: "/governance/stakeholders",
		label: "Stakeholder Intelligence",
		icon: Users
	},
	{
		to: "/governance/roadmap",
		label: "Roadmap & KPIs",
		icon: Map
	},
	{
		to: "/governance/copilot",
		label: "Governance Copilot",
		icon: Sparkles
	},
	{
		to: "/governance/documents",
		label: "Documents & Reports",
		icon: FolderOpen
	},
	{
		to: "/governance/admin",
		label: "Administration",
		icon: Settings,
		needs: "manage_access"
	},
	{
		to: "/governance/security",
		label: "Security",
		icon: KeyRound
	}
];
function GovernanceShell({ children, onSignOut }) {
	const { user } = useAuth();
	const me = useGovernanceMe();
	const navigate = useNavigate();
	const pathname = useRouterState({ select: (s) => s.location.pathname });
	const [open, setOpen] = import_react.useState(false);
	import_react.useEffect(() => setOpen(false), [pathname]);
	const current = NAV.find((n) => pathname.startsWith(n.to));
	const capabilities = me.data?.capabilities;
	const nav = NAV.filter((n) => !n.needs || capabilities?.[n.needs]);
	if (me.isPending) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Loading, { label: "Opening the governance workspace…" })
	});
	if (me.isError) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background p-6",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-md space-y-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadError, { error: me.error }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "outline",
				onClick: onSignOut,
				children: "Sign out"
			})]
		})
	});
	if (!me.data.role) {
		const status = me.data.status;
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex min-h-screen items-center justify-center bg-background p-6",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "w-full max-w-md space-y-4 rounded-xl border bg-card p-6 shadow-card",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BeldiumLogo, { className: "size-11" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "font-display text-2xl font-semibold",
						children: status === "pending" ? "Access request pending" : "No governance access"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted-foreground",
						children: status === "pending" ? "Your request is waiting for a Super Administrator to review it. You will be able to open the workspace once it is approved." : status === "suspended" ? "Your governance access is suspended. Ask a Super Administrator to restore it." : status === "declined" ? `Your access request was declined${me.data.member?.decision_notes ? `: ${me.data.member.decision_notes}` : "."}` : "This account is not a member of the Governance & Risk workspace. Use the link in your invitation email, or request access."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap gap-2",
						children: [status === "none" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							onClick: () => navigate({ to: "/governance/request-access" }),
							children: "Request access"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "outline",
							onClick: onSignOut,
							children: "Sign out"
						})]
					})
				]
			})
		});
	}
	const sidebar = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/governance/dashboard",
			className: "flex items-center gap-2 px-5 py-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BeldiumLogo, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "leading-tight",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "font-display text-base font-semibold text-sidebar-accent-foreground",
					children: "Beldium"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-xs opacity-70",
					children: "Governance & Risk"
				})]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
			className: "flex-1 space-y-0.5 overflow-y-auto px-3",
			"aria-label": "Governance",
			children: nav.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: n.to,
				className: "flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
				activeProps: { className: "bg-sidebar-accent text-sidebar-accent-foreground font-medium" },
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(n.icon, { className: "h-4 w-4" }),
					" ",
					n.label
				]
			}, n.to))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "border-t border-sidebar-border p-4 text-xs",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "truncate font-medium text-sidebar-accent-foreground",
					children: user ? `${user.first_name} ${user.last_name}`.trim() || user.email : ""
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "opacity-70",
					children: me.data.role_label
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "ghost",
					className: "mt-3 w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
					onClick: onSignOut,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, {}), " Sign out"]
				})
			]
		})
	] });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-screen bg-background",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
				className: "sticky top-0 hidden h-screen w-64 shrink-0 flex-col bg-sidebar text-sidebar-foreground lg:flex",
				children: sidebar
			}),
			open && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "fixed inset-0 z-40 lg:hidden",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "absolute inset-0 bg-black/40",
					"aria-label": "Close navigation",
					onClick: () => setOpen(false)
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
					className: "relative flex h-full w-72 flex-col bg-sidebar text-sidebar-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "absolute top-4 right-4 text-sidebar-foreground",
						"aria-label": "Close navigation",
						onClick: () => setOpen(false),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-5" })
					}), sidebar]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex min-w-0 flex-1 flex-col",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DashboardHeader, {
					title: current?.label ?? "Governance",
					subtitle: "Beldium Governance, Risk & Policy Intelligence",
					onOpenNav: () => setOpen(true),
					actions: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: cn("rounded-full bg-accent px-2.5 py-1 text-xs font-medium text-accent-foreground"),
						children: me.data.role_label
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
					className: "min-w-0 flex-1 p-4 md:p-6 lg:p-8",
					children
				})]
			})
		]
	});
}
var OPEN_PATHS = ["/governance/invitation", "/governance/request-access"];
function GovernanceLayout() {
	const { session, hydrated } = useSession();
	const signOut = useSignOut();
	const navigate = useNavigate();
	const pathname = useRouterState({ select: (s) => s.location.pathname });
	const open = OPEN_PATHS.some((p) => pathname.startsWith(p));
	const role = session?.vertical === "governance" ? session.role : null;
	const valid = role !== null && roleIn("governance", role) !== void 0;
	(0, import_react.useEffect)(() => {
		if (!open && hydrated && !valid) navigate({ to: "/signin" });
	}, [
		open,
		hydrated,
		valid,
		navigate
	]);
	if (open) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		"data-vertical": "governance",
		className: "min-h-screen bg-background text-foreground",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {})
	});
	if (!hydrated || !valid) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted-foreground",
			children: hydrated ? "Redirecting to sign in…" : "Loading workspace…"
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		"data-vertical": "governance",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GovernanceShell, {
			onSignOut: signOut,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {})
		})
	});
}
//#endregion
export { GovernanceLayout as component };
