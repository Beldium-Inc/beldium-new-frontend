import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { S as useNavigate, b as Link, p as useRouterState } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { t as BeldiumLogo } from "./beldium-logo-Ct9i_Opf.mjs";
import { Zt as ClipboardCheck, at as LogOut, k as ScrollText, kn as Archive, on as ChevronsRight, pt as KeyRound, r as Users, s as UserCog, sn as ChevronsLeft, w as ShieldAlert, xn as Bell, xt as Gauge, y as SlidersHorizontal, yn as Boxes, zt as FileBadge } from "../_libs/lucide-react.mjs";
import { t as DashboardHeader } from "./dashboard-header-BdpwG8CL.mjs";
import { n as PopoverContent, r as PopoverTrigger, t as Popover } from "./popover-Cmlz_mk1.mjs";
import { n as roleMeta, o as useMarkQualityNotificationRead, r as useBeldium, s as useQualityNotifications } from "./store-CTEtNGpf.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/shell-DFL8kWJu.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function timeAgo(iso) {
	const minutes = Math.max(0, Math.round((Date.now() - new Date(iso).getTime()) / 6e4));
	if (minutes < 1) return "just now";
	if (minutes < 60) return `${minutes}m ago`;
	const hours = Math.round(minutes / 60);
	if (hours < 24) return `${hours}h ago`;
	return `${Math.round(hours / 24)}d ago`;
}
/** The bell reads the Quality API's own notifications; the backend decides who gets which. */
function QualityNotificationBell() {
	const navigate = useNavigate();
	const [open, setOpen] = import_react.useState(false);
	const query = useQualityNotifications();
	const markRead = useMarkQualityNotificationRead();
	const items = query.data?.results ?? [];
	const unread = items.filter((n) => !n.read_at).length;
	const openItem = (n) => {
		if (!n.read_at) markRead.mutate(n.id);
		setOpen(false);
		if (n.sample) navigate({
			to: "/quality/samples/$id",
			params: { id: n.sample }
		});
		else if (n.application) navigate({
			to: "/quality/applications/$id",
			params: { id: n.application }
		});
		else if (n.certificate) navigate({
			to: "/quality/certificates/$id",
			params: { id: n.certificate }
		});
		else if (n.non_conformity) navigate({ to: "/quality/nonconformities" });
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Popover, {
		open,
		onOpenChange: setOpen,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverTrigger, {
			asChild: true,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				"aria-label": unread > 0 ? `Notifications, ${unread} unread` : "Notifications",
				className: "relative grid size-9 place-items-center rounded-full border border-border text-navy hover:border-link",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "size-4" }), unread > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "absolute -top-1 -right-1 grid min-w-4 place-items-center rounded-full bg-danger px-1 text-[10px] font-semibold text-white",
					children: unread > 9 ? "9+" : unread
				}) : null]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PopoverContent, {
			align: "end",
			className: "w-80 p-0",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "border-b border-border px-4 py-3 text-sm font-semibold text-navy",
				children: "Notifications"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "max-h-96 overflow-y-auto",
				children: items.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "px-4 py-6 text-center text-sm text-muted-foreground",
					children: "Nothing new yet."
				}) : items.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => openItem(n),
					className: cn("block w-full border-b border-border px-4 py-3 text-left last:border-b-0 hover:bg-pale/50", !n.read_at && "bg-pale/30"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "flex items-start justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-sm font-medium text-navy",
							children: n.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "shrink-0 text-[11px] text-muted-foreground",
							children: timeAgo(n.created_at)
						})]
					}), n.body ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mt-0.5 block text-xs text-muted-foreground",
						children: n.body
					}) : null]
				}, n.id))
			})]
		})]
	});
}
var allNav = {
	dashboard: {
		to: "/quality/dashboard",
		label: "Dashboard",
		icon: Gauge
	},
	applications: {
		to: "/quality/applications",
		label: "Partner applications",
		icon: ClipboardCheck
	},
	samples: {
		to: "/quality/samples",
		label: "Samples & chain",
		icon: Boxes
	},
	certificates: {
		to: "/quality/certificates",
		label: "Certificates",
		icon: FileBadge
	},
	ncr: {
		to: "/quality/nonconformities",
		label: "Non-conformities",
		icon: ShieldAlert
	},
	audit: {
		to: "/quality/audit",
		label: "Audit trail",
		icon: ScrollText
	},
	vault: {
		to: "/quality/vault",
		label: "Document vault",
		icon: Archive
	},
	team: {
		to: "/quality/team",
		label: "Team",
		icon: Users
	},
	users: {
		to: "/quality/users",
		label: "Users and roles",
		icon: UserCog
	},
	settings: {
		to: "/quality/settings",
		label: "Rule settings",
		icon: SlidersHorizontal
	},
	security: {
		to: "/quality/security",
		label: "Security",
		icon: KeyRound
	}
};
/**
* The menu for this person. The base list follows the server role; the
* audit log, users and settings entries follow the access grid from
* /quality/me/ (task E9), so the menu never offers what the server refuses.
*/
function navFor(role, canDo, roleCodes) {
	const items = navByRole[role].filter((item) => item.to !== "/quality/audit");
	const extra = [];
	if (canDo("audit_log", "read")) extra.push(allNav.audit);
	if (canDo("users_and_roles", "read")) extra.push(allNav.users);
	if (roleCodes.some((code) => [
		"QC",
		"CEO",
		"TL"
	].includes(code))) extra.push(allNav.settings);
	const teamIndex = items.findIndex((item) => item.to === "/quality/team");
	return teamIndex === -1 ? [...items, ...extra] : [
		...items.slice(0, teamIndex),
		...extra,
		...items.slice(teamIndex)
	];
}
var navByRole = {
	operator: [
		allNav.dashboard,
		allNav.applications,
		allNav.samples,
		allNav.certificates,
		allNav.ncr,
		allNav.vault,
		allNav.audit,
		allNav.team,
		allNav.security
	],
	partner: [
		allNav.dashboard,
		allNav.samples,
		allNav.certificates,
		allNav.ncr,
		allNav.vault,
		allNav.team,
		allNav.security
	],
	miner: [
		allNav.dashboard,
		allNav.samples,
		allNav.certificates,
		allNav.team,
		allNav.security
	],
	buyer: [
		allNav.dashboard,
		allNav.samples,
		allNav.certificates,
		allNav.ncr,
		allNav.team,
		allNav.security
	],
	regulator: [
		allNav.dashboard,
		allNav.applications,
		allNav.samples,
		allNav.certificates,
		allNav.ncr,
		allNav.audit,
		allNav.team,
		allNav.security
	]
};
function AppShell({ children }) {
	const { user, ready, logout, error, retry, canDo, roleCodes, secondStepOutstanding } = useBeldium();
	const navigate = useNavigate();
	const pathname = useRouterState({ select: (s) => s.location.pathname });
	const [open, setOpen] = import_react.useState(false);
	const [collapsed, setCollapsed] = import_react.useState(() => {
		if (typeof window === "undefined") return false;
		try {
			return window.localStorage.getItem("quality-nav-collapsed") === "1";
		} catch {
			return false;
		}
	});
	import_react.useEffect(() => {
		if (ready && !user) navigate({
			to: "/signin",
			replace: true
		});
	}, [
		ready,
		user,
		navigate
	]);
	import_react.useEffect(() => {
		setOpen(false);
	}, [pathname]);
	import_react.useEffect(() => {
		try {
			window.localStorage.setItem("quality-nav-collapsed", collapsed ? "1" : "0");
		} catch {}
	}, [collapsed]);
	const blocked = secondStepOutstanding && pathname !== "/quality/security";
	if (error && !user) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-screen flex-col items-center justify-center gap-3 bg-background px-6 text-center",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted-foreground",
			children: error.message
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			onClick: retry,
			className: "rounded-xl border border-border px-4 py-2 text-sm font-medium",
			children: "Try again"
		})]
	});
	if (!ready || !user) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted-foreground",
			children: "Loading workspace…"
		})
	});
	const items = navFor(user.role, canDo, roleCodes);
	const sidebar = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cn("relative flex h-full max-w-[85vw] flex-col bg-navy text-navy-foreground transition-[width] duration-200 lg:max-w-none", collapsed ? "w-72 lg:w-20" : "w-72"),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: cn("flex items-center py-6", collapsed ? "justify-center px-3 lg:px-3" : "px-6"),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/quality/dashboard",
					className: cn("flex items-center gap-3", collapsed && "lg:justify-center"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BeldiumLogo, { className: "size-9 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: cn(collapsed && "lg:hidden"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block font-display text-base font-semibold",
							children: "Beldium"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block text-[11px] tracking-wide text-pale/80 uppercase",
							children: "Quality & Control"
						})]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				className: "flex-1 space-y-1 px-4",
				children: items.map((item) => {
					const active = pathname === item.to || pathname.startsWith(item.to + "/");
					const Icon = item.icon;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: item.to,
						title: collapsed ? item.label : void 0,
						className: cn("relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors", collapsed && "lg:justify-center", active ? "bg-pale text-navy" : "text-pale/80 hover:bg-white/10 hover:text-navy-foreground"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: cn(collapsed && "lg:hidden"),
							children: item.label
						})]
					}, item.to);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: cn("m-4 rounded-2xl bg-white/8 p-4", collapsed && "lg:flex lg:flex-col lg:items-center"),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: cn(collapsed && "lg:hidden"),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] tracking-wide text-pale/70 uppercase",
							children: roleMeta[user.role].label
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm font-semibold",
							children: user.name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-pale/70",
							children: user.org
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => {
						logout();
						navigate({ to: "/signin" });
					},
					title: collapsed ? "Log out" : void 0,
					className: cn("mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-pale px-3 py-2 text-xs font-semibold text-navy transition hover:bg-white", collapsed && "lg:mt-0 lg:w-auto lg:px-2.5"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "size-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: cn(collapsed && "lg:hidden"),
						children: "Log out & switch role"
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => setCollapsed((c) => !c),
				"aria-label": collapsed ? "Expand navigation" : "Collapse navigation",
				className: "absolute top-8 -right-3 z-10 hidden size-6 items-center justify-center rounded-full border border-border bg-card text-muted-foreground shadow-sm hover:text-foreground lg:flex",
				children: collapsed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronsRight, { className: "size-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronsLeft, { className: "size-3.5" })
			})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-background",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "hidden lg:fixed lg:inset-y-0 lg:left-0 lg:block",
				children: sidebar
			}),
			open ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "fixed inset-0 z-50 lg:hidden",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					"aria-label": "Close navigation",
					className: "absolute inset-0 bg-navy/50",
					onClick: () => setOpen(false)
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute inset-y-0 left-0",
					children: sidebar
				})]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: cn("transition-[padding] duration-200", collapsed ? "lg:pl-20" : "lg:pl-72"),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DashboardHeader, {
					title: "Traceable material trust",
					subtitle: user.title,
					onOpenNav: () => setOpen(true),
					actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QualityNotificationBell, {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "hidden text-right sm:block",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-sm font-semibold text-navy",
									children: user.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-xs text-muted-foreground",
									children: user.title
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "grid size-9 place-items-center rounded-full bg-pale font-display text-sm font-semibold text-navy",
								children: user.initials
							})
						]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
					className: "px-4 py-6 sm:px-8 sm:py-8",
					children: blocked ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mx-auto max-w-xl rounded-[24px] border border-border bg-card p-8 text-center shadow-[var(--shadow-card)]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "font-display text-xl font-semibold text-navy",
								children: "Set up two-step sign-in first"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm text-muted-foreground",
								children: "Your role needs an authenticator app at sign in. Set it up on the Security page, then come back here."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-5 flex flex-wrap justify-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/quality/security",
									className: "rounded-xl bg-navy px-4 py-2 text-sm font-semibold text-navy-foreground",
									children: "Open Security"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: retry,
									className: "rounded-xl border border-border px-4 py-2 text-sm font-medium",
									children: "I have set it up"
								})]
							})
						]
					}) : children
				})]
			})
		]
	});
}
//#endregion
export { AppShell as t };
