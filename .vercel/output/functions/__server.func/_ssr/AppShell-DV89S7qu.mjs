import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { S as useNavigate, b as Link, p as useRouterState } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { t as BeldiumLogo } from "./beldium-logo-Ct9i_Opf.mjs";
import { At as FileText, C as ShieldCheck, O as Search, Zt as ClipboardCheck, at as LogOut, dt as LayoutDashboard, ft as Landmark, g as Tags, k as ScrollText, on as ChevronsRight, pt as KeyRound, r as Users, sn as ChevronsLeft, t as X, xn as Bell, yn as Boxes } from "../_libs/lucide-react.mjs";
import { t as DashboardHeader } from "./dashboard-header-BdpwG8CL.mjs";
import { c as useDemo, n as ROLE_LABEL, r as ROLE_PERSONA } from "./store-YsM4WZo5.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/AppShell-DV89S7qu.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var NAV = [
	{
		to: "/marketplace/dashboard",
		label: "Dashboard",
		icon: LayoutDashboard
	},
	{
		to: "/marketplace/marketplace",
		label: "Find supply",
		icon: Search
	},
	{
		to: "/marketplace/rfqs",
		label: "RFQs",
		icon: ClipboardCheck
	},
	{
		to: "/marketplace/offers",
		label: "Offers",
		icon: Tags
	},
	{
		to: "/marketplace/orders",
		label: "Orders & contracts",
		icon: Boxes
	},
	{
		to: "/marketplace/finance",
		label: "Finance",
		icon: Landmark
	},
	{
		to: "/marketplace/documents",
		label: "Documents",
		icon: FileText
	},
	{
		to: "/marketplace/compliance",
		label: "Compliance",
		icon: ShieldCheck
	},
	{
		to: "/marketplace/notifications",
		label: "Notifications",
		icon: Bell
	},
	{
		to: "/marketplace/team",
		label: "Team",
		icon: Users
	},
	{
		to: "/marketplace/security",
		label: "Security",
		icon: KeyRound
	}
];
function AppShell({ title, subtitle, actions, children }) {
	const { state, hydrated, logout } = useDemo();
	const navigate = useNavigate();
	const pathname = useRouterState({ select: (s) => s.location.pathname });
	const [open, setOpen] = (0, import_react.useState)(false);
	const [collapsed, setCollapsed] = (0, import_react.useState)(() => {
		if (typeof window === "undefined") return false;
		try {
			return window.localStorage.getItem("marketplace-nav-collapsed") === "1";
		} catch {
			return false;
		}
	});
	(0, import_react.useEffect)(() => {
		if (hydrated && !state.role) navigate({
			to: "/signin",
			replace: true
		});
	}, [
		hydrated,
		state.role,
		navigate
	]);
	(0, import_react.useEffect)(() => setOpen(false), [pathname]);
	(0, import_react.useEffect)(() => {
		try {
			window.localStorage.setItem("marketplace-nav-collapsed", collapsed ? "1" : "0");
		} catch {}
	}, [collapsed]);
	if (!state.role) return null;
	const persona = ROLE_PERSONA[state.role];
	const unread = state.notifications.filter((n) => !n.read && (n.audience === state.role || n.audience === "all")).length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen lg:flex",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: cn("navy-panel fixed inset-y-0 left-0 z-40 flex max-w-[85vw] flex-col transition-[transform,width] duration-200 lg:sticky lg:top-0 lg:h-screen lg:max-w-none lg:translate-x-0", open ? "translate-x-0" : "-translate-x-full", collapsed ? "w-72 lg:w-20" : "w-72"),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: cn("flex items-center py-6", collapsed ? "justify-center px-3 lg:px-3" : "justify-between px-6"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/marketplace/dashboard",
							className: cn("flex items-center gap-2.5", collapsed && "lg:justify-center"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BeldiumLogo, { className: "size-10 shrink-0 rounded-3xl" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: cn("font-display text-base leading-tight font-semibold", collapsed && "lg:hidden"),
								children: ["Beldium", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-[11px] font-normal tracking-wide text-primary-foreground/60 uppercase",
									children: "Marketplace compliance"
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "lg:hidden",
							onClick: () => setOpen(false),
							"aria-label": "Close navigation",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-5" })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
						className: "flex-1 space-y-1 overflow-y-auto px-3 pb-4",
						children: NAV.map((item) => {
							const active = pathname === item.to || item.to !== "/marketplace/dashboard" && pathname.startsWith(item.to);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: item.to,
								title: collapsed ? item.label : void 0,
								className: cn("relative flex items-center gap-3 rounded-3xl px-3 py-2.5 text-sm font-medium transition-colors", collapsed && "lg:justify-center", active ? "bg-secondary text-secondary-foreground" : "text-primary-foreground/75 hover:bg-primary-foreground/10 hover:text-primary-foreground"),
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, { className: "size-4 shrink-0" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: cn("flex-1", collapsed && "lg:hidden"),
										children: item.label
									}),
									item.to === "/marketplace/notifications" && unread > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: cn("rounded-full bg-destructive px-1.5 py-0.5 text-[10px] font-semibold text-destructive-foreground", collapsed && "lg:absolute lg:top-1 lg:right-1"),
										children: unread
									})
								]
							}, item.to);
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: cn("border-t border-primary-foreground/10 p-4", collapsed && "lg:flex lg:flex-col lg:items-center"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: cn("mb-3", collapsed && "lg:hidden"),
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-medium",
									children: persona.name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-primary-foreground/60",
									children: persona.org
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 inline-flex rounded bg-primary-foreground/10 px-2 py-0.5 text-[11px]",
									children: ROLE_LABEL[state.role]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => {
								logout();
								navigate({
									to: "/signin",
									replace: true
								});
							},
							title: collapsed ? "Log out" : void 0,
							className: cn("flex w-full items-center justify-center gap-2 rounded-md border border-primary-foreground/20 px-3 py-2 text-sm font-medium hover:bg-primary-foreground/10", collapsed && "lg:w-auto lg:px-2.5"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "size-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: cn(collapsed && "lg:hidden"),
								children: "Log out"
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => setCollapsed((c) => !c),
						"aria-label": collapsed ? "Expand navigation" : "Collapse navigation",
						className: "absolute top-8 -right-3 z-10 hidden size-6 items-center justify-center rounded-full border border-border bg-card text-muted-foreground shadow-sm hover:text-foreground lg:flex",
						children: collapsed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronsRight, { className: "size-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronsLeft, { className: "size-3.5" })
					})
				]
			}),
			open && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-30 bg-primary/40 lg:hidden",
				onClick: () => setOpen(false),
				"aria-hidden": true
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex min-w-0 flex-1 flex-col",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DashboardHeader, {
					title,
					subtitle,
					actions,
					onOpenNav: () => setOpen(true)
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
					className: "flex-1 px-4 py-6 sm:px-6 lg:px-8",
					children
				})]
			})
		]
	});
}
function DemoNote({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
		className: "flex items-start gap-2 rounded-md border border-secondary bg-secondary/40 px-3 py-2 text-xs text-primary",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScrollText, { className: "mt-0.5 size-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children })]
	});
}
function Metric({ label, value, hint, tone = "default" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "surface p-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-medium tracking-wide text-muted-foreground uppercase",
				children: label
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: cn("font-display mt-2 text-2xl font-semibold", tone === "warning" && "text-warning-foreground", tone === "success" && "text-success", tone === "danger" && "text-destructive"),
				children: value
			}),
			hint && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-xs text-muted-foreground",
				children: hint
			})
		]
	});
}
function SectionCard({ title, description, actions, children, className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: cn("surface p-5", className),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-4 flex flex-wrap items-start justify-between gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-base font-semibold",
				children: title
			}), description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-0.5 text-sm text-muted-foreground",
				children: description
			})] }), actions]
		}), children]
	});
}
//#endregion
export { SectionCard as i, DemoNote as n, Metric as r, AppShell as t };
