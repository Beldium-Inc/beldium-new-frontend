import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { gn as CalendarPlus } from "../_libs/lucide-react.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { t as Textarea } from "./textarea-kko37XEX.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-Dg1urBTx.mjs";
import { a as DialogHeader, i as DialogFooter, n as DialogContent, o as DialogTitle, r as DialogDescription, t as Dialog } from "./dialog-DIo89e4g.mjs";
import { I as useMiningInspections, h as useCreateInspection, tt as useUpdateMiningInspection } from "./mining-queries-CklOos_r.mjs";
import { i as StatusChip } from "./chips-Bi7SYxYa.mjs";
import { a as PageHeader, i as KpiCard, o as Panel } from "./primitives-7svkKvkz.mjs";
import { a as fmtDate, i as errorMessage, l as useListFilters, n as ListToolbar, r as SitePicker, s as matchesFilters, t as ListState, u as useMiningPermissions } from "./listkit-pJapplLv.mjs";
import { a as TableHeader, i as TableHead, n as TableBody, o as TableRow, r as TableCell, t as Table } from "./table-C0WYWEQX.mjs";
import { t as CreateNonConformity } from "./NonConformity-CyoISuG0.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/mining.inspections-CTw2In5p.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var TYPE_LABEL = {
	pre_approval: "Pre-approval",
	routine: "Routine",
	follow_up: "Follow-up",
	incident_triggered: "Incident-triggered"
};
var STATUS_LABEL = {
	requested: "Requested",
	scheduled: "Scheduled",
	completed: "Completed",
	overdue: "Overdue"
};
var RESULT_LABEL = {
	pass: "Pass",
	pass_with_observations: "Pass with Observations",
	fail: "Fail"
};
/** Old rows may hold something other than a list; treat that as no findings. */
function findingsOf(i) {
	return Array.isArray(i.findings) ? i.findings : [];
}
function InspectionsPage() {
	const { canDecide, isMiner } = useMiningPermissions();
	const inspections = useMiningInspections();
	const [filters, setFilters] = useListFilters();
	const [scheduling, setScheduling] = (0, import_react.useState)(false);
	const [recording, setRecording] = (0, import_react.useState)(null);
	const all = inspections.data?.results ?? [];
	const rows = all.filter((i) => matchesFilters(filters, {
		siteId: i.site,
		status: STATUS_LABEL[i.status]
	}, [
		i.reference,
		i.site_name,
		i.inspector_display,
		TYPE_LABEL[i.type]
	])).sort((a, b) => (b.scheduled_for ?? b.created_at).localeCompare(a.scheduled_for ?? a.created_at));
	const count = (s) => all.filter((i) => i.status === s).length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			eyebrow: isMiner ? "Compliance" : "Field",
			title: "Inspections",
			description: isMiner ? "Inspections of your sites: what is booked, what was found and the result." : "Schedule site inspections, record the outcome and raise findings.",
			actions: canDecide && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				onClick: () => setScheduling(true),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarPlus, { className: "size-4" }), " Schedule inspection"]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KpiCard, {
					label: "Requested",
					value: count("requested"),
					tone: "warning"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KpiCard, {
					label: "Scheduled",
					value: count("scheduled")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KpiCard, {
					label: "Overdue",
					value: count("overdue"),
					tone: "danger"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KpiCard, {
					label: "Completed",
					value: count("completed"),
					tone: "success"
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListToolbar, {
			filters,
			onChange: setFilters,
			statuses: Object.values(STATUS_LABEL),
			placeholder: "Search reference, site or inspector"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListState, {
			loading: inspections.isPending,
			error: inspections.error,
			empty: rows.length === 0,
			emptyTitle: "No inspections match",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				bodyClassName: "p-0",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "overflow-x-auto",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Reference" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Site" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Type" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Date" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Inspector" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Status" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Result" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
							className: "text-right",
							children: "Action"
						})
					] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: rows.map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							className: "font-mono text-xs",
							children: i.reference
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							className: "text-sm font-medium",
							children: i.site_name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							className: "text-sm",
							children: TYPE_LABEL[i.type]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							className: "text-sm",
							children: fmtDate(i.completed_at ?? i.scheduled_for)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							className: "text-sm",
							children: i.inspector_display
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusChip, { value: STATUS_LABEL[i.status] }) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [i.result ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusChip, { value: RESULT_LABEL[i.result] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-sm",
							children: "—"
						}), findingsOf(i).length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 max-w-xs truncate text-xs text-muted-foreground",
							title: findingsOf(i).map((f) => `${f.area}: ${f.observation}`).join("\n"),
							children: [
								findingsOf(i).length,
								" finding",
								findingsOf(i).length === 1 ? "" : "s",
								":",
								" ",
								findingsOf(i)[0].area || findingsOf(i)[0].observation
							]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							className: "text-right",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-end gap-2",
								children: [canDecide && i.status !== "completed" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "sm",
									onClick: () => setRecording(i),
									children: "Record outcome"
								}), canDecide && i.result && i.result !== "pass" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreateNonConformity, {
									siteId: i.site,
									trigger: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "sm",
										variant: "outline",
										children: "Raise finding"
									})
								})]
							})
						})
					] }, i.id)) })] })
				})
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScheduleDialog, {
			open: scheduling,
			onClose: () => setScheduling(false)
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OutcomeDialog, {
			inspection: recording,
			onClose: () => setRecording(null)
		})
	] });
}
function ScheduleDialog({ open, onClose }) {
	const create = useCreateInspection();
	const [site, setSite] = (0, import_react.useState)("");
	const [type, setType] = (0, import_react.useState)("routine");
	const [date, setDate] = (0, import_react.useState)("");
	const [inspector, setInspector] = (0, import_react.useState)("");
	const submit = async () => {
		if (!site || !date) {
			toast.error("Choose a site and a date");
			return;
		}
		try {
			await create.mutateAsync({
				site,
				type,
				scheduled_for: date,
				inspector_name: inspector.trim() || "Unassigned"
			});
			toast.success("Inspection scheduled");
			setSite("");
			setDate("");
			setInspector("");
			onClose();
		} catch (err) {
			toast.error("Could not schedule the inspection", { description: errorMessage(err) });
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange: (o) => !o && onClose(),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Schedule an inspection" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: "The miner sees the booking on their Inspections page." })] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3 sm:grid-cols-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5 sm:col-span-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "insp-site",
							children: "Site"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SitePicker, {
							id: "insp-site",
							value: site,
							onChange: setSite
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "insp-type",
							children: "Type"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
							value: type,
							onValueChange: (v) => setType(v),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
								id: "insp-type",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: Object.entries(TYPE_LABEL).map(([value, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value,
								children: label
							}, value)) })]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "insp-date",
							children: "Date"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "insp-date",
							type: "date",
							value: date,
							onChange: (e) => setDate(e.target.value)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5 sm:col-span-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "insp-inspector",
							children: "Inspector"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "insp-inspector",
							value: inspector,
							onChange: (e) => setInspector(e.target.value),
							placeholder: "Leave blank to assign later"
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
				children: "Schedule"
			})] })
		] })
	});
}
function OutcomeDialog({ inspection, onClose }) {
	const update = useUpdateMiningInspection();
	const [result, setResult] = (0, import_react.useState)("pass");
	const [findings, setFindings] = (0, import_react.useState)("");
	const [notes, setNotes] = (0, import_react.useState)("");
	const submit = async () => {
		if (!inspection) return;
		if (result !== "pass" && !findings.trim()) {
			toast.error("Describe the findings", { description: "Required unless the result is a clean pass." });
			return;
		}
		try {
			await update.mutateAsync({
				id: inspection.id,
				patch: {
					status: "completed",
					result,
					findings: findings.split("\n").map((line) => line.trim()).filter(Boolean).map((line) => {
						const [area, ...rest] = line.split(":");
						return rest.length ? {
							area: area.trim(),
							observation: rest.join(":").trim(),
							severity: "Minor"
						} : {
							area: "General",
							observation: line,
							severity: "Minor"
						};
					}),
					notes: notes.trim()
				}
			});
			toast.success("Outcome recorded");
			setFindings("");
			setNotes("");
			onClose();
		} catch (err) {
			toast.error("Could not record the outcome", { description: errorMessage(err) });
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open: inspection !== null,
		onOpenChange: (o) => !o && onClose(),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, { children: ["Record outcome · ", inspection?.reference] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: inspection?.site_name })] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "out-result",
							children: "Result"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
							value: result,
							onValueChange: (v) => setResult(v),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
								id: "out-result",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: Object.entries(RESULT_LABEL).map(([value, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value,
								children: label
							}, value)) })]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "out-findings",
							children: "Findings, one per line (\"Area: what was seen\")"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
							id: "out-findings",
							value: findings,
							onChange: (e) => setFindings(e.target.value)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "out-notes",
							children: "Internal notes"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
							id: "out-notes",
							value: notes,
							onChange: (e) => setNotes(e.target.value)
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "outline",
				onClick: onClose,
				children: "Cancel"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				disabled: update.isPending,
				onClick: submit,
				children: "Save outcome"
			})] })
		] })
	});
}
//#endregion
export { InspectionsPage as component };
