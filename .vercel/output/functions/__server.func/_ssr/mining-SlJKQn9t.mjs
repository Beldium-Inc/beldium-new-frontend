import { i as __toESM } from "../_runtime.mjs";
import { o as roleIn } from "./verticals-qj1aJwpj.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { r as useSession } from "./session-kMVJ3CWi.mjs";
import { t as useSignOut } from "./sign-out-CsvLx1AH.mjs";
import { S as useNavigate, b as Link, g as Outlet, p as useRouterState } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { t as BeldiumLogo } from "./beldium-logo-Ct9i_Opf.mjs";
import { $ as Menu, C as ShieldCheck, Dt as Files, L as Receipt, Tt as FlaskConical, Xt as ClipboardList, _t as History, at as LogOut, d as TriangleAlert, hn as ChartLine, ht as Inbox, on as ChevronsRight, pt as KeyRound, q as Mountain, r as Users, sn as ChevronsLeft, t as X, ut as Leaf, vn as Building2, vt as HardHat, xn as Bell, xt as Gauge, yn as Boxes } from "../_libs/lucide-react.mjs";
import { t as GetHelpLink } from "./get-help-link-xUKMCp66.mjs";
import { t as EvidenceExportLink } from "./evidence-shell-Be3sgPvh.mjs";
import { n as SetupBanner } from "./setup-banner-CdP3emiM.mjs";
import { i as useStore, t as PrototypeStoreProvider } from "./store-klygm7QU.mjs";
import { t as Chip } from "./chips-Bi7SYxYa.mjs";
import { n as PopoverContent, r as PopoverTrigger, t as Popover } from "./popover-Cmlz_mk1.mjs";
import { a as Viewport, i as ScrollAreaThumb, n as Root, r as ScrollAreaScrollbar, t as Corner } from "../_libs/radix-ui__react-scroll-area.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/mining-SlJKQn9t.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var ScrollArea = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Root, {
	ref,
	className: cn("relative overflow-hidden", className),
	...props,
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Viewport, {
			className: "h-full w-full rounded-[inherit]",
			children
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScrollBar, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Corner, {})
	]
}));
ScrollArea.displayName = Root.displayName;
var ScrollBar = import_react.forwardRef(({ className, orientation = "vertical", ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScrollAreaScrollbar, {
	ref,
	orientation,
	className: cn("flex touch-none select-none transition-colors", orientation === "vertical" && "h-full w-2.5 border-l border-l-transparent p-[1px]", orientation === "horizontal" && "h-2.5 flex-col border-t border-t-transparent p-[1px]", className),
	...props,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScrollAreaThumb, { className: "relative flex-1 rounded-full bg-border" })
}));
ScrollBar.displayName = ScrollAreaScrollbar.displayName;
var partnerNav = [
	{
		label: "Dashboard",
		to: "/mining/dashboard",
		icon: "gauge",
		group: "Overview"
	},
	{
		label: "Applications",
		to: "/mining/applications",
		icon: "inbox",
		group: "Intake"
	},
	{
		label: "Mining Organisations",
		to: "/mining/organisations",
		icon: "building",
		group: "Register"
	},
	{
		label: "Mining Sites",
		to: "/mining/sites",
		icon: "mountain",
		group: "Register"
	},
	{
		label: "Pending Reviews",
		to: "/mining/reviews",
		icon: "clipboard",
		group: "Review"
	},
	{
		label: "Documents & Licences",
		to: "/mining/documents",
		icon: "files",
		group: "Review"
	},
	{
		label: "Inspections",
		to: "/mining/inspections",
		icon: "hardhat",
		group: "Field"
	},
	{
		label: "Sampling & Quality",
		to: "/mining/sampling",
		icon: "flask",
		group: "Field"
	},
	{
		label: "Environmental & Safety",
		to: "/mining/environmental",
		icon: "leaf",
		group: "Field"
	},
	{
		label: "Risk",
		to: "/mining/risk",
		icon: "shield",
		group: "Assurance"
	},
	{
		label: "Non-Conformities",
		to: "/mining/nonconformities",
		icon: "alert",
		group: "Assurance"
	},
	{
		label: "Reports",
		to: "/mining/reports",
		icon: "chart",
		group: "Assurance"
	},
	{
		label: "Audit Trail",
		to: "/mining/audit",
		icon: "history",
		group: "Assurance"
	},
	{
		label: "Team",
		to: "/mining/team",
		icon: "users",
		group: "Company"
	},
	{
		label: "Security",
		to: "/mining/security",
		icon: "key",
		group: "Company"
	}
];
var minerNav = [
	{
		label: "Dashboard",
		to: "/mining/dashboard",
		icon: "gauge",
		group: "Overview"
	},
	{
		label: "My Organisation",
		to: "/mining/organisations",
		icon: "building",
		group: "Company"
	},
	{
		label: "My Sites",
		to: "/mining/sites",
		icon: "mountain",
		group: "Company"
	},
	{
		label: "Licences",
		to: "/mining/documents",
		icon: "files",
		group: "Company"
	},
	{
		label: "Production",
		to: "/mining/production",
		icon: "chart",
		group: "Operations"
	},
	{
		label: "Inventory",
		to: "/mining/inventory",
		icon: "boxes",
		group: "Operations"
	},
	{
		label: "Transactions",
		to: "/mining/transactions",
		icon: "receipt",
		group: "Operations"
	},
	{
		label: "Sampling & Quality",
		to: "/mining/sampling",
		icon: "flask",
		group: "Operations"
	},
	{
		label: "Environmental & Safety",
		to: "/mining/environmental",
		icon: "leaf",
		group: "Compliance"
	},
	{
		label: "Compliance",
		to: "/mining/compliance",
		icon: "shield",
		group: "Compliance"
	},
	{
		label: "Action Required",
		to: "/mining/actions",
		icon: "alert",
		group: "Compliance"
	},
	{
		label: "Inspections",
		to: "/mining/inspections",
		icon: "hardhat",
		group: "Compliance"
	},
	{
		label: "Team",
		to: "/mining/team",
		icon: "users",
		group: "Company"
	},
	{
		label: "Security",
		to: "/mining/security",
		icon: "key",
		group: "Company"
	}
];
var regulatorNav = [
	{
		label: "Oversight Dashboard",
		to: "/mining/dashboard",
		icon: "gauge",
		group: "Overview"
	},
	{
		label: "Organisations",
		to: "/mining/organisations",
		icon: "building",
		group: "Register"
	},
	{
		label: "Mining Sites",
		to: "/mining/sites",
		icon: "mountain",
		group: "Register"
	},
	{
		label: "Licence & Compliance",
		to: "/mining/documents",
		icon: "files",
		group: "Register"
	},
	{
		label: "Inspections",
		to: "/mining/inspections",
		icon: "hardhat",
		group: "Monitoring"
	},
	{
		label: "Environmental Alerts",
		to: "/mining/environmental",
		icon: "leaf",
		group: "Monitoring"
	},
	{
		label: "Non-Conformities",
		to: "/mining/nonconformities",
		icon: "alert",
		group: "Monitoring"
	},
	{
		label: "Risk",
		to: "/mining/risk",
		icon: "shield",
		group: "Monitoring"
	},
	{
		label: "Reports",
		to: "/mining/reports",
		icon: "chart",
		group: "Assurance"
	},
	{
		label: "Audit History",
		to: "/mining/audit",
		icon: "history",
		group: "Assurance"
	},
	{
		label: "Team",
		to: "/mining/team",
		icon: "users",
		group: "Agency"
	},
	{
		label: "Security",
		to: "/mining/security",
		icon: "key",
		group: "Agency"
	}
];
function navForRole(role) {
	if (role === "miner") return minerNav;
	if (role === "regulator") return regulatorNav;
	return partnerNav;
}
var icons = {
	gauge: Gauge,
	inbox: Inbox,
	building: Building2,
	mountain: Mountain,
	clipboard: ClipboardList,
	files: Files,
	hardhat: HardHat,
	flask: FlaskConical,
	leaf: Leaf,
	shield: ShieldCheck,
	alert: TriangleAlert,
	chart: ChartLine,
	history: History,
	boxes: Boxes,
	receipt: Receipt,
	users: Users,
	key: KeyRound
};
var roleLabel = {
	partner: "Mining Compliance Partner",
	miner: "Miner",
	regulator: "Regulatory Oversight"
};
function Shell({ children }) {
	const { role, user: account, logout, notifications, markNotificationsRead } = useStore();
	const navigate = useNavigate();
	const pathname = useRouterState({ select: (s) => s.location.pathname });
	const [mobileOpen, setMobileOpen] = (0, import_react.useState)(false);
	const [collapsed, setCollapsed] = (0, import_react.useState)(() => {
		if (typeof window === "undefined") return false;
		try {
			return window.localStorage.getItem("mining-nav-collapsed") === "1";
		} catch {
			return false;
		}
	});
	(0, import_react.useEffect)(() => {
		try {
			window.localStorage.setItem("mining-nav-collapsed", collapsed ? "1" : "0");
		} catch {}
	}, [collapsed]);
	if (!role) return null;
	const user = account ?? {
		name: "",
		initials: "??",
		title: "",
		isStaff: false
	};
	const items = navForRole(role).filter((item) => !item.staffOnly || user.isStaff);
	const groups = [...new Set(items.map((i) => i.group))];
	const mine = notifications.filter((n) => n.audience.includes(role)).sort((a, b) => (Date.parse(b.at) || 0) - (Date.parse(a.at) || 0));
	const unread = mine.filter((n) => !n.read).length;
	const handleLogout = () => {
		logout();
		navigate({
			to: "/signin",
			replace: true
		});
	};
	const sidebar = (collapsedDesktop) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-full flex-col bg-sidebar text-sidebar-foreground",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: cn("flex items-center gap-2.5 px-5 py-5", collapsedDesktop && "lg:justify-center lg:px-3"),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BeldiumLogo, { className: "size-10 shrink-0 rounded-3xl" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: cn("leading-tight", collapsedDesktop && "lg:hidden"),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-display text-sm font-semibold text-sidebar-accent-foreground",
					children: "Beldium"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "block text-[11px] font-normal tracking-wide text-primary-foreground/60 uppercase",
					children: "Mining Compliance"
				})]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScrollArea, {
			className: "flex-1 px-3",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				className: "space-y-5 pb-6",
				children: groups.map((group) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: cn("px-2 pb-1.5 text-[10px] font-semibold uppercase tracking-wider text-sidebar-foreground/50", collapsedDesktop && "lg:hidden"),
					children: group
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "space-y-0.5",
					children: items.filter((i) => i.group === group).map((item) => {
						const Icon = icons[item.icon] ?? Gauge;
						const active = pathname === item.to || item.to !== "/mining/dashboard" && pathname.startsWith(item.to);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: item.to,
							onClick: () => setMobileOpen(false),
							title: collapsedDesktop ? item.label : void 0,
							className: cn("flex items-center gap-2.5 rounded-3xl px-2.5 py-2 text-[13px] font-medium transition-colors", collapsedDesktop && "lg:justify-center", active ? "bg-sidebar-primary text-sidebar-primary-foreground" : "text-sidebar-foreground/85 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: cn("truncate", collapsedDesktop && "lg:hidden"),
								children: item.label
							})]
						}) }, item.to);
					})
				})] }, group))
			})
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-screen bg-background",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: cn("sticky top-0 hidden h-screen shrink-0 transition-[width] duration-200 lg:block", collapsed ? "lg:w-20" : "w-64"),
				children: [sidebar(collapsed), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: () => setCollapsed((c) => !c),
					"aria-label": collapsed ? "Expand navigation" : "Collapse navigation",
					className: "absolute top-8 -right-3 z-10 hidden size-6 items-center justify-center rounded-full border border-border bg-card text-muted-foreground shadow-sm hover:text-foreground lg:flex",
					children: collapsed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronsRight, { className: "size-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronsLeft, { className: "size-3.5" })
				})]
			}),
			mobileOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "fixed inset-0 z-50 flex lg:hidden",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "w-64 max-w-[85vw] shadow-panel lg:max-w-none",
					children: sidebar(false)
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					"aria-label": "Close navigation",
					className: "flex-1 bg-foreground/40",
					onClick: () => setMobileOpen(false)
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex min-w-0 flex-1 flex-col",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
					className: "sticky top-0 z-40 flex h-16 items-center gap-3 border-b border-border bg-surface px-4 lg:px-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							size: "icon",
							className: "lg:hidden",
							onClick: () => setMobileOpen((v) => !v),
							"aria-label": "Toggle navigation",
							children: mobileOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "size-5" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "min-w-0 flex-1",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
								tone: "info",
								className: "hidden sm:inline-flex",
								children: roleLabel[role]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EvidenceExportLink, {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GetHelpLink, { compact: true }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Popover, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverTrigger, {
							asChild: true,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "ghost",
								size: "icon",
								className: "relative",
								"aria-label": "Notifications",
								onClick: () => markNotificationsRead(),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "size-5" }), unread > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "absolute top-1.5 right-1.5 grid size-4 place-items-center rounded-full bg-danger text-[9px] font-bold text-danger-foreground",
									children: unread
								})]
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PopoverContent, {
							align: "end",
							className: "w-88 p-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "border-b border-border px-4 py-3",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-display text-sm font-semibold",
									children: "Notifications"
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "max-h-96 overflow-y-auto overscroll-contain",
								children: [mine.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "px-4 py-6 text-center text-xs text-muted-foreground",
									children: "You are all caught up."
								}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "divide-y divide-border",
									children: mine.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "px-4 py-3",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-start justify-between gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[13px] font-medium",
													children: n.title
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
													tone: n.tone === "positive" ? "success" : n.tone === "negative" ? "danger" : n.tone === "warning" ? "warning" : "neutral",
													children: n.tone === "positive" ? "Update" : n.tone === "negative" ? "Action" : "Notice"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mt-1 text-xs text-muted-foreground",
												children: n.body
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mt-1 text-[10px] text-muted-foreground/70",
												children: Number.isNaN(Date.parse(n.at)) ? n.at : new Date(n.at).toLocaleString()
											})
										]
									}, n.id))
								})]
							})]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3 border-l border-border pl-3",
							children: [
								user.isStaff ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/staff/compliance-vetting",
									className: "hidden text-xs font-medium text-muted-foreground underline decoration-dotted underline-offset-2 hover:text-foreground sm:block",
									children: "Staff tools"
								}) : null,
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "hidden text-right sm:block",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[13px] leading-tight font-semibold",
										children: user.name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] leading-tight text-muted-foreground",
										children: user.title
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid size-9 place-items-center rounded-full bg-brand-soft font-display text-xs font-bold text-brand",
									children: user.initials
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "outline",
									size: "sm",
									onClick: handleLogout,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "size-4" }),
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "hidden sm:inline",
											children: "Log out"
										})
									]
								})
							]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
					className: "min-w-0 flex-1 px-4 py-6 lg:px-8",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SetupBanner, {}), children]
				})]
			})
		]
	});
}
function MiningLayout() {
	const { session, hydrated } = useSession();
	const signOut = useSignOut();
	const navigate = useNavigate();
	const role = session?.vertical === "mining" ? session.role : null;
	const valid = role !== null && roleIn("mining", role) !== void 0;
	(0, import_react.useEffect)(() => {
		if (hydrated && !valid) navigate({ to: "/signin" });
	}, [
		hydrated,
		valid,
		navigate
	]);
	if (!hydrated || !valid) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid min-h-screen place-items-center bg-background",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted-foreground",
			children: hydrated ? "Redirecting to sign in…" : "Loading workspace…"
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		"data-vertical": "mining",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PrototypeStoreProvider, {
			role,
			onSignOut: signOut,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}) })
		})
	});
}
//#endregion
export { MiningLayout as component };
