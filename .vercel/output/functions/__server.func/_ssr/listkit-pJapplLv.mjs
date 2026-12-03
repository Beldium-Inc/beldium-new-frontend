import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { a as apiFetchBlob, o as apiUrl } from "./client-CU6z9Orn.mjs";
import { O as Search } from "../_libs/lucide-react.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-Dg1urBTx.mjs";
import { M as useMiningCapabilities } from "./mining-queries-CklOos_r.mjs";
import { i as useStore } from "./store-klygm7QU.mjs";
import { n as EmptyState, o as Panel } from "./primitives-7svkKvkz.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/listkit-pJapplLv.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var ALL = "__all__";
/** Site id -> display name, from the sites the caller can see. */
function useSiteNames() {
	const { sites } = useStore();
	const byId = (0, import_react.useMemo)(() => new Map(sites.map((s) => [s.id, s.name])), [sites]);
	return (siteId) => byId.get(siteId) ?? "Unknown site";
}
/**
* What the current role may do on a register page. The server enforces all of
* it again; this only decides which buttons to show.
*/
function useMiningPermissions() {
	const { role } = useStore();
	const capabilities = useMiningCapabilities();
	const isMiner = role === "miner";
	const isRegulator = role === "regulator";
	const isDesk = role === "partner";
	return {
		role,
		isDesk,
		isMiner,
		isRegulator,
		canDecide: isDesk && (capabilities.data?.can_decide ?? true)
	};
}
/** Search box, site picker and an optional status picker, held in local state. */
function useListFilters() {
	const [filters, setFilters] = (0, import_react.useState)({
		search: "",
		siteId: ALL,
		status: ALL
	});
	return [filters, (patch) => setFilters((f) => ({
		...f,
		...patch
	}))];
}
function matchesFilters(filters, row, haystack) {
	if (filters.siteId !== "__all__" && row.siteId !== filters.siteId) return false;
	if (filters.status !== "__all__" && row.status !== filters.status) return false;
	const q = filters.search.trim().toLowerCase();
	if (!q) return true;
	return haystack.some((h) => (h ?? "").toLowerCase().includes(q));
}
function ListToolbar({ filters, onChange, statuses, placeholder = "Search", showSite = true, children }) {
	const { sites } = useStore();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mb-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative sm:w-72",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					value: filters.search,
					onChange: (e) => onChange({ search: e.target.value }),
					placeholder,
					className: "pl-8",
					"aria-label": placeholder
				})]
			}),
			showSite && sites.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
				value: filters.siteId,
				onValueChange: (siteId) => onChange({ siteId }),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
					className: "sm:w-56",
					"aria-label": "Filter by site",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "All sites" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
					value: "__all__",
					children: "All sites"
				}), sites.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
					value: s.id,
					children: s.name
				}, s.id))] })]
			}),
			statuses && statuses.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
				value: filters.status,
				onValueChange: (status) => onChange({ status }),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
					className: "sm:w-48",
					"aria-label": "Filter by status",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "All statuses" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
					value: "__all__",
					children: "All statuses"
				}), statuses.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
					value: s,
					children: s
				}, s))] })]
			}),
			children && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-wrap gap-2 sm:ml-auto",
				children
			})
		]
	});
}
/** Loading and empty states every register page shares. */
function ListState({ loading, error, empty, emptyTitle, emptyDescription, children }) {
	if (loading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "py-6 text-center text-sm text-muted-foreground",
		children: "Loading…"
	}) });
	if (error) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
		title: "This list could not be loaded",
		description: error instanceof Error ? error.message : "Please refresh and try again."
	}) });
	if (empty) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
		title: emptyTitle,
		...emptyDescription ? { description: emptyDescription } : {}
	}) });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
}
/** "2026-11-10T09:30:00Z" -> "10 Nov 2026". Leaves "—" for blanks. */
function fmtDate(value) {
	if (!value) return "—";
	const t = Date.parse(value.length === 10 ? `${value}T00:00:00` : value);
	if (Number.isNaN(t)) return value;
	return new Date(t).toLocaleDateString("en-GB", {
		day: "numeric",
		month: "short",
		year: "numeric"
	});
}
function fmtNumber(value, digits = 2) {
	if (value === null || value === void 0 || value === "") return "—";
	const n = typeof value === "number" ? value : Number(value);
	if (Number.isNaN(n)) return String(value);
	return n.toLocaleString("en-GB", { maximumFractionDigits: digits });
}
/** Turn any thrown value into a message for a toast. */
function errorMessage(err) {
	return err instanceof Error ? err.message : "Please try again.";
}
/**
* Open a protected file (licence, document) in a new tab. A plain link would
* arrive without the bearer token, so fetch it as a blob first.
*/
async function openProtectedFile(path, filename) {
	const blob = await apiFetchBlob(apiUrl(path));
	const url = URL.createObjectURL(blob);
	if (!window.open(url, "_blank", "noopener")) {
		const a = document.createElement("a");
		a.href = url;
		a.download = filename ?? "document";
		a.click();
	}
	window.setTimeout(() => URL.revokeObjectURL(url), 6e4);
}
/** Choose one of the sites the caller can see. */
function SitePicker({ value, onChange, id = "site" }) {
	const { sites } = useStore();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
		value,
		onValueChange: onChange,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
			id,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Choose a site" })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: sites.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
			value: s.id,
			children: s.name
		}, s.id)) })]
	});
}
//#endregion
export { fmtDate as a, openProtectedFile as c, useSiteNames as d, errorMessage as i, useListFilters as l, ListToolbar as n, fmtNumber as o, SitePicker as r, matchesFilters as s, ListState as t, useMiningPermissions as u };
