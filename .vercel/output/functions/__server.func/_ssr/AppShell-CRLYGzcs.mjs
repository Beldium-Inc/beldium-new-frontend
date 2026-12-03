import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { u as useStore } from "./store-uSGHYJwz.mjs";
import { b as Link, p as useRouterState } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { t as BeldiumLogo } from "./beldium-logo-Ct9i_Opf.mjs";
import { Sn as BellRing, Xt as ClipboardList, at as LogOut, dt as LayoutDashboard, jt as FileStack, k as ScrollText, on as ChevronsRight, pt as KeyRound, r as Users, sn as ChevronsLeft, tn as CirclePlus, vn as Building2, x as Ship, xt as Gauge } from "../_libs/lucide-react.mjs";
import { t as DashboardHeader } from "./dashboard-header-BdpwG8CL.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/AppShell-CRLYGzcs.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var NAV = {
	operator: [
		{
			to: "/export/queue",
			label: "Review queue",
			icon: ClipboardList
		},
		{
			to: "/export/shipments",
			label: "Shipments",
			icon: Ship
		},
		{
			to: "/export/exporters",
			label: "Exporters",
			icon: Building2
		},
		{
			to: "/export/documents",
			label: "Documents",
			icon: FileStack
		},
		{
			to: "/export/monitoring",
			label: "Monitoring",
			icon: BellRing
		},
		{
			to: "/export/team",
			label: "Team",
			icon: Users
		},
		{
			to: "/export/security",
			label: "Security",
			icon: KeyRound
		}
	],
	exporter: [
		{
			to: "/export/dashboard",
			label: "Dashboard",
			icon: LayoutDashboard
		},
		{
			to: "/export/shipments",
			label: "My shipments",
			icon: Ship
		},
		{
			to: "/export/shipments/new",
			label: "New shipment",
			icon: CirclePlus
		},
		{
			to: "/export/documents",
			label: "Documents",
			icon: FileStack
		},
		{
			to: "/export/monitoring",
			label: "Alerts",
			icon: BellRing
		},
		{
			to: "/export/team",
			label: "Team",
			icon: Users
		},
		{
			to: "/export/security",
			label: "Security",
			icon: KeyRound
		}
	],
	regulator: [
		{
			to: "/export/oversight",
			label: "Oversight",
			icon: Gauge
		},
		{
			to: "/export/shipments",
			label: "Consignments",
			icon: Ship
		},
		{
			to: "/export/documents",
			label: "Document register",
			icon: ScrollText
		},
		{
			to: "/export/monitoring",
			label: "Monitoring",
			icon: BellRing
		},
		{
			to: "/export/team",
			label: "Team",
			icon: Users
		},
		{
			to: "/export/security",
			label: "Security",
			icon: KeyRound
		}
	]
};
var ROLE_LABEL = {
	operator: "Compliance operator",
	exporter: "Exporter",
	regulator: "Regulatory oversight"
};
function AppShell({ title, subtitle, actions, children }) {
	const { user, logout } = useStore();
	const pathname = useRouterState({ select: (s) => s.location.pathname });
	const [mobileNav, setMobileNav] = import_react.useState(false);
	const [collapsed, setCollapsed] = import_react.useState(() => {
		if (typeof window === "undefined") return false;
		try {
			return window.localStorage.getItem("export-nav-collapsed") === "1";
		} catch {
			return false;
		}
	});
	import_react.useEffect(() => setMobileNav(false), [pathname]);
	import_react.useEffect(() => {
		try {
			window.localStorage.setItem("export-nav-collapsed", collapsed ? "1" : "0");
		} catch {}
	}, [collapsed]);
	if (!user) return null;
	const items = NAV[user.role];
	const navList = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
		className: "flex flex-col gap-1",
		children: items.map((item) => {
			const active = pathname === item.to || item.to !== "/" && pathname.startsWith(`${item.to}/`);
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: item.to,
				title: collapsed ? item.label : void 0,
				className: cn("flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors", collapsed && "lg:justify-center", active ? "bg-sidebar-accent text-sidebar-accent-foreground" : "text-sidebar-foreground/75 hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground"),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, { className: "size-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: cn(collapsed && "lg:hidden"),
					children: item.label
				})]
			}, item.to);
		})
	});
	const brand = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cn("flex items-center gap-2.5", collapsed && "lg:justify-center"),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BeldiumLogo, { className: "size-9 rounded-lg" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: cn("leading-tight", collapsed && "lg:hidden"),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-display text-sm font-semibold text-sidebar-primary",
				children: "Beldium"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-[11px] text-sidebar-foreground/70",
				children: "Export Compliance"
			})]
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-background",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: cn("fixed inset-y-0 left-0 z-40 hidden flex-col justify-between border-r border-sidebar-border bg-sidebar px-4 py-5 transition-[width] duration-200 lg:flex", collapsed ? "w-64 lg:w-20" : "w-64"),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-8",
						children: [brand, navList]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: cn("space-y-3 border-t border-sidebar-border pt-4", collapsed && "lg:hidden"),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] leading-relaxed text-sidebar-foreground/60",
							children: "Compliance verification records issued by Beldium are independent assurance documents, not government permits."
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => setCollapsed((c) => !c),
						"aria-label": collapsed ? "Expand navigation" : "Collapse navigation",
						className: "absolute top-8 -right-3 z-10 hidden size-6 items-center justify-center rounded-full border border-border bg-card text-muted-foreground shadow-sm hover:text-foreground lg:flex",
						children: collapsed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronsRight, { className: "size-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronsLeft, { className: "size-3.5" })
					})
				]
			}),
			mobileNav && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "fixed inset-0 z-50 lg:hidden",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					"aria-label": "Close navigation",
					className: "absolute inset-0 bg-primary/40",
					onClick: () => setMobileNav(false)
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "absolute inset-y-0 left-0 max-w-[85vw] w-64 space-y-8 overflow-y-auto bg-sidebar px-4 py-5",
					children: [brand, navList]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: cn("transition-[padding] duration-200", collapsed ? "lg:pl-20" : "lg:pl-64"),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DashboardHeader, {
					title,
					subtitle,
					onOpenNav: () => setMobileNav(true),
					actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						actions,
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "hidden items-center gap-2.5 border-l border-border pl-3 sm:flex",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "grid size-9 place-items-center rounded-full bg-accent text-xs font-semibold text-accent-foreground",
								children: user.initials
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "leading-tight",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-medium",
									children: user.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-muted-foreground",
									children: ROLE_LABEL[user.role]
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "outline",
							size: "sm",
							onClick: logout,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "size-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "hidden sm:inline",
								children: "Log out"
							})]
						})
					] })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
					className: "mx-auto w-full max-w-[1400px] space-y-6 px-4 py-6 sm:px-6",
					children
				})]
			})
		]
	});
}
//#endregion
export { AppShell as t };
