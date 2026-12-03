import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { B as Plus } from "../_libs/lucide-react.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { t as Textarea } from "./textarea-kko37XEX.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-Dg1urBTx.mjs";
import { i as TabsTrigger, n as TabsContent, r as TabsList, t as Tabs } from "./tabs-CCJRliUM.mjs";
import { a as DialogHeader, i as DialogFooter, n as DialogContent, o as DialogTitle, r as DialogDescription, t as Dialog } from "./dialog-DIo89e4g.mjs";
import { C as useEnvironmentalRecords, Q as useUpdateEnvironmentalRecord, Y as useSafetyIncidents, p as useCreateEnvironmentalRecord, rt as useUpdateSafetyIncident, y as useCreateSafetyIncident } from "./mining-queries-CklOos_r.mjs";
import { i as StatusChip } from "./chips-Bi7SYxYa.mjs";
import { a as PageHeader, i as KpiCard, o as Panel } from "./primitives-7svkKvkz.mjs";
import { a as fmtDate, i as errorMessage, l as useListFilters, n as ListToolbar, r as SitePicker, s as matchesFilters, t as ListState, u as useMiningPermissions } from "./listkit-pJapplLv.mjs";
import { a as TableHeader, i as TableHead, n as TableBody, o as TableRow, r as TableCell, t as Table } from "./table-C0WYWEQX.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/mining.environmental-D9VVqDHQ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var ENV_LABEL = {
	within_limit: "Within Limit",
	watch: "Watch",
	breach: "Breach"
};
var INCIDENT_LABEL = {
	investigating: "Investigating",
	closed: "Closed"
};
function EnvironmentalPage() {
	const { isMiner, isRegulator } = useMiningPermissions();
	const env = useEnvironmentalRecords();
	const incidents = useSafetyIncidents();
	const [filters, setFilters] = useListFilters();
	const [adding, setAdding] = (0, import_react.useState)(null);
	const envRows = (env.data?.results ?? []).filter((r) => matchesFilters(filters, { siteId: r.site }, [
		r.metric,
		r.site_name,
		r.value,
		r.limit
	])).sort((a, b) => b.measured_on.localeCompare(a.measured_on));
	const incidentRows = (incidents.data?.results ?? []).filter((r) => matchesFilters(filters, { siteId: r.site }, [
		r.type,
		r.site_name,
		r.summary
	])).sort((a, b) => b.date.localeCompare(a.date));
	const alerts = envRows.filter((r) => r.status !== "within_limit");
	const openIncidents = incidentRows.filter((r) => r.status === "investigating");
	const lostDays = incidentRows.reduce((sum, r) => sum + (r.lost_days || 0), 0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			eyebrow: isRegulator ? "Monitoring" : isMiner ? "Compliance" : "Field",
			title: isRegulator ? "Environmental alerts" : "Environmental & safety",
			description: "Environmental measurements against their limits, and safety incidents at each site.",
			actions: isMiner && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				variant: "outline",
				onClick: () => setAdding("incident"),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }), " Report incident"]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				onClick: () => setAdding("env"),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }), " Add measurement"]
			})] })
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KpiCard, {
					label: "Breaches",
					value: envRows.filter((r) => r.status === "breach").length,
					tone: "danger"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KpiCard, {
					label: "On watch",
					value: envRows.filter((r) => r.status === "watch").length,
					tone: "warning"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KpiCard, {
					label: "Open incidents",
					value: openIncidents.length,
					tone: "warning"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KpiCard, {
					label: "Lost days (all incidents)",
					value: lostDays
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListToolbar, {
			filters,
			onChange: setFilters,
			placeholder: "Search metric, incident or site"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
			defaultValue: isRegulator ? "alerts" : "env",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsList, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsTrigger, {
						value: "alerts",
						children: [
							"Alerts (",
							alerts.length,
							")"
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsTrigger, {
						value: "env",
						children: [
							"All measurements (",
							envRows.length,
							")"
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsTrigger, {
						value: "incidents",
						children: [
							"Safety incidents (",
							incidentRows.length,
							")"
						]
					})
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
					value: "alerts",
					className: "mt-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListState, {
						loading: env.isPending,
						error: env.error,
						empty: alerts.length === 0,
						emptyTitle: "No measurement is over or near its limit",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EnvTable, { rows: alerts })
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
					value: "env",
					className: "mt-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListState, {
						loading: env.isPending,
						error: env.error,
						empty: envRows.length === 0,
						emptyTitle: "No measurements recorded",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EnvTable, { rows: envRows })
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
					value: "incidents",
					className: "mt-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListState, {
						loading: incidents.isPending,
						error: incidents.error,
						empty: incidentRows.length === 0,
						emptyTitle: "No safety incidents reported",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IncidentTable, { rows: incidentRows })
					})
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EnvDialog, {
			open: adding === "env",
			onClose: () => setAdding(null)
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IncidentDialog, {
			open: adding === "incident",
			onClose: () => setAdding(null)
		})
	] });
}
function EnvTable({ rows }) {
	const { canDecide } = useMiningPermissions();
	const update = useUpdateEnvironmentalRecord();
	const setStatus = async (r, status) => {
		try {
			await update.mutateAsync({
				id: r.id,
				patch: { status }
			});
			toast.success(`${r.metric} marked ${ENV_LABEL[status].toLowerCase()}`);
		} catch (err) {
			toast.error("Could not update the record", { description: errorMessage(err) });
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
		bodyClassName: "p-0",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "overflow-x-auto",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Metric" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Site" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Value" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Limit" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Measured" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Status" }),
				canDecide && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
					className: "text-right",
					children: "Set status"
				})
			] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: rows.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					className: "font-medium",
					children: r.metric
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					className: "text-sm",
					children: r.site_name
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					className: "text-sm tabular-nums",
					children: r.value || "—"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					className: "text-sm tabular-nums",
					children: r.limit || "—"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					className: "text-sm",
					children: fmtDate(r.measured_on)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusChip, { value: ENV_LABEL[r.status] }) }),
				canDecide && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					className: "text-right",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
						value: r.status,
						onValueChange: (v) => setStatus(r, v),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
							className: "ml-auto h-8 w-36",
							"aria-label": `Status of ${r.metric}`,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: Object.entries(ENV_LABEL).map(([value, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
							value,
							children: label
						}, value)) })]
					})
				})
			] }, r.id)) })] })
		})
	});
}
function IncidentTable({ rows }) {
	const { canDecide } = useMiningPermissions();
	const update = useUpdateSafetyIncident();
	const close = async (r) => {
		try {
			await update.mutateAsync({
				id: r.id,
				patch: { status: "closed" }
			});
			toast.success("Incident closed");
		} catch (err) {
			toast.error("Could not close the incident", { description: errorMessage(err) });
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
		bodyClassName: "p-0",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "overflow-x-auto",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Date" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Site" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Type" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Severity" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
					className: "text-right",
					children: "Lost days"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Summary" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Status" }),
				canDecide && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
					className: "text-right",
					children: "Action"
				})
			] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: rows.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					className: "text-sm",
					children: fmtDate(r.date)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					className: "text-sm font-medium",
					children: r.site_name
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					className: "text-sm",
					children: r.type
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusChip, { value: r.severity }) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					className: "text-right tabular-nums",
					children: r.lost_days
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					className: "max-w-xs text-sm text-muted-foreground",
					children: r.summary || "—"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusChip, { value: INCIDENT_LABEL[r.status] }) }),
				canDecide && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					className: "text-right",
					children: r.status === "investigating" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "sm",
						variant: "outline",
						disabled: update.isPending,
						onClick: () => close(r),
						children: "Close"
					})
				})
			] }, r.id)) })] })
		})
	});
}
function EnvDialog({ open, onClose }) {
	const create = useCreateEnvironmentalRecord();
	const blank = {
		site: "",
		metric: "",
		value: "",
		limit: "",
		measured_on: "",
		status: "within_limit"
	};
	const [form, setForm] = (0, import_react.useState)(blank);
	const set = (patch) => setForm((f) => ({
		...f,
		...patch
	}));
	const submit = async () => {
		if (!form.site || !form.metric.trim() || !form.measured_on) {
			toast.error("Site, metric and date are required");
			return;
		}
		try {
			await create.mutateAsync({
				site: form.site,
				metric: form.metric.trim(),
				value: form.value.trim(),
				limit: form.limit.trim(),
				measured_on: form.measured_on,
				status: form.status
			});
			toast.success("Measurement recorded");
			setForm(blank);
			onClose();
		} catch (err) {
			toast.error("Could not record the measurement", { description: errorMessage(err) });
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange: (o) => !o && onClose(),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Add an environmental measurement" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: "Dust, noise, water quality and similar readings, with the permitted limit." })] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3 sm:grid-cols-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5 sm:col-span-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "env-site",
							children: "Site"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SitePicker, {
							id: "env-site",
							value: form.site,
							onChange: (site) => set({ site })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5 sm:col-span-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "env-metric",
							children: "Metric"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "env-metric",
							value: form.metric,
							onChange: (e) => set({ metric: e.target.value }),
							placeholder: "PM10 dust"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "env-value",
							children: "Value"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "env-value",
							value: form.value,
							onChange: (e) => set({ value: e.target.value }),
							placeholder: "48 µg/m³"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "env-limit",
							children: "Limit"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "env-limit",
							value: form.limit,
							onChange: (e) => set({ limit: e.target.value }),
							placeholder: "50 µg/m³"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "env-date",
							children: "Measured on"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "env-date",
							type: "date",
							value: form.measured_on,
							onChange: (e) => set({ measured_on: e.target.value })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "env-status",
							children: "Against the limit"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
							value: form.status,
							onValueChange: (v) => set({ status: v }),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
								id: "env-status",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: Object.entries(ENV_LABEL).map(([value, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value,
								children: label
							}, value)) })]
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "outline",
				onClick: onClose,
				children: "Cancel"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				disabled: create.isPending,
				onClick: submit,
				children: "Save"
			})] })
		] })
	});
}
function IncidentDialog({ open, onClose }) {
	const create = useCreateSafetyIncident();
	const blank = {
		site: "",
		date: "",
		type: "",
		severity: "Minor",
		lost_days: "0",
		summary: ""
	};
	const [form, setForm] = (0, import_react.useState)(blank);
	const set = (patch) => setForm((f) => ({
		...f,
		...patch
	}));
	const submit = async () => {
		const lost = Number(form.lost_days || 0);
		if (!form.site || !form.date || !form.type.trim()) {
			toast.error("Site, date and type are required");
			return;
		}
		if (!Number.isInteger(lost) || lost < 0) {
			toast.error("Lost days must be a whole number");
			return;
		}
		try {
			await create.mutateAsync({
				site: form.site,
				date: form.date,
				type: form.type.trim(),
				severity: form.severity,
				lost_days: lost,
				summary: form.summary.trim()
			});
			toast.success("Incident reported");
			setForm(blank);
			onClose();
		} catch (err) {
			toast.error("Could not report the incident", { description: errorMessage(err) });
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange: (o) => !o && onClose(),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Report a safety incident" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: "The compliance desk investigates and closes it." })] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3 sm:grid-cols-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5 sm:col-span-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "inc-site",
							children: "Site"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SitePicker, {
							id: "inc-site",
							value: form.site,
							onChange: (site) => set({ site })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "inc-date",
							children: "Date"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "inc-date",
							type: "date",
							value: form.date,
							onChange: (e) => set({ date: e.target.value })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "inc-type",
							children: "Type"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "inc-type",
							value: form.type,
							onChange: (e) => set({ type: e.target.value }),
							placeholder: "Slip, fall, equipment"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "inc-severity",
							children: "Severity"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
							value: form.severity,
							onValueChange: (severity) => set({ severity }),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
								id: "inc-severity",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: [
								"Minor",
								"Major",
								"Critical"
							].map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: s,
								children: s
							}, s)) })]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "inc-lost",
							children: "Lost days"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "inc-lost",
							inputMode: "numeric",
							value: form.lost_days,
							onChange: (e) => set({ lost_days: e.target.value })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5 sm:col-span-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "inc-summary",
							children: "What happened"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
							id: "inc-summary",
							value: form.summary,
							onChange: (e) => set({ summary: e.target.value })
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "outline",
				onClick: onClose,
				children: "Cancel"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				disabled: create.isPending,
				onClick: submit,
				children: "Report"
			})] })
		] })
	});
}
//#endregion
export { EnvironmentalPage as component };
