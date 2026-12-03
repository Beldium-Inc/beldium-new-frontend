import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { Tt as FlaskConical } from "../_libs/lucide-react.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { a as DialogHeader, i as DialogFooter, n as DialogContent, o as DialogTitle, r as DialogDescription, t as Dialog } from "./dialog-DIo89e4g.mjs";
import { R as useMiningSamples, b as useCreateSample, it as useUpdateSample } from "./mining-queries-CklOos_r.mjs";
import { i as StatusChip } from "./chips-Bi7SYxYa.mjs";
import { a as PageHeader, o as Panel } from "./primitives-7svkKvkz.mjs";
import { a as fmtDate, i as errorMessage, l as useListFilters, n as ListToolbar, o as fmtNumber, r as SitePicker, s as matchesFilters, t as ListState, u as useMiningPermissions } from "./listkit-pJapplLv.mjs";
import { a as TableHeader, i as TableHead, n as TableBody, o as TableRow, r as TableCell, t as Table } from "./table-C0WYWEQX.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/mining.sampling-CUZPqC9V.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var STATUS_LABEL = {
	pending: "Pending",
	verified: "Verified",
	disputed: "Disputed"
};
function SamplingPage() {
	const { canDecide, isMiner } = useMiningPermissions();
	const samples = useMiningSamples();
	const update = useUpdateSample();
	const [filters, setFilters] = useListFilters();
	const [recording, setRecording] = (0, import_react.useState)(false);
	const rows = (samples.data?.results ?? []).filter((s) => matchesFilters(filters, {
		siteId: s.site,
		status: STATUS_LABEL[s.status]
	}, [
		s.reference,
		s.site_name,
		s.lab,
		s.certificate
	])).sort((a, b) => b.collected_on.localeCompare(a.collected_on));
	const setStatus = async (s, status) => {
		try {
			await update.mutateAsync({
				id: s.id,
				patch: { status }
			});
			toast.success(`Sample ${s.reference} marked ${STATUS_LABEL[status].toLowerCase()}`);
		} catch (err) {
			toast.error("Could not update the sample", { description: errorMessage(err) });
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			eyebrow: isMiner ? "Operations" : "Field",
			title: "Sampling & quality",
			description: "Samples taken at each site, the laboratory that tested them and the assay results. Certified testing runs in Quality & Control.",
			actions: isMiner && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				onClick: () => setRecording(true),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlaskConical, { className: "size-4" }), " Record sample"]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListToolbar, {
			filters,
			onChange: setFilters,
			statuses: Object.values(STATUS_LABEL),
			placeholder: "Search reference, lab or certificate"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListState, {
			loading: samples.isPending,
			error: samples.error,
			empty: rows.length === 0,
			emptyTitle: "No samples recorded",
			emptyDescription: isMiner ? "Record a sample after it is taken at the site." : void 0,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				bodyClassName: "p-0",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "overflow-x-auto",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Reference" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Site" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Collected" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Laboratory" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
							className: "text-right",
							children: "Li₂O %"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
							className: "text-right",
							children: "Fe₂O₃ %"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
							className: "text-right",
							children: "Moisture %"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Status" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
							className: "text-right",
							children: "Action"
						})
					] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: rows.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
							className: "font-mono text-xs",
							children: [s.reference, s.certificate && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-muted-foreground",
								children: ["Cert ", s.certificate]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							className: "text-sm font-medium",
							children: s.site_name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							className: "text-sm",
							children: fmtDate(s.collected_on)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
							className: "text-sm",
							children: [s.lab || "—", s.method && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground",
								children: s.method
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							className: "text-right tabular-nums",
							children: fmtNumber(s.li2o_percent)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							className: "text-right tabular-nums",
							children: fmtNumber(s.fe2o3_percent)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							className: "text-right tabular-nums",
							children: fmtNumber(s.moisture_percent)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusChip, { value: STATUS_LABEL[s.status] }) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							className: "text-right",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-end gap-2",
								children: [
									canDecide && s.status !== "verified" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "sm",
										disabled: update.isPending,
										onClick: () => setStatus(s, "verified"),
										children: "Verify"
									}),
									canDecide && s.status === "pending" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "sm",
										variant: "outline",
										disabled: update.isPending,
										onClick: () => setStatus(s, "disputed"),
										children: "Dispute"
									}),
									isMiner && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										asChild: true,
										size: "sm",
										variant: "ghost",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
											to: "/mining/sites/$siteId",
											params: { siteId: s.site },
											children: "Site"
										})
									})
								]
							})
						})
					] }, s.id)) })] })
				})
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RecordSampleDialog, {
			open: recording,
			onClose: () => setRecording(false)
		})
	] });
}
var BLANK = {
	site: "",
	collected_on: "",
	lab: "",
	method: "",
	li2o: "",
	fe2o3: "",
	moisture: "",
	custody: ""
};
function RecordSampleDialog({ open, onClose }) {
	const create = useCreateSample();
	const [form, setForm] = (0, import_react.useState)(BLANK);
	const set = (patch) => setForm((f) => ({
		...f,
		...patch
	}));
	const pct = (v) => v.trim() === "" ? null : Number(v);
	const submit = async () => {
		if (!form.site || !form.collected_on) {
			toast.error("Choose the site and the date the sample was taken");
			return;
		}
		const values = [
			pct(form.li2o),
			pct(form.fe2o3),
			pct(form.moisture)
		];
		if (values.some((v) => v !== null && (Number.isNaN(v) || v < 0 || v > 100))) {
			toast.error("Percentages must be numbers between 0 and 100");
			return;
		}
		try {
			await create.mutateAsync({
				site: form.site,
				collected_on: form.collected_on,
				lab: form.lab.trim(),
				method: form.method.trim(),
				li2o_percent: values[0] ?? null,
				fe2o3_percent: values[1] ?? null,
				moisture_percent: values[2] ?? null,
				chain_of_custody: form.custody.trim()
			});
			toast.success("Sample recorded");
			setForm(BLANK);
			onClose();
		} catch (err) {
			toast.error("Could not record the sample", { description: errorMessage(err) });
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange: (o) => !o && onClose(),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Record a sample" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: "Leave assay values blank until the laboratory reports them." })] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3 sm:grid-cols-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5 sm:col-span-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "smp-site",
							children: "Site"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SitePicker, {
							id: "smp-site",
							value: form.site,
							onChange: (site) => set({ site })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "smp-date",
							children: "Collected on"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "smp-date",
							type: "date",
							value: form.collected_on,
							onChange: (e) => set({ collected_on: e.target.value })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "smp-lab",
							children: "Laboratory"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "smp-lab",
							value: form.lab,
							onChange: (e) => set({ lab: e.target.value })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5 sm:col-span-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "smp-method",
							children: "Method"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "smp-method",
							value: form.method,
							onChange: (e) => set({ method: e.target.value }),
							placeholder: "Channel sampling, ICP-OES"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "smp-li2o",
							children: "Li₂O %"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "smp-li2o",
							inputMode: "decimal",
							value: form.li2o,
							onChange: (e) => set({ li2o: e.target.value })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "smp-fe2o3",
							children: "Fe₂O₃ %"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "smp-fe2o3",
							inputMode: "decimal",
							value: form.fe2o3,
							onChange: (e) => set({ fe2o3: e.target.value })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "smp-moisture",
							children: "Moisture %"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "smp-moisture",
							inputMode: "decimal",
							value: form.moisture,
							onChange: (e) => set({ moisture: e.target.value })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5 sm:col-span-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "smp-custody",
							children: "Chain of custody"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "smp-custody",
							value: form.custody,
							onChange: (e) => set({ custody: e.target.value }),
							placeholder: "Who took it and who holds it now"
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
				children: "Record sample"
			})] })
		] })
	});
}
//#endregion
export { SamplingPage as component };
