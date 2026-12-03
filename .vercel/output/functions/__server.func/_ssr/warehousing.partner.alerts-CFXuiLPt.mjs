import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { Sn as BellRing, d as TriangleAlert, in as CircleCheck } from "../_libs/lucide-react.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { a as DialogHeader, i as DialogFooter, n as DialogContent, o as DialogTitle, s as DialogTrigger, t as Dialog } from "./dialog-DIo89e4g.mjs";
import { a as TableHeader, i as TableHead, n as TableBody, o as TableRow, r as TableCell, t as Table } from "./table-C0WYWEQX.mjs";
import { a as useCreateWarehousingMonitoringAlert, o as useDemo, s as useResolveWarehousingMonitoringAlert } from "./store-BuE0O-XR.mjs";
import { t as AppShell } from "./app-shell-cUK8DRlo.mjs";
import { a as toneForStatus, i as StatusPill, n as Panel, r as StatCard } from "./compliance-ui-Dowmjn2B.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/warehousing.partner.alerts-CFXuiLPt.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function AlertsPage() {
	const { state, markNotificationRead } = useDemo();
	const resolveAlert = useResolveWarehousingMonitoringAlert();
	const unreadNotifications = state.notifications.filter((n) => !n.read_at);
	const openAlerts = state.monitoringAlerts.filter((a) => !a.resolved_at);
	const critical = openAlerts.filter((a) => a.severity === "critical");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		role: "partner",
		title: "Continuous monitoring",
		subtitle: "Alerts and notifications across supervised warehouses",
		actions: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NewAlertDialog, {}),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-4 sm:grid-cols-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
							label: "Open alerts",
							value: openAlerts.length,
							tone: "warning",
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BellRing, { className: "size-5" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
							label: "Critical",
							value: critical.length,
							tone: "danger",
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "size-5" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
							label: "Unread notifications",
							value: unreadNotifications.length,
							tone: "info",
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-5" })
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
					title: "Monitoring alerts",
					description: "Raised manually or by automated register checks.",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Warehouse" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Facility" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Message" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Severity" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Source" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Status" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {})
					] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableBody, { children: [state.monitoringAlerts.map((a) => {
						const w = state.warehouses.find((x) => x.id === a.warehouse);
						const f = state.facilities.find((x) => x.id === a.facility);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								className: "text-sm font-medium text-primary",
								children: w?.name ?? "-"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								className: "text-sm text-muted-foreground",
								children: f?.name ?? "-"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								className: "max-w-96 text-sm",
								children: a.message
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, {
								tone: toneForStatus(a.severity),
								children: a.severity
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								className: "text-sm text-muted-foreground",
								children: a.source || "-"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, {
								tone: a.resolved_at ? "success" : "warning",
								children: a.resolved_at ? "Resolved" : "Open"
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								className: "text-right",
								children: !a.resolved_at && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "outline",
									className: "h-8 rounded-lg text-xs",
									disabled: resolveAlert.isPending,
									onClick: () => {
										resolveAlert.mutate(a.id, {
											onSuccess: () => toast.success("Alert resolved"),
											onError: () => toast.error("Could not resolve the alert")
										});
									},
									children: "Resolve"
								})
							})
						] }, a.id);
					}), state.monitoringAlerts.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						colSpan: 7,
						className: "py-8 text-center text-sm text-muted-foreground",
						children: "No monitoring alerts recorded."
					}) })] })] })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
					title: "Notification feed",
					description: "Acknowledging marks the notification read.",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
						className: "space-y-3",
						children: [state.notifications.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex flex-wrap items-start justify-between gap-4 rounded-2xl border border-border/70 p-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, {
											tone: n.read_at ? "success" : "warning",
											children: n.read_at ? "Read" : "New"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs text-muted-foreground",
											children: n.created_at
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-2 text-sm font-medium text-foreground",
										children: n.title
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-xs text-muted-foreground",
										children: n.body
									})
								]
							}), !n.read_at && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "outline",
								className: "rounded-xl",
								onClick: () => {
									markNotificationRead(n.id);
									toast.success("Notification acknowledged");
								},
								children: "Acknowledge"
							})]
						}, n.id)), state.notifications.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
							className: "text-sm text-muted-foreground",
							children: "No notifications."
						})]
					})
				})
			]
		})
	});
}
function NewAlertDialog() {
	const { state } = useDemo();
	const [open, setOpen] = (0, import_react.useState)(false);
	const createAlert = useCreateWarehousingMonitoringAlert();
	const [form, setForm] = (0, import_react.useState)({
		warehouse: state.warehouses[0]?.id ?? "",
		facility: "",
		message: "",
		severity: "info",
		source: ""
	});
	const facilitiesForWarehouse = state.facilities.filter((f) => f.warehouse === form.warehouse);
	const submit = () => {
		if (!form.warehouse || !form.message.trim()) {
			toast.error("Choose a warehouse and enter a message.");
			return;
		}
		createAlert.mutateAsync({
			warehouse: form.warehouse,
			facility: form.facility || null,
			message: form.message,
			severity: form.severity,
			source: form.source
		}).then(() => {
			toast.success("Alert raised");
			setOpen(false);
			setForm((f) => ({
				...f,
				message: "",
				source: ""
			}));
		}).catch(() => toast.error("Could not raise the alert"));
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
		open,
		onOpenChange: setOpen,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTrigger, {
			asChild: true,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				className: "rounded-xl bg-link text-link-foreground hover:bg-link/90",
				children: "Raise alert"
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "max-w-lg",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Raise a monitoring alert" }) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4 py-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Warehouse" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								className: "h-10 w-full rounded-xl border border-input bg-background px-3 text-sm",
								value: form.warehouse,
								onChange: (e) => setForm((f) => ({
									...f,
									warehouse: e.target.value,
									facility: ""
								})),
								children: state.warehouses.map((w) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: w.id,
									children: w.name
								}, w.id))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Facility (optional)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								className: "h-10 w-full rounded-xl border border-input bg-background px-3 text-sm",
								value: form.facility,
								onChange: (e) => setForm((f) => ({
									...f,
									facility: e.target.value
								})),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "",
									children: "Whole warehouse"
								}), facilitiesForWarehouse.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: f.id,
									children: f.name
								}, f.id))]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Severity" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								className: "h-10 w-full rounded-xl border border-input bg-background px-3 text-sm",
								value: form.severity,
								onChange: (e) => setForm((f) => ({
									...f,
									severity: e.target.value
								})),
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "info",
										children: "Info"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "warning",
										children: "Warning"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "critical",
										children: "Critical"
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Source" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: form.source,
								onChange: (e) => setForm((f) => ({
									...f,
									source: e.target.value
								})),
								placeholder: "e.g. Sensor feed, manual review"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Message" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: form.message,
								onChange: (e) => setForm((f) => ({
									...f,
									message: e.target.value
								}))
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "outline",
					onClick: () => setOpen(false),
					children: "Cancel"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					onClick: submit,
					disabled: createAlert.isPending,
					className: "bg-link text-link-foreground hover:bg-link/90",
					children: "Raise alert"
				})] })
			]
		})]
	});
}
//#endregion
export { AlertsPage as component };
