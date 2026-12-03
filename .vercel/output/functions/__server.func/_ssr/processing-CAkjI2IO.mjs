import { i as __toESM } from "../_runtime.mjs";
import { o as roleIn } from "./verticals-qj1aJwpj.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { r as useSession } from "./session-kMVJ3CWi.mjs";
import { t as useSignOut } from "./sign-out-CsvLx1AH.mjs";
import { S as useNavigate, b as Link, g as Outlet, p as useRouterState } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { t as BeldiumLogo } from "./beldium-logo-Ct9i_Opf.mjs";
import { $ as Menu, O as Search, Rt as FileChartColumnIncreasing, Vt as Factory, Zt as ClipboardCheck, _t as History, at as LogOut, b as Siren, d as TriangleAlert, dt as LayoutDashboard, jt as FileStack, k as ScrollText, on as ChevronsRight, pt as KeyRound, r as Users, sn as ChevronsLeft, t as X, ut as Leaf, xn as Bell, xt as Gauge, yn as Boxes } from "../_libs/lucide-react.mjs";
import { t as GetHelpLink } from "./get-help-link-xUKMCp66.mjs";
import { _ as useAppState, n as AppStateProvider, s as Pill } from "./store-CaqYDyqU.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/processing-CAkjI2IO.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function buildOperatorNav(counts) {
	return [{
		group: "Compliance",
		items: [
			{
				to: "/processing/dashboard",
				label: "Dashboard",
				icon: LayoutDashboard
			},
			{
				to: "/processing/applications",
				label: "Applications",
				icon: FileStack,
				badge: counts.pendingApplications ? String(counts.pendingApplications) : void 0
			},
			{
				to: "/processing/nonconformities",
				label: "Non-conformities",
				icon: TriangleAlert,
				badge: counts.openNonConformities ? String(counts.openNonConformities) : void 0
			},
			{
				to: "/processing/inspections",
				label: "Inspections",
				icon: ClipboardCheck
			},
			{
				to: "/processing/onboarding",
				label: "New Application",
				icon: ScrollText
			}
		]
	}, {
		group: "Context",
		items: [
			{
				to: "/processing/traceability",
				label: "Operational Traceability",
				icon: Boxes
			},
			{
				to: "/processing/audit",
				label: "Audit Trail",
				icon: History
			},
			{
				to: "/processing/team",
				label: "Team",
				icon: Users
			},
			{
				to: "/processing/security",
				label: "Security",
				icon: KeyRound
			}
		]
	}];
}
var APPLICANT_NAV = [{
	group: "My application",
	items: [
		{
			to: "/processing/dashboard",
			label: "Dashboard",
			icon: LayoutDashboard
		},
		{
			to: "/processing/application",
			label: "Application",
			icon: ScrollText
		},
		{
			to: "/processing/nonconformities",
			label: "Findings",
			icon: TriangleAlert
		},
		{
			to: "/processing/inspections",
			label: "Inspections",
			icon: ClipboardCheck
		}
	]
}, {
	group: "My operation",
	items: [
		{
			to: "/processing/traceability",
			label: "Operational Traceability",
			icon: Boxes
		},
		{
			to: "/processing/incidents",
			label: "Incidents",
			icon: Siren
		},
		{
			to: "/processing/team",
			label: "Team",
			icon: Users
		},
		{
			to: "/processing/security",
			label: "Security",
			icon: KeyRound
		}
	]
}];
function buildRegulatorNav(counts) {
	return [
		{
			group: "Oversight",
			items: [
				{
					to: "/processing/dashboard",
					label: "Dashboard",
					icon: LayoutDashboard
				},
				{
					to: "/processing/processors",
					label: "Processors & Facilities",
					icon: Factory
				},
				{
					to: "/processing/monitoring",
					label: "Compliance Monitoring",
					icon: Gauge
				},
				{
					to: "/processing/inspections",
					label: "Inspection Queue",
					icon: ClipboardCheck
				}
			]
		},
		{
			group: "Signals",
			items: [
				{
					to: "/processing/environmental",
					label: "Environmental Alerts",
					icon: Leaf,
					badge: counts.openEnvironmentalAlerts ? String(counts.openEnvironmentalAlerts) : void 0
				},
				{
					to: "/processing/incidents",
					label: "Incidents",
					icon: Siren
				},
				{
					to: "/processing/nonconformities",
					label: "Non-conformities",
					icon: TriangleAlert,
					badge: counts.openNonConformities ? String(counts.openNonConformities) : void 0
				}
			]
		},
		{
			group: "Records",
			items: [
				{
					to: "/processing/reports",
					label: "Reports",
					icon: FileChartColumnIncreasing
				},
				{
					to: "/processing/audit",
					label: "Audit History",
					icon: History
				},
				{
					to: "/processing/traceability",
					label: "Operational Traceability",
					icon: Boxes
				},
				{
					to: "/processing/team",
					label: "Team",
					icon: Users
				},
				{
					to: "/processing/security",
					label: "Security",
					icon: KeyRound
				}
			]
		}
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
function useDismissOnOutside(open, close) {
	const ref = import_react.useRef(null);
	import_react.useEffect(() => {
		if (!open) return;
		const onPointerDown = (event) => {
			if (!ref.current?.contains(event.target)) close();
		};
		const onKeyDown = (event) => {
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
function AppShell({ children }) {
	const { user, signOut, notifications, applications, nonConformities, envAlerts } = useAppState();
	const navigate = useNavigate();
	const pathname = useRouterState({ select: (s) => s.location.pathname });
	const [mobileOpen, setMobileOpen] = import_react.useState(false);
	const [notifOpen, setNotifOpen] = import_react.useState(false);
	const [profileOpen, setProfileOpen] = import_react.useState(false);
	const [collapsed, setCollapsed] = import_react.useState(() => {
		if (typeof window === "undefined") return false;
		try {
			return window.localStorage.getItem("processing-nav-collapsed") === "1";
		} catch {
			return false;
		}
	});
	const closeNotif = import_react.useCallback(() => setNotifOpen(false), []);
	const closeProfile = import_react.useCallback(() => setProfileOpen(false), []);
	const notifRef = useDismissOnOutside(notifOpen, closeNotif);
	const profileRef = useDismissOnOutside(profileOpen, closeProfile);
	import_react.useEffect(() => {
		setMobileOpen(false);
		setNotifOpen(false);
		setProfileOpen(false);
	}, [pathname]);
	import_react.useEffect(() => {
		try {
			window.localStorage.setItem("processing-nav-collapsed", collapsed ? "1" : "0");
		} catch {}
	}, [collapsed]);
	const badgeCounts = {
		pendingApplications: applications.filter((a) => a.stage !== "Decided").length,
		openNonConformities: nonConformities.filter((n) => n.status !== "Closed").length,
		openEnvironmentalAlerts: envAlerts.filter((a) => a.status !== "Resolved").length
	};
	if (!user) return null;
	const nav = user.role === "operator" ? buildOperatorNav(badgeCounts) : user.role === "processor" ? APPLICANT_NAV : buildRegulatorNav(badgeCounts);
	const sidebar = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cn("flex h-full w-72 max-w-[85vw] flex-col bg-sidebar text-sidebar-foreground transition-[width] duration-200 lg:max-w-none", collapsed && "lg:w-20"),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: cn("flex items-center gap-3 px-5 py-5", collapsed && "lg:justify-center lg:px-3"),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BeldiumLogo, { className: "size-10 shrink-0" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: cn("leading-tight", collapsed && "lg:hidden"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-semibold",
							children: "Beldium"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "block text-[11px] font-normal tracking-wide text-primary-foreground/60 uppercase",
							children: "Processing Compliance"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: cn("ml-auto rounded-lg p-1.5 text-sidebar-foreground/70 lg:hidden", collapsed && "lg:hidden"),
						onClick: () => setMobileOpen(false),
						"aria-label": "Close navigation",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: cn("mx-4 mb-4 rounded-xl border border-sidebar-border bg-sidebar-accent/60 px-3 py-2.5", collapsed && "lg:hidden"),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[10px] font-semibold tracking-[0.14em] text-sidebar-foreground/60 uppercase",
						children: "Active role"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-xs font-medium",
						children: user.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] text-sidebar-foreground/70",
						children: user.org
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				className: "flex-1 overflow-y-auto px-3 pb-6",
				children: nav.map((group) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: cn("px-3 pb-2 text-[10px] font-semibold tracking-[0.16em] text-sidebar-foreground/50 uppercase", collapsed && "lg:hidden"),
						children: group.group
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-1",
						children: group.items.map((item) => {
							const Icon = item.icon;
							const active = pathname === item.to || item.to !== "/processing/dashboard" && pathname.startsWith(item.to);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: item.to,
								title: collapsed ? item.label : void 0,
								className: cn("relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors", collapsed && "lg:justify-center", active ? "bg-sidebar-primary font-medium text-sidebar-primary-foreground" : "text-sidebar-foreground/80 hover:bg-sidebar-accent"),
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-4 shrink-0" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: cn("truncate", collapsed && "lg:hidden"),
										children: item.label
									}),
									item.badge ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: cn("ml-auto rounded-full px-2 py-0.5 text-[10px] font-semibold", active ? "bg-sidebar text-sidebar-foreground" : "bg-sidebar-accent text-sidebar-foreground", collapsed && "lg:absolute lg:top-1 lg:right-1 lg:ml-0"),
										children: item.badge
									}) : null
								]
							}, item.to);
						})
					})]
				}, group.group))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: cn("border-t border-sidebar-border px-4 py-4 text-[11px] text-sidebar-foreground/60", collapsed && "lg:hidden"),
				children: "Live register · Beldium Processing Compliance API"
			})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-screen bg-background",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "sticky top-0 hidden h-screen shrink-0 lg:relative lg:block",
				children: [sidebar, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: () => setCollapsed((c) => !c),
					"aria-label": collapsed ? "Expand navigation" : "Collapse navigation",
					className: "absolute top-8 -right-3 z-10 hidden size-6 items-center justify-center rounded-full border border-border bg-card text-muted-foreground shadow-sm hover:text-foreground lg:flex",
					children: collapsed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronsRight, { className: "size-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronsLeft, { className: "size-3.5" })
				})]
			}),
			mobileOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "fixed inset-0 z-50 lg:hidden",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute inset-0 bg-primary/40",
					onClick: () => setMobileOpen(false)
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute inset-y-0 left-0 shadow-xl",
					children: sidebar
				})]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex min-w-0 flex-1 flex-col",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
					className: "sticky top-0 z-30 flex items-center gap-3 border-b border-border bg-card/90 px-4 py-3 backdrop-blur lg:px-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "rounded-lg border border-border p-2 lg:hidden",
							onClick: () => setMobileOpen(true),
							"aria-label": "Open navigation",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "size-4" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative hidden min-w-0 flex-1 md:block",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: "w-full max-w-md rounded-xl border border-border bg-muted/60 py-2 pr-3 pl-9 text-sm outline-none placeholder:text-muted-foreground focus:border-ring",
								placeholder: "Search applications, processors, Beldium Batch IDs…"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "ml-auto flex items-center gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GetHelpLink, { compact: true }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
									tone: user.role === "operator" ? "primary" : user.role === "processor" ? "warning" : "info",
									children: user.role === "operator" ? "Compliance Operator" : user.role === "processor" ? "Applicant" : "Oversight · read-only"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative",
									ref: notifRef,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										onClick: () => {
											setNotifOpen((v) => !v);
											setProfileOpen(false);
										},
										className: "relative rounded-xl border border-border p-2 hover:bg-accent",
										"aria-label": "Notifications",
										"aria-expanded": notifOpen,
										"aria-haspopup": "menu",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "size-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute top-1.5 right-1.5 size-2 rounded-full bg-destructive" })]
									}), notifOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "absolute right-0 z-40 mt-2 w-80 rounded-2xl border border-border bg-popover p-2 shadow-[0_18px_50px_-20px_rgba(16,30,61,0.5)]",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "px-3 py-2 text-xs font-semibold text-muted-foreground uppercase",
												children: "Notifications"
											}),
											notifications.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "px-3 py-6 text-center text-[11px] text-muted-foreground",
												children: "Nothing needs your attention."
											}) : null,
											notifications.map((n) => {
												const body = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-start gap-2",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: cn("mt-1 size-2 shrink-0 rounded-full", n.kind === "error" ? "bg-destructive" : n.kind === "warn" ? "bg-warning" : "bg-primary") }),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																className: "text-xs font-medium",
																children: n.title
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "ml-auto shrink-0 text-[10px] text-muted-foreground",
																children: n.at
															})
														]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "mt-1 pl-4 text-[11px] text-muted-foreground",
														children: n.body
													}),
													n.target ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "mt-1 pl-4 text-[11px] font-medium text-primary",
														children: "View record →"
													}) : null
												] });
												return n.target ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
													to: n.target.to,
													search: n.target.search ?? {},
													onClick: () => setNotifOpen(false),
													className: "block rounded-xl px-3 py-2 text-left hover:bg-accent",
													children: body
												}, n.id) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "rounded-xl px-3 py-2",
													children: body
												}, n.id);
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "mt-1 flex gap-1 border-t border-border pt-1",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
														to: "/processing/nonconformities",
														onClick: () => setNotifOpen(false),
														className: "flex-1 rounded-lg px-3 py-2 text-center text-[11px] font-medium hover:bg-accent",
														children: "All findings"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
														to: "/processing/environmental",
														onClick: () => setNotifOpen(false),
														className: "flex-1 rounded-lg px-3 py-2 text-center text-[11px] font-medium hover:bg-accent",
														children: "All alerts"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
														to: "/processing/inspections",
														onClick: () => setNotifOpen(false),
														className: "flex-1 rounded-lg px-3 py-2 text-center text-[11px] font-medium hover:bg-accent",
														children: "Inspections"
													})
												]
											})
										]
									}) : null]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative",
									ref: profileRef,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										onClick: () => {
											setProfileOpen((v) => !v);
											setNotifOpen(false);
										},
										className: "flex items-center gap-2 rounded-xl border border-border py-1.5 pr-3 pl-1.5 hover:bg-accent",
										"aria-expanded": profileOpen,
										"aria-haspopup": "menu",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "flex size-7 items-center justify-center rounded-lg bg-primary text-[11px] font-semibold text-primary-foreground",
											children: user.initials
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "hidden text-left sm:block",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "block text-xs font-medium",
												children: user.name
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "block text-[10px] text-muted-foreground",
												children: user.title
											})]
										})]
									}), profileOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "absolute right-0 z-40 mt-2 w-64 rounded-2xl border border-border bg-popover p-2 shadow-[0_18px_50px_-20px_rgba(16,30,61,0.5)]",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "px-3 py-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-sm font-medium",
													children: user.name
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[11px] text-muted-foreground",
													children: user.org
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "my-1 h-px bg-border" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												onClick: () => {
													signOut();
													navigate({ to: "/signin" });
												},
												className: "flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm text-destructive-foreground hover:bg-destructive/15",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "size-4" }), " Sign out"]
											})
										]
									}) : null]
								})
							]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
					className: "min-w-0 flex-1 px-4 py-6 lg:px-8 lg:py-8",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mx-auto max-w-7xl space-y-6",
						children
					})
				})]
			})
		]
	});
}
function ProcessingLayout() {
	const { session, hydrated } = useSession();
	const signOut = useSignOut();
	const navigate = useNavigate();
	const role = session?.vertical === "processing" ? session.role : null;
	const valid = role !== null && roleIn("processing", role) !== void 0;
	(0, import_react.useEffect)(() => {
		if (hydrated && !valid) navigate({ to: "/signin" });
	}, [
		hydrated,
		valid,
		navigate
	]);
	if (!hydrated || !valid) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted-foreground",
			children: hydrated ? "Redirecting to sign in…" : "Loading workspace…"
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		"data-vertical": "processing",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppStateProvider, {
			role,
			onSignOut: signOut,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}) })
		})
	});
}
//#endregion
export { ProcessingLayout as component };
