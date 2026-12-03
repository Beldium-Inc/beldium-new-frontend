import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { Ft as FileDown } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-Dg1urBTx.mjs";
import { a as downloadMiningReport, n as MINING_REPORT_PERIODS, t as MINING_REPORT_KINDS } from "./mining-queries-CklOos_r.mjs";
import { i as useStore } from "./store-klygm7QU.mjs";
import { a as PageHeader, n as EmptyState, o as Panel } from "./primitives-7svkKvkz.mjs";
import { i as errorMessage, u as useMiningPermissions } from "./listkit-pJapplLv.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/mining.reports-BgBSq012.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/** Must match `mining.reports.ALL_REGIONS` on the server. */
var ALL_REGIONS = "All regions";
var DESCRIPTIONS = {
	national_compliance: "Sites, scores, risk bands and licence status across the register.",
	environmental_exceedances: "Every environmental reading on watch or in breach, by site.",
	inspection_programme: "Inspections booked, completed and overdue, with their results.",
	non_conformity_register: "Open and closed findings, severity, deadlines and corrective action."
};
function ReportsPage() {
	const { isMiner } = useMiningPermissions();
	const { sites } = useStore();
	const [period, setPeriod] = (0, import_react.useState)("last_quarter");
	const [scope, setScope] = (0, import_react.useState)(ALL_REGIONS);
	const [busy, setBusy] = (0, import_react.useState)(null);
	const regions = [...new Set(sites.map((s) => s.state).filter(Boolean))].sort();
	if (isMiner) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, { title: "Reports" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
		title: "Reports are compiled by the compliance desk and regulators",
		description: "Your own figures are on the Production, Compliance and Inspections pages."
	}) })] });
	const download = async (kind, label) => {
		setBusy(kind);
		try {
			const blob = await downloadMiningReport({
				kind,
				period,
				scope
			});
			const url = URL.createObjectURL(blob);
			const a = document.createElement("a");
			a.href = url;
			a.download = `${label} - ${scope} - ${period}.pdf`;
			a.click();
			window.setTimeout(() => URL.revokeObjectURL(url), 6e4);
			toast.success(`${label} downloaded`);
		} catch (err) {
			toast.error("Could not compile the report", { description: errorMessage(err) });
		} finally {
			setBusy(null);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			eyebrow: "Assurance",
			title: "Reports",
			description: "Compile a PDF from the live register. Nothing is stored; each download is built fresh."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
			title: "Report settings",
			className: "mb-5",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 sm:grid-cols-2 lg:max-w-2xl",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "rep-period",
						children: "Period"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
						value: period,
						onValueChange: (v) => setPeriod(v),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
							id: "rep-period",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: MINING_REPORT_PERIODS.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
							value: p.value,
							children: p.label
						}, p.value)) })]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "rep-scope",
						children: "Region"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
						value: scope,
						onValueChange: setScope,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
							id: "rep-scope",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
							value: ALL_REGIONS,
							children: ALL_REGIONS
						}), regions.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
							value: r,
							children: r
						}, r))] })]
					})]
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid gap-4 md:grid-cols-2",
			children: MINING_REPORT_KINDS.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				title: r.label,
				description: DESCRIPTIONS[r.kind] ?? "",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					disabled: busy !== null,
					onClick: () => download(r.kind, r.label),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileDown, { className: "size-4" }), busy === r.kind ? "Compiling…" : "Download PDF"]
				})
			}, r.kind))
		})
	] });
}
//#endregion
export { ReportsPage as component };
