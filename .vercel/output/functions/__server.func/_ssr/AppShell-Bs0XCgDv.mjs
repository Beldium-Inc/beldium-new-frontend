import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as ApiError } from "./client-CU6z9Orn.mjs";
import { S as useNavigate, b as Link, p as useRouterState } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { t as BeldiumLogo } from "./beldium-logo-Ct9i_Opf.mjs";
import { At as FileText, C as ShieldCheck, En as ArrowRight, It as FileClock, N as Route, O as Search, T as Settings, X as MessageSquareWarning, Xt as ClipboardList, Zt as ClipboardCheck, _t as History, at as LogOut, d as TriangleAlert, dt as LayoutDashboard, en as CircleUser, l as Upload, mn as ChartPie, on as ChevronsRight, pt as KeyRound, r as Users, sn as ChevronsLeft, st as LoaderCircle, t as X, u as Truck, vn as Building2, w as ShieldAlert, xn as Bell, xt as Gauge } from "../_libs/lucide-react.mjs";
import { t as DashboardHeader } from "./dashboard-header-BdpwG8CL.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { a as useCreateApplication, g as useLogisticsCompanies, m as useLogisticsApplications, v as useLogisticsDocuments, z as useUploadLogisticsApplicationDocument } from "./logistics-queries-B4RY_B5Z.mjs";
import { r as useApp } from "./store-CYv43-VL.mjs";
import { n as SetupBanner, t as ContinueApplicationBanner } from "./setup-banner-CdP3emiM.mjs";
import { t as logisticsDocumentCatalogue } from "./logistics-Cwdegqg-.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/AppShell-Bs0XCgDv.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function BeldiumMark({ className, dark = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: cn("inline-flex items-center gap-2.5", className),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BeldiumLogo, { className: "size-10 rounded-3xl" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "leading-tight",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: cn("block font-display text-[14px] font-semibold tracking-tight", dark ? "text-white" : "text-[var(--brand)]"),
				children: "Beldium"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: cn("block text-[11px] font-normal tracking-wide text-primary-foreground/60 uppercase", dark ? "text-white/60" : "text-muted-foreground"),
				children: "Logistics Compliance"
			})]
		})]
	});
}
var toneMap = {
	success: "bg-[var(--success)]/60 text-[var(--success-foreground)] border-[var(--success)]",
	warning: "bg-[var(--warning)]/25 text-[var(--warning-foreground)] border-[var(--warning)]/60",
	danger: "bg-[var(--danger)]/20 text-[var(--danger-foreground)] border-[var(--danger)]/50",
	info: "bg-[var(--brand-soft)] text-[var(--brand)] border-[var(--brand)]/30",
	neutral: "bg-muted text-muted-foreground border-border"
};
function Pill({ tone = "neutral", children, className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium whitespace-nowrap", toneMap[tone] ?? toneMap["neutral"], className),
		children
	});
}
function StatusBadge({ status }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
		tone: status === "Approved" ? "success" : status === "Rejected" ? "danger" : status === "Conditionally Approved" ? "info" : status === "Awaiting Information" || status === "Expiring Documents" ? "warning" : "neutral",
		children: status
	});
}
function RiskBadge({ risk, score }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Pill, {
		tone: risk === "Low" ? "success" : risk === "Medium" ? "warning" : "danger",
		children: [risk, score !== void 0 ? ` · ${score}` : ""]
	});
}
function DocStatusBadge({ status }) {
	const [tone, label] = {
		verified: ["success", "Verified"],
		rejected: ["danger", "Rejected"],
		replacement: ["warning", "Replacement requested"],
		pending: ["neutral", "Pending review"]
	}[status];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
		tone,
		children: label
	});
}
function CheckStatusBadge({ status }) {
	const [tone, label] = {
		passed: ["success", "Passed"],
		attention: ["warning", "Needs attention"],
		pending: ["info", "Pending"],
		failed: ["danger", "Failed"]
	}[status];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
		tone,
		children: label
	});
}
function StatCard({ label, value, hint, icon: Icon, tone = "neutral", onClick, active }) {
	const accent = {
		neutral: "bg-muted text-[var(--brand)]",
		info: "bg-[var(--brand-soft)] text-[var(--brand)]",
		success: "bg-[var(--success)]/60 text-[var(--success-foreground)]",
		warning: "bg-[var(--warning)]/25 text-[var(--warning-foreground)]",
		danger: "bg-[var(--danger)]/20 text-[var(--danger-foreground)]"
	}[tone];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick,
		className: cn("flex w-full items-start gap-3 rounded-xl border bg-card p-4 text-left shadow-[0_1px_2px_rgba(16,30,61,0.04)] transition", onClick && "hover:border-[var(--link)]/40 hover:shadow-[0_6px_18px_rgba(16,30,61,0.08)]", active ? "border-[var(--link)] ring-1 ring-[var(--link)]/30" : "border-border"),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: cn("grid h-9 w-9 shrink-0 place-items-center rounded-lg", accent),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-4.5 w-4.5" })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "min-w-0",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "block text-xs font-medium text-muted-foreground",
					children: label
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mt-0.5 block font-display text-2xl leading-none font-semibold text-[var(--brand)]",
					children: value
				}),
				hint ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mt-1 block text-[11px] text-muted-foreground",
					children: hint
				}) : null
			]
		})]
	});
}
function ScoreBar({ label, value, suffix = "%" }) {
	const color = value >= 90 ? "var(--success-foreground)" : value >= 75 ? "var(--link)" : value >= 50 ? "var(--warning)" : "var(--danger)";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mb-1.5 flex items-center justify-between text-xs",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "font-medium text-[var(--brand)]",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "text-muted-foreground",
			children: [value, suffix]
		})]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "h-2 w-full overflow-hidden rounded-full bg-muted",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "h-full rounded-full transition-all",
			style: {
				width: `${value}%`,
				backgroundColor: color
			}
		})
	})] });
}
function PageHeader({ title, description, actions }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mb-6 flex flex-wrap items-end justify-between gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "font-display text-2xl font-semibold tracking-tight text-[var(--brand)]",
			children: title
		}), description ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 max-w-2xl text-sm text-muted-foreground",
			children: description
		}) : null] }), actions ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex flex-wrap items-center gap-2",
			children: actions
		}) : null]
	});
}
function Panel({ title, description, actions, children, className, bodyClassName }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: cn("rounded-xl border border-border bg-card shadow-[0_1px_2px_rgba(16,30,61,0.04)]", className),
		children: [title ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "flex flex-wrap items-center justify-between gap-2 border-b border-border px-5 py-3.5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-sm font-semibold text-[var(--brand)]",
				children: title
			}), description ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-muted-foreground",
				children: description
			}) : null] }), actions ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex items-center gap-2",
				children: actions
			}) : null]
		}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: cn("p-5", bodyClassName),
			children
		})]
	});
}
function KeyValue({ items }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
		className: "grid gap-x-6 gap-y-3.5 sm:grid-cols-2 lg:grid-cols-3",
		children: items.map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
			className: "text-[11px] tracking-wide text-muted-foreground uppercase",
			children: i.label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
			className: "mt-0.5 text-sm font-medium text-[var(--brand)]",
			children: i.value
		})] }, i.label))
	});
}
function ReadOnlyNotice({ text }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mb-5 flex items-start gap-2.5 rounded-xl border border-[var(--brand)]/30 bg-[var(--brand-soft)]/60 px-4 py-3 text-sm text-[var(--brand)]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "mt-0.5 h-4 w-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: text })]
	});
}
var STATUS_LABEL = {
	pending: "Under review",
	verified: "Verified",
	rejected: "Rejected"
};
var STATUS_TONE = {
	pending: "info",
	verified: "success",
	rejected: "danger"
};
/** The signed-in company's application and where each checklist document stands. */
function usePartnerChecklist() {
	const { myCompany } = useApp();
	const companies = useLogisticsCompanies();
	const applications = useLogisticsApplications();
	const documents = useLogisticsDocuments();
	const companyId = companies.data?.results.find((c) => c.reference === myCompany?.id)?.id ?? null;
	const application = applications.data?.results.find((a) => a.company === companyId) ?? null;
	const current = (documents.data?.results ?? []).filter((d) => d.application === application?.id && d.is_current);
	const rows = logisticsDocumentCatalogue.map((item) => ({
		...item,
		document: current.find((d) => d.document_type === item.type) ?? null
	}));
	return {
		companyId,
		application,
		rows,
		missing: rows.filter((r) => r.required && (!r.document || r.document.status === "rejected")),
		loading: companies.isLoading || applications.isLoading || documents.isLoading
	};
}
/** Top of the partner workspace while a required document is still missing. */
function PartnerApplicationBanner() {
	const { missing, loading, companyId, application } = usePartnerChecklist();
	const onDocuments = useRouterState({ select: (state) => state.location.pathname === "/logistics/partner/documents" });
	if (loading || !companyId) return null;
	if (!application || application.status === "draft") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContinueApplicationBanner, {
		title: "Your logistics application has not been submitted",
		body: "Finish your organisation, fleet, driver and evidence details to send it for review.",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/onboarding/application",
			search: { flow: "logistics-company" },
			children: ["Continue application ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "size-4" })]
		})
	});
	if (onDocuments || missing.length === 0) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContinueApplicationBanner, {
		title: `${missing.length} required ${missing.length === 1 ? "document is" : "documents are"} still needed`,
		body: "The Logistics document requirements have changed. Upload what's missing to complete your application.",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/logistics/partner/documents",
			children: ["Continue application ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "size-4" })]
		})
	});
}
function RequiredDocumentsPanel() {
	const { companyId, application, rows, missing } = usePartnerChecklist();
	const createApplication = useCreateApplication();
	const upload = useUploadLogisticsApplicationDocument();
	const [uploading, setUploading] = import_react.useState(null);
	const onFile = async (row, file) => {
		if (!companyId) return;
		setUploading(row.type);
		try {
			const id = application?.id ?? (await createApplication.mutateAsync({ company: companyId })).id;
			await upload.mutateAsync({
				id,
				domain: row.domain,
				document_type: row.type,
				title: row.title,
				file
			});
			toast.success(`${row.title} uploaded.`);
		} catch (error) {
			toast.error(error instanceof ApiError ? error.message : "That file could not be uploaded.");
		} finally {
			setUploading(null);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
		className: "mb-4",
		title: "Required documents",
		description: missing.length ? `${missing.length} required still needed. Upload the optional ones if they apply to you.` : "All required documents supplied. Upload the optional ones if they apply to you.",
		bodyClassName: "p-0",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "divide-y divide-border",
			children: rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "flex flex-wrap items-center justify-between gap-3 px-5 py-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-medium text-[var(--brand)]",
						children: row.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-[11px] text-muted-foreground",
						children: [
							row.required ? "Required" : "Optional",
							row.appliesWhen ? ` · ${row.appliesWhen}` : "",
							row.document ? ` · ${row.document.original_name}` : ""
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [row.document ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
						tone: STATUS_TONE[row.document.status],
						children: STATUS_LABEL[row.document.status]
					}) : null, row.document?.status === "verified" ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "inline-flex cursor-pointer items-center gap-1 rounded-md border border-border px-2 py-1 text-[11px] font-medium text-[var(--brand)] hover:border-[var(--link)]/60",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "file",
								className: "hidden",
								accept: ".pdf,.doc,.docx,.jpg,.jpeg,.png",
								disabled: uploading !== null,
								onChange: (event) => {
									const file = event.target.files?.[0];
									event.target.value = "";
									if (file) onFile(row, file);
								}
							}),
							uploading === row.type ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-3 w-3 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "h-3 w-3" }),
							row.document ? "Replace" : "Upload"
						]
					})]
				})]
			}, row.type))
		})
	});
}
var NAV = {
	operator: [
		{
			group: "Workspace",
			items: [
				{
					to: "/logistics/operator",
					label: "Dashboard",
					icon: LayoutDashboard,
					exact: true
				},
				{
					to: "/logistics/operator/applications",
					label: "Applications",
					icon: ClipboardList
				},
				{
					to: "/logistics/operator/risk",
					label: "Risk assessment",
					icon: Gauge
				},
				{
					to: "/logistics/operator/documents",
					label: "Expiring documents",
					icon: FileClock
				},
				{
					to: "/logistics/operator/requests",
					label: "Information requests",
					icon: MessageSquareWarning
				}
			]
		},
		{
			group: "Operations",
			items: [{
				to: "/logistics/operator/readiness",
				label: "Fleet & drivers",
				icon: Truck
			}, {
				to: "/logistics/operator/transport",
				label: "Transport",
				icon: Route
			}]
		},
		{
			group: "Governance",
			items: [
				{
					to: "/logistics/operator/audit",
					label: "Audit history",
					icon: History
				},
				{
					to: "/logistics/operator/reports",
					label: "Reports",
					icon: ChartPie
				},
				{
					to: "/logistics/operator/notifications",
					label: "Notifications",
					icon: Bell
				},
				{
					to: "/logistics/operator/profile",
					label: "My profile",
					icon: CircleUser
				},
				{
					to: "/logistics/team",
					label: "Team",
					icon: Users
				},
				{
					to: "/logistics/security",
					label: "Security",
					icon: KeyRound
				}
			]
		}
	],
	partner: [{
		group: "Company",
		items: [
			{
				to: "/logistics/partner",
				label: "Dashboard",
				icon: LayoutDashboard,
				exact: true
			},
			{
				to: "/logistics/partner/application",
				label: "Application progress",
				icon: ClipboardList
			},
			{
				to: "/logistics/partner/requests",
				label: "Information requests",
				icon: MessageSquareWarning
			},
			{
				to: "/logistics/partner/company",
				label: "Company information",
				icon: Building2
			}
		]
	}, {
		group: "Operations",
		items: [
			{
				to: "/logistics/partner/fleet",
				label: "Fleet",
				icon: Truck
			},
			{
				to: "/logistics/partner/drivers",
				label: "Drivers",
				icon: Users
			},
			{
				to: "/logistics/partner/documents",
				label: "Documents",
				icon: FileText
			},
			{
				to: "/logistics/partner/activity",
				label: "Notifications",
				icon: Bell
			},
			{
				to: "/logistics/team",
				label: "Team",
				icon: Users
			},
			{
				to: "/logistics/security",
				label: "Security",
				icon: KeyRound
			}
		]
	}],
	regulator: [{
		group: "Oversight",
		items: [
			{
				to: "/logistics/regulator",
				label: "Overview",
				icon: LayoutDashboard,
				exact: true
			},
			{
				to: "/logistics/regulator/operators",
				label: "Registered operators",
				icon: Building2
			},
			{
				to: "/logistics/regulator/compliance",
				label: "Compliance status",
				icon: Gauge
			},
			{
				to: "/logistics/regulator/expiring",
				label: "Expiring credentials",
				icon: FileClock
			},
			{
				to: "/logistics/regulator/verifications",
				label: "Verification records",
				icon: ClipboardCheck
			},
			{
				to: "/logistics/regulator/transport",
				label: "Transport",
				icon: Route
			}
		]
	}, {
		group: "Intelligence",
		items: [
			{
				to: "/logistics/regulator/alerts",
				label: "Regulatory alerts",
				icon: ShieldAlert
			},
			{
				to: "/logistics/regulator/reports",
				label: "Reports",
				icon: ChartPie
			},
			{
				to: "/logistics/regulator/notifications",
				label: "Notifications",
				icon: Bell
			},
			{
				to: "/logistics/team",
				label: "Team",
				icon: Users
			},
			{
				to: "/logistics/security",
				label: "Security",
				icon: KeyRound
			}
		]
	}],
	admin: [{
		group: "Platform",
		items: [{
			to: "/logistics/admin",
			label: "Admin overview",
			icon: Settings,
			exact: true
		}]
	}]
};
var ROLE_LABEL = {
	operator: "Compliance Operations",
	partner: "Logistics Partner Portal",
	regulator: "Regulatory Oversight",
	admin: "Beldium Admin"
};
function AppShell({ role, children, breadcrumbs, search }) {
	const { session, signOut, notifications, hydrated } = useApp();
	const navigate = useNavigate();
	const pathname = useRouterState({ select: (s) => s.location.pathname });
	const [open, setOpen] = import_react.useState(false);
	const [collapsed, setCollapsed] = import_react.useState(() => {
		if (typeof window === "undefined") return false;
		try {
			return window.localStorage.getItem("logistics-nav-collapsed") === "1";
		} catch {
			return false;
		}
	});
	import_react.useEffect(() => {
		if (hydrated && (!session || session.role !== role)) navigate({ to: "/signin" });
	}, [
		hydrated,
		session,
		role,
		navigate
	]);
	import_react.useEffect(() => setOpen(false), [pathname]);
	import_react.useEffect(() => {
		try {
			window.localStorage.setItem("logistics-nav-collapsed", collapsed ? "1" : "0");
		} catch {}
	}, [collapsed]);
	if (!session || session.role !== role) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid min-h-screen place-items-center bg-background text-sm text-muted-foreground",
		children: "Checking session…"
	});
	const unread = notifications.filter((n) => n.audience.includes(role) && !n.read).length;
	const renderSidebar = (isCollapsed) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-full flex-col bg-sidebar text-sidebar-foreground",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: cn("px-5 py-5", isCollapsed && "lg:flex lg:justify-center lg:px-3"),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BeldiumMark, { dark: true })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				className: "flex-1 space-y-5 overflow-y-auto px-3 pb-6",
				children: NAV[role].map((group) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: cn("px-2 pb-1.5 text-[10px] font-semibold tracking-wider text-sidebar-foreground/50 uppercase", isCollapsed && "lg:hidden"),
					children: group.group
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "space-y-0.5",
					children: group.items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: item.to,
						activeOptions: { exact: item.exact ?? false },
						title: isCollapsed ? item.label : void 0,
						className: cn("relative flex items-center gap-2.5 rounded-3xl px-2.5 py-2 text-[13px] font-medium text-sidebar-foreground/85 transition-colors ", isCollapsed && "lg:justify-center"),
						activeProps: { className: "bg-sidebar-primary text-sidebar-primary-foreground" },
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, { className: "size-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: cn("truncate", isCollapsed && "lg:hidden"),
							children: item.label
						})]
					}) }, item.to))
				})] }, group.group))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: cn("border-t border-sidebar-border p-3", isCollapsed && "lg:flex lg:flex-col lg:items-center"),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: cn("rounded-lg bg-sidebar-accent p-3", isCollapsed && "lg:hidden"),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-medium text-sidebar-accent-foreground",
							children: session.person
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-0.5 text-[11px] text-sidebar-foreground/60",
							children: session.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-sidebar-foreground/60",
							children: session.org
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => {
						signOut();
						navigate({ to: "/signin" });
					},
					title: isCollapsed ? "Sign out" : void 0,
					className: cn("mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-md border border-sidebar-border px-2.5 py-1.5 text-xs font-medium text-sidebar-foreground transition hover:bg-sidebar-primary hover:text-sidebar-primary-foreground", isCollapsed && "lg:mt-0 lg:w-auto lg:px-2.5"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: cn(isCollapsed && "lg:hidden"),
						children: "Sign out"
					})]
				})]
			})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-background",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: cn("fixed inset-y-0 left-0 z-40 hidden transition-[width] duration-200 lg:block", collapsed ? "lg:w-20" : "lg:w-64"),
				children: [renderSidebar(collapsed), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setCollapsed((c) => !c),
					"aria-label": collapsed ? "Expand navigation" : "Collapse navigation",
					className: "absolute top-8 -right-3 z-10 hidden size-6 items-center justify-center rounded-full border border-border bg-card text-muted-foreground shadow-sm hover:text-foreground lg:flex",
					children: collapsed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronsRight, { className: "size-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronsLeft, { className: "size-3.5" })
				})]
			}),
			open ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "fixed inset-0 z-50 lg:hidden",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute inset-0 bg-[var(--brand)]/50",
					onClick: () => setOpen(false)
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "absolute inset-y-0 left-0 w-64 max-w-[85vw] lg:max-w-none",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setOpen(false),
						className: "absolute top-4 -right-10 rounded-md bg-white/90 p-1.5 text-[var(--brand)]",
						"aria-label": "Close navigation",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
					}), renderSidebar(false)]
				})]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: cn("transition-[padding] duration-200", collapsed ? "lg:pl-20" : "lg:pl-64"),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DashboardHeader, {
						title: breadcrumbs[breadcrumbs.length - 1]?.label ?? ROLE_LABEL[role],
						subtitle: ROLE_LABEL[role],
						onOpenNav: () => setOpen(true),
						actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							search ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative w-full max-w-sm sm:w-64",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									value: search.value,
									onChange: (e) => search.onChange(e.target.value),
									placeholder: search.placeholder,
									className: "w-full rounded-lg border border-input bg-white py-2 pr-3 pl-9 text-sm outline-none focus:border-[var(--link)] focus:ring-2 focus:ring-[var(--link)]/20"
								})]
							}) : null,
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: role === "operator" ? "/logistics/operator/notifications" : role === "partner" ? "/logistics/partner/activity" : role === "regulator" ? "/logistics/regulator/notifications" : "/logistics/admin",
								className: "relative rounded-lg border border-border p-2 text-[var(--brand)] transition hover:border-[var(--link)]/40",
								"aria-label": "Notifications",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "h-4 w-4" }), unread > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "absolute -top-1.5 -right-1.5 grid h-4.5 min-w-4.5 place-items-center rounded-full bg-[var(--danger)] px-1 text-[10px] font-semibold text-white",
									children: unread
								}) : null]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "hidden items-center gap-2 rounded-lg border border-border py-1.5 pr-3 pl-1.5 sm:flex",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "grid h-7 w-7 place-items-center rounded-md bg-[var(--brand-soft)] text-xs font-semibold text-[var(--brand)]",
									children: session.person.split(" ").map((p) => p[0]).slice(0, 2).join("")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-xs leading-tight",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block font-medium text-[var(--brand)]",
										children: session.person
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block text-muted-foreground",
										children: session.org
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									signOut();
									navigate({ to: "/signin" });
								},
								className: "inline-flex items-center gap-1.5 rounded-lg bg-[var(--brand)] px-3 py-2 text-xs font-medium text-white transition hover:bg-[var(--brand)]/90",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "hidden sm:inline",
									children: "Log out"
								})]
							})
						] })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-center gap-1.5 overflow-x-auto border-b border-border bg-white/85 px-4 py-2 text-xs text-muted-foreground sm:px-6",
						children: breadcrumbs.map((b, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "flex items-center gap-1.5 whitespace-nowrap",
							children: [i > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-border",
								children: "/"
							}) : null, b.to ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: b.to,
								className: "text-[var(--link)] hover:underline",
								children: b.label
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-medium text-[var(--brand)]",
								children: b.label
							})]
						}, `${b.label}-${i}`))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
						className: "px-4 py-6 sm:px-6 lg:px-8",
						children: [
							role === "operator" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SetupBanner, {}) : null,
							role === "partner" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PartnerApplicationBanner, {}) : null,
							children
						]
					})
				]
			})
		]
	});
}
function ComplianceBanner({ tone = "warning", title, body }) {
	const styles = {
		warning: "border-[var(--warning)]/60 bg-[var(--warning)]/15 text-[var(--warning-foreground)]",
		danger: "border-[var(--danger)]/50 bg-[var(--danger)]/15 text-[var(--danger-foreground)]",
		info: "border-[#b9d3fb] bg-[var(--brand-soft)]/60 text-[var(--brand)]"
	}[tone];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cn("mb-6 flex items-start gap-3 rounded-xl border px-4 py-3", styles),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "mt-0.5 h-4.5 w-4.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm font-semibold",
			children: title
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-0.5 text-xs opacity-90",
			children: body
		})] })]
	});
}
//#endregion
export { KeyValue as a, Pill as c, RiskBadge as d, ScoreBar as f, usePartnerChecklist as h, DocStatusBadge as i, ReadOnlyNotice as l, StatusBadge as m, CheckStatusBadge as n, PageHeader as o, StatCard as p, ComplianceBanner as r, Panel as s, AppShell as t, RequiredDocumentsPanel as u };
