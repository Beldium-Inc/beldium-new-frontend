import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { B as Plus, m as Trash2 } from "../_libs/lucide-react.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { t as Textarea } from "./textarea-kko37XEX.mjs";
import { a as DialogHeader, i as DialogFooter, n as DialogContent, o as DialogTitle, r as DialogDescription, t as Dialog } from "./dialog-DIo89e4g.mjs";
import { a as YAxis, c as CartesianGrid, g as Tooltip, h as ResponsiveContainer, l as Bar, o as XAxis, r as BarChart } from "../_libs/recharts+[...].mjs";
import { H as useProductionRecords, S as useDeleteProductionRecord, v as useCreateProductionRecord } from "./mining-queries-CklOos_r.mjs";
import { a as PageHeader, i as KpiCard, o as Panel } from "./primitives-7svkKvkz.mjs";
import { a as fmtDate, i as errorMessage, l as useListFilters, n as ListToolbar, o as fmtNumber, r as SitePicker, s as matchesFilters, t as ListState, u as useMiningPermissions } from "./listkit-pJapplLv.mjs";
import { a as TableHeader, i as TableHead, n as TableBody, o as TableRow, r as TableCell, t as Table } from "./table-C0WYWEQX.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/mining.production-BTfVf9r8.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ProductionPage() {
	const { isMiner } = useMiningPermissions();
	const production = useProductionRecords();
	const remove = useDeleteProductionRecord();
	const [filters, setFilters] = useListFilters();
	const [adding, setAdding] = (0, import_react.useState)(false);
	const rows = (production.data?.results ?? []).filter((r) => matchesFilters(filters, { siteId: r.site }, [
		r.commodity,
		r.site_name,
		r.notes
	]));
	const { total, byCommodity, byMonth, avgGrade } = (0, import_react.useMemo)(() => {
		const byCommodity = /* @__PURE__ */ new Map();
		const months = /* @__PURE__ */ new Map();
		let total = 0;
		let gradeSum = 0;
		let gradeCount = 0;
		for (const r of rows) {
			const t = Number(r.tonnage) || 0;
			total += t;
			byCommodity.set(r.commodity, (byCommodity.get(r.commodity) ?? 0) + t);
			const month = r.period_start.slice(0, 7);
			months.set(month, (months.get(month) ?? 0) + t);
			if (r.grade !== null && r.grade !== "") {
				gradeSum += Number(r.grade);
				gradeCount += 1;
			}
		}
		const byMonth = [...months.entries()].sort(([a], [b]) => a.localeCompare(b)).slice(-12).map(([month, tonnes]) => ({
			month: (/* @__PURE__ */ new Date(`${month}-01T00:00:00`)).toLocaleDateString("en-GB", {
				month: "short",
				year: "2-digit"
			}),
			tonnes: Math.round(tonnes * 100) / 100
		}));
		return {
			total,
			byCommodity,
			byMonth,
			avgGrade: gradeCount ? gradeSum / gradeCount : null
		};
	}, [rows]);
	const del = async (id) => {
		if (!window.confirm("Delete this production record? This cannot be undone.")) return;
		try {
			await remove.mutateAsync(id);
			toast.success("Production record deleted");
		} catch (err) {
			toast.error("Could not delete the record", { description: errorMessage(err) });
		}
	};
	const top = [...byCommodity.entries()].sort((a, b) => b[1] - a[1])[0];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			eyebrow: "Operations",
			title: "Production",
			description: "Output reported for each site and period. The compliance desk compares it with licence capacity and samples.",
			actions: isMiner && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				onClick: () => setAdding(true),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }), " Report production"]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KpiCard, {
					label: "Total reported",
					value: `${fmtNumber(total)} t`
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KpiCard, {
					label: "Records",
					value: rows.length
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KpiCard, {
					label: "Main commodity",
					value: top ? top[0] : "—",
					...top ? { hint: `${fmtNumber(top[1])} t` } : {}
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KpiCard, {
					label: "Average grade",
					value: avgGrade === null ? "—" : `${fmtNumber(avgGrade, 3)}%`
				})
			]
		}),
		byMonth.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
			title: "Tonnes by month",
			description: "Last 12 reporting months",
			className: "mb-5",
			bodyClassName: "p-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
				width: "100%",
				height: 220,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
					data: byMonth,
					margin: {
						top: 10,
						right: 12,
						left: -12,
						bottom: 0
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
							stroke: "var(--color-border)",
							strokeDasharray: "3 3",
							vertical: false
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
							dataKey: "month",
							tick: {
								fontSize: 12,
								fill: "var(--color-muted-foreground)"
							},
							stroke: "var(--color-border)"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
							tick: {
								fontSize: 12,
								fill: "var(--color-muted-foreground)"
							},
							stroke: "var(--color-border)"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { contentStyle: {
							borderRadius: 8,
							border: "1px solid var(--color-border)",
							fontSize: 12
						} }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
							dataKey: "tonnes",
							name: "Tonnes",
							fill: "var(--color-chart-1)",
							radius: [
								4,
								4,
								0,
								0
							]
						})
					]
				})
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListToolbar, {
			filters,
			onChange: setFilters,
			placeholder: "Search commodity or notes"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListState, {
			loading: production.isPending,
			error: production.error,
			empty: rows.length === 0,
			emptyTitle: "No production reported",
			emptyDescription: isMiner ? "Report each period's output per site." : void 0,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				bodyClassName: "p-0",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "overflow-x-auto",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Period" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Site" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Commodity" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
							className: "text-right",
							children: "Tonnes"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
							className: "text-right",
							children: "Grade %"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Notes" }),
						isMiner && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
							className: "text-right",
							children: "Action"
						})
					] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: rows.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
							className: "text-sm whitespace-nowrap",
							children: [
								fmtDate(r.period_start),
								" – ",
								fmtDate(r.period_end)
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							className: "text-sm font-medium",
							children: r.site_name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							className: "text-sm",
							children: r.commodity
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							className: "text-right tabular-nums",
							children: fmtNumber(r.tonnage)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							className: "text-right tabular-nums",
							children: fmtNumber(r.grade, 3)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							className: "max-w-xs text-xs text-muted-foreground",
							children: r.notes || "—"
						}),
						isMiner && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							className: "text-right",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								variant: "ghost",
								disabled: remove.isPending,
								onClick: () => del(r.id),
								"aria-label": "Delete record",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" })
							})
						})
					] }, r.id)) })] })
				})
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AddProductionDialog, {
			open: adding,
			onClose: () => setAdding(false)
		})
	] });
}
var BLANK = {
	site: "",
	period_start: "",
	period_end: "",
	commodity: "",
	tonnage: "",
	grade: "",
	notes: ""
};
function AddProductionDialog({ open, onClose }) {
	const create = useCreateProductionRecord();
	const [form, setForm] = (0, import_react.useState)(BLANK);
	const set = (patch) => setForm((f) => ({
		...f,
		...patch
	}));
	const submit = async () => {
		const tonnage = Number(form.tonnage);
		if (!form.site || !form.period_start || !form.period_end || !form.commodity.trim()) {
			toast.error("Site, period and commodity are required");
			return;
		}
		if (form.period_end < form.period_start) {
			toast.error("The period ends before it starts");
			return;
		}
		if (form.tonnage.trim() === "" || Number.isNaN(tonnage) || tonnage < 0) {
			toast.error("Tonnage must be a number of zero or more");
			return;
		}
		if (form.grade.trim() !== "" && Number.isNaN(Number(form.grade))) {
			toast.error("Grade must be a number");
			return;
		}
		try {
			await create.mutateAsync({
				site: form.site,
				period_start: form.period_start,
				period_end: form.period_end,
				commodity: form.commodity.trim(),
				tonnage: String(tonnage),
				grade: form.grade.trim() === "" ? null : form.grade.trim(),
				notes: form.notes.trim()
			});
			toast.success("Production reported");
			setForm(BLANK);
			onClose();
		} catch (err) {
			toast.error("Could not save the record", { description: errorMessage(err) });
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange: (o) => !o && onClose(),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Report production" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: "One record per site, commodity and period." })] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3 sm:grid-cols-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5 sm:col-span-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "prod-site",
							children: "Site"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SitePicker, {
							id: "prod-site",
							value: form.site,
							onChange: (site) => set({ site })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "prod-start",
							children: "Period start"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "prod-start",
							type: "date",
							value: form.period_start,
							onChange: (e) => set({ period_start: e.target.value })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "prod-end",
							children: "Period end"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "prod-end",
							type: "date",
							value: form.period_end,
							onChange: (e) => set({ period_end: e.target.value })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "prod-commodity",
							children: "Commodity"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "prod-commodity",
							value: form.commodity,
							onChange: (e) => set({ commodity: e.target.value }),
							placeholder: "Lithium (spodumene)"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "prod-tonnage",
							children: "Tonnes"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "prod-tonnage",
							inputMode: "decimal",
							value: form.tonnage,
							onChange: (e) => set({ tonnage: e.target.value })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "prod-grade",
							children: "Grade % (optional)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "prod-grade",
							inputMode: "decimal",
							value: form.grade,
							onChange: (e) => set({ grade: e.target.value })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5 sm:col-span-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "prod-notes",
							children: "Notes"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
							id: "prod-notes",
							value: form.notes,
							onChange: (e) => set({ notes: e.target.value })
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
//#endregion
export { ProductionPage as component };
