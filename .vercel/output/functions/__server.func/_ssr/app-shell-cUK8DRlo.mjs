import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { r as useSession } from "./session-kMVJ3CWi.mjs";
import { S as useNavigate, b as Link, p as useRouterState } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { t as BeldiumLogo } from "./beldium-logo-Ct9i_Opf.mjs";
import { At as FileText, F as Repeat, Pt as FileExclamationPoint, W as PackagePlus, Zt as ClipboardCheck, at as LogOut, b as Siren, dt as LayoutDashboard, k as ScrollText, n as Warehouse, on as ChevronsRight, pt as KeyRound, r as Users, sn as ChevronsLeft, tt as MapPin, u as Truck, vn as Building2, w as ShieldAlert, wn as BadgeCheck, xn as Bell, xt as Gauge, yn as Boxes } from "../_libs/lucide-react.mjs";
import { t as DashboardHeader } from "./dashboard-header-BdpwG8CL.mjs";
import { a as DropdownMenuSeparator, i as DropdownMenuLabel, n as DropdownMenuContent, o as DropdownMenuTrigger, r as DropdownMenuItem, t as DropdownMenu } from "./dropdown-menu-CHGFKbne.mjs";
import { o as useDemo } from "./store-BuE0O-XR.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/app-shell-cUK8DRlo.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var ROLES = [
	{
		id: "partner",
		title: "Warehouse Compliance Partner",
		org: "Beldium Compliance Partners (External Reviewer)",
		blurb: "Review warehouse applications, score risk, order inspections, raise non-conformities and issue decisions.",
		home: "/warehousing/partner"
	},
	{
		id: "operator",
		title: "Warehouse Operator / Manager",
		org: "Registered warehouse operator",
		blurb: "Run daily site operations: capacity, receipts, lots, release authorisation, documents and incidents.",
		home: "/warehousing/operator"
	},
	{
		id: "regulator",
		title: "Regulatory Oversight Officer",
		org: "Solid Minerals Oversight Desk (read-only)",
		blurb: "Read-only visibility of registered facilities, certificates, inspections and incidents.",
		home: "/warehousing/regulator"
	}
];
var roleById = (id) => ROLES.find((r) => r.id === id);
function labelStatus(status) {
	switch (status) {
		case "draft": return "Draft";
		case "submitted": return "Submitted";
		case "under_review": return "Under review";
		case "awaiting_information": return "Awaiting information";
		case "conditionally_approved": return "Conditionally approved";
		case "approved": return "Approved";
		case "rejected": return "Rejected";
		case "not_started": return "Not started";
		default: return status;
	}
}
var ICONS = {
	KeyRound,
	LayoutDashboard,
	FileText,
	ClipboardCheck,
	Warehouse,
	FileWarning: FileExclamationPoint,
	Bell,
	ScrollText,
	Boxes,
	MapPin,
	PackagePlus,
	Truck,
	Siren,
	Building2,
	BadgeCheck,
	ShieldAlert,
	Gauge,
	Users
};
var NAV = {
	partner: [
		{
			to: "/warehousing/partner",
			label: "Reviewer dashboard",
			icon: "LayoutDashboard"
		},
		{
			to: "/warehousing/partner/applications",
			label: "Applications",
			icon: "FileText"
		},
		{
			to: "/warehousing/partner/facilities",
			label: "Warehouse register",
			icon: "Warehouse"
		},
		{
			to: "/warehousing/partner/inspections",
			label: "Inspections",
			icon: "ClipboardCheck"
		},
		{
			to: "/warehousing/partner/non-conformities",
			label: "Non-conformities",
			icon: "FileWarning"
		},
		{
			to: "/warehousing/partner/alerts",
			label: "Monitoring alerts",
			icon: "Bell"
		},
		{
			to: "/warehousing/partner/audit",
			label: "Audit history",
			icon: "ScrollText"
		},
		{
			to: "/warehousing/team",
			label: "Team",
			icon: "Users"
		},
		{
			to: "/warehousing/security",
			label: "Security",
			icon: "KeyRound"
		}
	],
	operator: [
		{
			to: "/warehousing/operator",
			label: "Operations dashboard",
			icon: "LayoutDashboard"
		},
		{
			to: "/warehousing/operator/facility",
			label: "Facility profile",
			icon: "Warehouse"
		},
		{
			to: "/warehousing/operator/locations",
			label: "Storage locations",
			icon: "MapPin"
		},
		{
			to: "/warehousing/operator/inventory",
			label: "Inventory & batches",
			icon: "Boxes"
		},
		{
			to: "/warehousing/operator/receive",
			label: "Receive shipment",
			icon: "PackagePlus"
		},
		{
			to: "/warehousing/operator/releases",
			label: "Release authorisation",
			icon: "Truck"
		},
		{
			to: "/warehousing/operator/documents",
			label: "Documents",
			icon: "FileText"
		},
		{
			to: "/warehousing/operator/incidents",
			label: "Incidents",
			icon: "Siren"
		},
		{
			to: "/warehousing/team",
			label: "Team",
			icon: "Users"
		},
		{
			to: "/warehousing/security",
			label: "Security",
			icon: "KeyRound"
		}
	],
	regulator: [
		{
			to: "/warehousing/regulator",
			label: "Oversight dashboard",
			icon: "LayoutDashboard"
		},
		{
			to: "/warehousing/regulator/facilities",
			label: "Registered facilities",
			icon: "Building2"
		},
		{
			to: "/warehousing/regulator/certificates",
			label: "Certificates",
			icon: "BadgeCheck"
		},
		{
			to: "/warehousing/regulator/conditions",
			label: "Conditions",
			icon: "FileWarning"
		},
		{
			to: "/warehousing/regulator/inspections",
			label: "Inspections",
			icon: "ClipboardCheck"
		},
		{
			to: "/warehousing/regulator/incidents",
			label: "Incidents & alerts",
			icon: "ShieldAlert"
		},
		{
			to: "/warehousing/regulator/reports",
			label: "Reports",
			icon: "Gauge"
		},
		{
			to: "/warehousing/team",
			label: "Team",
			icon: "Users"
		},
		{
			to: "/warehousing/security",
			label: "Security",
			icon: "KeyRound"
		}
	]
};
function AppShell({ role, title, subtitle, actions, children }) {
	const { roleId, signOut, user } = useDemo();
	const { signIn } = useSession();
	const navigate = useNavigate();
	const pathname = useRouterState({ select: (s) => s.location.pathname });
	const profile = roleById(role);
	const switchable = role === "operator" ? [] : ROLES.filter((r) => r.id !== role && r.id !== "operator");
	const [collapsed, setCollapsed] = (0, import_react.useState)(() => {
		if (typeof window === "undefined") return false;
		try {
			return window.localStorage.getItem("warehousing-nav-collapsed") === "1";
		} catch {
			return false;
		}
	});
	(0, import_react.useEffect)(() => {
		if (roleId === null) navigate({
			to: "/signin",
			replace: true
		});
		else if (roleId !== role) navigate({
			to: roleById(roleId).home,
			replace: true
		});
	}, [
		roleId,
		role,
		navigate
	]);
	(0, import_react.useEffect)(() => {
		try {
			window.localStorage.setItem("warehousing-nav-collapsed", collapsed ? "1" : "0");
		} catch {}
	}, [collapsed]);
	if (roleId !== role) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-screen bg-background",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
			className: cn("sticky top-0 relative hidden h-screen shrink-0 flex-col bg-sidebar px-4 py-6 text-sidebar-foreground transition-[width] duration-200 lg:flex", collapsed ? "lg:w-20" : "w-72"),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: cn("flex items-center gap-3 px-2", collapsed && "lg:justify-center"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BeldiumLogo, { className: "size-10" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: cn(collapsed && "lg:hidden"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-heading text-sm font-semibold text-sidebar-accent-foreground",
							children: "Beldium"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-sidebar-foreground/70",
							children: role === "operator" ? "Warehouse Operators" : "Warehousing Compliance"
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					className: "mt-8 flex flex-1 flex-col gap-1",
					children: NAV[role].map((item) => {
						const Icon = ICONS[item.icon];
						const active = item.to === profile.home ? pathname === item.to : pathname.startsWith(item.to);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: item.to,
							title: collapsed ? item.label : void 0,
							className: cn("flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors", collapsed && "lg:justify-center", active ? "bg-sidebar-primary text-sidebar-primary-foreground" : "text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: cn(collapsed && "lg:hidden"),
								children: item.label
							})]
						}, item.to);
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: () => setCollapsed((c) => !c),
					"aria-label": collapsed ? "Expand navigation" : "Collapse navigation",
					className: "absolute top-8 -right-3 z-10 hidden size-6 items-center justify-center rounded-full border border-border bg-card text-muted-foreground shadow-sm hover:text-foreground lg:flex",
					children: collapsed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronsRight, { className: "size-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronsLeft, { className: "size-3.5" })
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex min-w-0 flex-1 flex-col",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DashboardHeader, {
					title,
					subtitle,
					actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [actions, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenu, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuTrigger, {
						asChild: true,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "outline",
							className: "h-11 gap-3 rounded-xl border-border pl-2 pr-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "flex size-8 items-center justify-center rounded-lg bg-secondary font-heading text-xs font-semibold text-secondary-foreground",
								children: user?.initials ?? "??"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "hidden text-left leading-tight sm:block",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-sm font-medium text-foreground",
									children: user?.name ?? profile.title
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-xs text-muted-foreground",
									children: profile.title
								})]
							})]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuContent, {
						align: "end",
						className: "w-72 rounded-2xl",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuLabel, {
								className: "text-xs font-normal text-muted-foreground",
								children: profile.org
							}),
							switchable.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuSeparator, {}),
							switchable.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuLabel, {
								className: "text-xs uppercase tracking-wide text-muted-foreground",
								children: "Switch role"
							}),
							switchable.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuItem, {
								className: "gap-2 rounded-lg",
								onSelect: () => {
									signIn("warehousing", r.id);
									navigate({ to: r.home });
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Repeat, { className: "size-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-sm",
									children: r.title
								})]
							}, r.id)),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuSeparator, {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuItem, {
								className: "gap-2 rounded-lg",
								onSelect: () => {
									signOut();
									navigate({ to: "/signin" });
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "size-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-sm",
									children: "Log out"
								})]
							})
						]
					})] })] })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					className: "flex gap-1 overflow-x-auto border-b border-border bg-card/95 px-4 py-2 backdrop-blur lg:hidden",
					children: NAV[role].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: item.to,
						className: "whitespace-nowrap rounded-lg px-3 py-1.5 text-xs text-muted-foreground data-[status=active]:bg-secondary data-[status=active]:text-secondary-foreground",
						children: item.label
					}, item.to))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
					className: "mx-auto w-full max-w-[1400px] flex-1 px-6 py-8",
					children
				})
			]
		})]
	});
}
//#endregion
export { labelStatus as n, AppShell as t };
