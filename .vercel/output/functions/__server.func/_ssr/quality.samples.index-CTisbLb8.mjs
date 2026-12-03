import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { S as useNavigate, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { W as PackagePlus } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { i as useBuyerSpecList, r as useBeldium } from "./store-CTEtNGpf.mjs";
import { t as AppShell } from "./shell-DFL8kWJu.mjs";
import { a as SectionTitle, c as Surface, i as Pill, o as Stat, r as PageHeader, s as StatusPill, t as EmptyState } from "./ui-DNnJ0tjK.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/quality.samples.index-CTisbLb8.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function SamplesPage() {
	const { state, role, registerSample } = useBeldium();
	const buyerSpecs = useBuyerSpecList();
	const navigate = useNavigate();
	const [open, setOpen] = import_react.useState(false);
	const [form, setForm] = import_react.useState({
		material: "Cassiterite concentrate",
		lot: "",
		mineSite: "",
		origin: "",
		massKg: "",
		buyerSpecId: ""
	});
	import_react.useEffect(() => {
		if (!form.buyerSpecId && buyerSpecs.length > 0) setForm((f) => ({
			...f,
			buyerSpecId: buyerSpecs[0].id
		}));
	}, [buyerSpecs]);
	const canRegister = role === "miner" || role === "operator";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			eyebrow: "Traceability",
			title: "Samples & chain of custody",
			description: "A Beldium sample is only as trustworthy as the seal history behind it. Every handover is timestamped, attributed and hashed.",
			actions: canRegister ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => setOpen((v) => !v),
				className: "inline-flex items-center gap-2 rounded-xl bg-navy px-4 py-2.5 text-sm font-semibold text-navy-foreground hover:bg-navy/90",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PackagePlus, { className: "size-4" }), " Register sample"]
			}) : null
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-4 sm:grid-cols-2 xl:grid-cols-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Total samples",
					value: state.samples.length
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "In transit",
					value: state.samples.filter((s) => s.status === "in_transit").length,
					sub: "custody open"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Under test",
					value: state.samples.filter((s) => s.status === "testing").length,
					tone: "pale"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Certified",
					value: state.samples.filter((s) => s.status === "certified").length,
					sub: "buyer-ready"
				})
			]
		}),
		open && canRegister ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Surface, {
			className: "mt-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
					title: "Register a new sample",
					hint: "Creates the first custody event and seals the lot"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-4 px-6 py-5 sm:grid-cols-2 lg:grid-cols-3",
					children: [
						[
							[
								"Lot reference",
								"lot",
								"e.g. KRM-LOT-1200"
							],
							[
								"Mine site",
								"mineSite",
								""
							],
							[
								"Origin",
								"origin",
								""
							],
							[
								"Mass (kg)",
								"massKg",
								""
							]
						].map(([label, key, ph]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-medium tracking-wide text-muted-foreground uppercase",
								children: label
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: form[key],
								placeholder: ph,
								onChange: (e) => setForm({
									...form,
									[key]: e.target.value
								}),
								className: "mt-1.5 w-full rounded-xl border border-border bg-background px-3 py-2 text-sm outline-none focus:border-link"
							})]
						}, key)),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-medium tracking-wide text-muted-foreground uppercase",
								children: "Material"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: form.material,
								onChange: (e) => setForm({
									...form,
									material: e.target.value
								}),
								className: "mt-1.5 w-full rounded-xl border border-border bg-background px-3 py-2 text-sm outline-none focus:border-link",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Cassiterite concentrate" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Coltan concentrate" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Gold doré" })
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-medium tracking-wide text-muted-foreground uppercase",
								children: "Buyer specification"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: form.buyerSpecId,
								onChange: (e) => setForm({
									...form,
									buyerSpecId: e.target.value
								}),
								className: "mt-1.5 w-full rounded-xl border border-border bg-background px-3 py-2 text-sm outline-none focus:border-link",
								children: [buyerSpecs.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "",
									children: "No buyer specifications available"
								}) : null, buyerSpecs.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: s.id,
									children: s.name
								}, s.id))]
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex gap-2 px-6 pb-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: async () => {
							if (!form.lot.trim()) {
								toast.error("A lot reference is required");
								return;
							}
							if (!form.buyerSpecId) {
								toast.error("Choose a buyer specification first");
								return;
							}
							const id = await registerSample({
								material: form.material,
								lot: form.lot,
								mineSite: form.mineSite,
								origin: form.origin,
								massKg: Number(form.massKg) || 0,
								buyerSpecId: form.buyerSpecId
							});
							if (!id) return;
							toast.success("Sample registered and sealed");
							setOpen(false);
							navigate({
								to: "/quality/samples/$id",
								params: { id }
							});
						},
						className: "rounded-xl bg-navy px-4 py-2.5 text-sm font-semibold text-navy-foreground hover:bg-navy/90",
						children: "Seal & register"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setOpen(false),
						className: "rounded-xl border border-border px-4 py-2.5 text-sm font-medium text-muted-foreground",
						children: "Cancel"
					})]
				})
			]
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Surface, {
			className: "mt-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
				title: "Sample register",
				hint: "Click a sample for custody, tests and review"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "divide-y divide-border",
				children: state.samples.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { title: "No samples registered yet" }) : state.samples.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/quality/samples/$id",
					params: { id: s.id },
					className: "grid gap-2 px-6 py-4 transition hover:bg-accent/50 lg:grid-cols-12 lg:items-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lg:col-span-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-display text-sm font-semibold text-navy",
								children: s.ref
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-muted-foreground",
								children: [
									s.material,
									" · lot ",
									s.lot,
									" · ",
									s.massKg,
									" kg"
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground lg:col-span-3",
							children: s.origin
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground lg:col-span-2",
							children: s.partnerOrg
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "lg:col-span-1",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Pill, {
								tone: "info",
								children: [s.custody.length, " events"]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "lg:col-span-2 lg:text-right",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, { value: s.status })
						})
					]
				}, s.id))
			})]
		})
	] });
}
var SplitComponent = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SamplesPage, {}) });
//#endregion
export { SplitComponent as component };
