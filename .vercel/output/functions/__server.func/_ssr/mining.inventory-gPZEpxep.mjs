import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { B as Plus, m as Trash2 } from "../_libs/lucide-react.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-Dg1urBTx.mjs";
import { a as DialogHeader, i as DialogFooter, n as DialogContent, o as DialogTitle, r as DialogDescription, t as Dialog } from "./dialog-DIo89e4g.mjs";
import { $ as useUpdateInventoryItem, E as useInventoryItems, g as useCreateInventoryItem, x as useDeleteInventoryItem } from "./mining-queries-CklOos_r.mjs";
import { t as Chip } from "./chips-Bi7SYxYa.mjs";
import { a as PageHeader, i as KpiCard, o as Panel } from "./primitives-7svkKvkz.mjs";
import { a as fmtDate, i as errorMessage, l as useListFilters, n as ListToolbar, o as fmtNumber, r as SitePicker, s as matchesFilters, t as ListState, u as useMiningPermissions } from "./listkit-pJapplLv.mjs";
import { a as TableHeader, i as TableHead, n as TableBody, o as TableRow, r as TableCell, t as Table } from "./table-C0WYWEQX.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/mining.inventory-gPZEpxep.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var CATEGORIES = [
	"stockpile",
	"consumable",
	"spare"
];
var CATEGORY_LABEL = {
	stockpile: "Stockpile",
	consumable: "Consumable",
	spare: "Spare"
};
function isLow(item) {
	return item.threshold !== null && item.threshold !== "" && Number(item.quantity) <= Number(item.threshold);
}
function InventoryPage() {
	const { isMiner } = useMiningPermissions();
	const inventory = useInventoryItems();
	const update = useUpdateInventoryItem();
	const remove = useDeleteInventoryItem();
	const [filters, setFilters] = useListFilters();
	const [adding, setAdding] = (0, import_react.useState)(false);
	const [editing, setEditing] = (0, import_react.useState)(null);
	const all = inventory.data?.results ?? [];
	const rows = all.filter((i) => matchesFilters(filters, {
		siteId: i.site,
		status: CATEGORY_LABEL[i.category] ?? i.category
	}, [
		i.name,
		i.site_name,
		i.category
	]));
	const low = all.filter(isLow);
	const stockpileTonnes = all.filter((i) => i.category === "stockpile" && /^(t|tonnes?|mt)$/i.test(i.unit)).reduce((sum, i) => sum + (Number(i.quantity) || 0), 0);
	const saveQuantity = async () => {
		if (!editing) return;
		const n = Number(editing.quantity);
		if (editing.quantity.trim() === "" || Number.isNaN(n) || n < 0) {
			toast.error("Quantity must be a number of zero or more");
			return;
		}
		try {
			await update.mutateAsync({
				id: editing.id,
				patch: { quantity: String(n) }
			});
			toast.success("Quantity updated");
			setEditing(null);
		} catch (err) {
			toast.error("Could not update the quantity", { description: errorMessage(err) });
		}
	};
	const del = async (item) => {
		if (!window.confirm(`Delete ${item.name}? This cannot be undone.`)) return;
		try {
			await remove.mutateAsync(item.id);
			toast.success("Item deleted");
		} catch (err) {
			toast.error("Could not delete the item", { description: errorMessage(err) });
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			eyebrow: "Operations",
			title: "Inventory",
			description: "Ore stockpiles, consumables and spares held at each site. Set a threshold to be warned when stock runs low.",
			actions: isMiner && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				onClick: () => setAdding(true),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }), " Add item"]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-5 grid gap-4 sm:grid-cols-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KpiCard, {
					label: "Items",
					value: all.length
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KpiCard, {
					label: "Ore on stockpile",
					value: `${fmtNumber(stockpileTonnes)} t`
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KpiCard, {
					label: "At or below threshold",
					value: low.length,
					tone: low.length ? "warning" : "success"
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListToolbar, {
			filters,
			onChange: setFilters,
			statuses: Object.values(CATEGORY_LABEL),
			placeholder: "Search item"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListState, {
			loading: inventory.isPending,
			error: inventory.error,
			empty: rows.length === 0,
			emptyTitle: "No inventory recorded",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				bodyClassName: "p-0",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "overflow-x-auto",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Item" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Site" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Category" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
							className: "text-right",
							children: "Quantity"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
							className: "text-right",
							children: "Threshold"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Updated" }),
						isMiner && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
							className: "text-right",
							children: "Action"
						})
					] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: rows.map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
							className: "font-medium",
							children: [i.name, isLow(i) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
								tone: "warning",
								className: "ml-2",
								children: "Low"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							className: "text-sm",
							children: i.site_name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							className: "text-sm",
							children: CATEGORY_LABEL[i.category] ?? i.category
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							className: "text-right tabular-nums",
							children: editing?.id === i.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								autoFocus: true,
								className: "ml-auto h-8 w-28 text-right",
								inputMode: "decimal",
								value: editing.quantity,
								"aria-label": `New quantity for ${i.name}`,
								onChange: (e) => setEditing({
									id: i.id,
									quantity: e.target.value
								}),
								onKeyDown: (e) => {
									if (e.key === "Enter") saveQuantity();
									if (e.key === "Escape") setEditing(null);
								}
							}) : `${fmtNumber(i.quantity)} ${i.unit}`
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							className: "text-right tabular-nums",
							children: i.threshold ? `${fmtNumber(i.threshold)} ${i.unit}` : "—"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							className: "text-sm",
							children: fmtDate(i.updated_at)
						}),
						isMiner && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							className: "text-right",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex justify-end gap-1",
								children: editing?.id === i.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "sm",
									disabled: update.isPending,
									onClick: saveQuantity,
									children: "Save"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "sm",
									variant: "ghost",
									onClick: () => setEditing(null),
									children: "Cancel"
								})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "sm",
									variant: "outline",
									onClick: () => setEditing({
										id: i.id,
										quantity: i.quantity
									}),
									children: "Update quantity"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "sm",
									variant: "ghost",
									onClick: () => del(i),
									"aria-label": `Delete ${i.name}`,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" })
								})] })
							})
						})
					] }, i.id)) })] })
				})
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AddItemDialog, {
			open: adding,
			onClose: () => setAdding(false)
		})
	] });
}
var BLANK = {
	site: "",
	category: "stockpile",
	name: "",
	quantity: "",
	unit: "t",
	threshold: ""
};
function AddItemDialog({ open, onClose }) {
	const create = useCreateInventoryItem();
	const [form, setForm] = (0, import_react.useState)(BLANK);
	const set = (patch) => setForm((f) => ({
		...f,
		...patch
	}));
	const submit = async () => {
		const qty = Number(form.quantity);
		if (!form.site || !form.name.trim() || !form.unit.trim()) {
			toast.error("Site, name and unit are required");
			return;
		}
		if (form.quantity.trim() === "" || Number.isNaN(qty) || qty < 0) {
			toast.error("Quantity must be a number of zero or more");
			return;
		}
		if (form.threshold.trim() !== "" && Number.isNaN(Number(form.threshold))) {
			toast.error("Threshold must be a number");
			return;
		}
		try {
			await create.mutateAsync({
				site: form.site,
				category: form.category,
				name: form.name.trim(),
				quantity: String(qty),
				unit: form.unit.trim(),
				threshold: form.threshold.trim() === "" ? null : form.threshold.trim()
			});
			toast.success("Item added");
			setForm(BLANK);
			onClose();
		} catch (err) {
			toast.error("Could not add the item", { description: errorMessage(err) });
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange: (o) => !o && onClose(),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Add an inventory item" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: "A stockpile, consumable or spare part held at a site." })] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3 sm:grid-cols-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5 sm:col-span-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "inv-site",
							children: "Site"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SitePicker, {
							id: "inv-site",
							value: form.site,
							onChange: (site) => set({ site })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "inv-category",
							children: "Category"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
							value: form.category,
							onValueChange: (category) => set({ category }),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
								id: "inv-category",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: CATEGORIES.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: c,
								children: CATEGORY_LABEL[c]
							}, c)) })]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "inv-name",
							children: "Name"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "inv-name",
							value: form.name,
							onChange: (e) => set({ name: e.target.value }),
							placeholder: "ROM ore pad A"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "inv-qty",
							children: "Quantity"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "inv-qty",
							inputMode: "decimal",
							value: form.quantity,
							onChange: (e) => set({ quantity: e.target.value })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "inv-unit",
							children: "Unit"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "inv-unit",
							value: form.unit,
							onChange: (e) => set({ unit: e.target.value }),
							placeholder: "t, litres, units"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5 sm:col-span-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "inv-threshold",
							children: "Low-stock threshold (optional)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "inv-threshold",
							inputMode: "decimal",
							value: form.threshold,
							onChange: (e) => set({ threshold: e.target.value })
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
				children: "Add item"
			})] })
		] })
	});
}
//#endregion
export { InventoryPage as component };
