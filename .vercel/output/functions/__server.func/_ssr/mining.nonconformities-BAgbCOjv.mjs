import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { B as Plus } from "../_libs/lucide-react.mjs";
import { i as TabsTrigger, n as TabsContent, r as TabsList, t as Tabs } from "./tabs-CCJRliUM.mjs";
import { i as useStore } from "./store-klygm7QU.mjs";
import { a as PageHeader, i as KpiCard } from "./primitives-7svkKvkz.mjs";
import { d as useSiteNames, l as useListFilters, n as ListToolbar, s as matchesFilters, t as ListState, u as useMiningPermissions } from "./listkit-pJapplLv.mjs";
import { n as NonConformityCard, t as CreateNonConformity } from "./NonConformity-CyoISuG0.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/mining.nonconformities-BAgbCOjv.js
var import_jsx_runtime = require_jsx_runtime();
var OPEN = [
	"Open",
	"In Progress",
	"Awaiting Review",
	"Escalated"
];
var SEVERITY_ORDER = {
	Critical: 0,
	Major: 1,
	Minor: 2
};
function NonConformitiesPage() {
	const { nonConformities, isLoading, error } = useStore();
	const { canDecide, isMiner } = useMiningPermissions();
	const siteName = useSiteNames();
	const [filters, setFilters] = useListFilters();
	const today = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
	const rows = nonConformities.filter((nc) => matchesFilters(filters, nc, [
		nc.ref,
		nc.title,
		nc.category,
		nc.responsiblePerson,
		siteName(nc.siteId)
	])).sort((a, b) => SEVERITY_ORDER[a.severity] - SEVERITY_ORDER[b.severity] || a.deadline.localeCompare(b.deadline));
	const open = rows.filter((nc) => OPEN.includes(nc.status));
	const awaiting = rows.filter((nc) => nc.status === "Awaiting Review");
	const closed = rows.filter((nc) => nc.status === "Closed");
	const overdue = open.filter((nc) => nc.deadline && nc.deadline < today);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			eyebrow: canDecide ? "Assurance" : "Monitoring",
			title: "Non-conformities",
			description: "Findings raised against sites, the corrective action asked for, and the evidence the miner sent back.",
			actions: canDecide && (filters.siteId !== "__all__" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreateNonConformity, {
				siteId: filters.siteId,
				trigger: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }),
					" Raise finding at ",
					siteName(filters.siteId)
				] })
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-muted-foreground",
				children: "Pick a site in the filter to raise a finding."
			}))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KpiCard, {
					label: "Open",
					value: open.length,
					tone: "warning"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KpiCard, {
					label: "Overdue",
					value: overdue.length,
					tone: "danger"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KpiCard, {
					label: "Awaiting review",
					value: awaiting.length
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KpiCard, {
					label: "Closed",
					value: closed.length,
					tone: "success"
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListToolbar, {
			filters,
			onChange: setFilters,
			statuses: [...OPEN, "Closed"],
			placeholder: "Search reference, title or person"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
			defaultValue: canDecide && awaiting.length > 0 ? "awaiting" : "open",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsList, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsTrigger, {
					value: "open",
					children: [
						"Open (",
						open.length,
						")"
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsTrigger, {
					value: "awaiting",
					children: [
						"Awaiting review (",
						awaiting.length,
						")"
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsTrigger, {
					value: "closed",
					children: [
						"Closed (",
						closed.length,
						")"
					]
				})
			] }), [
				[
					"open",
					open,
					"No open findings"
				],
				[
					"awaiting",
					awaiting,
					"No corrective action is waiting for review"
				],
				[
					"closed",
					closed,
					"No closed findings yet"
				]
			].map(([key, list, empty]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
				value: key,
				className: "mt-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListState, {
					loading: isLoading,
					error,
					empty: list.length === 0,
					emptyTitle: empty,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-4",
						children: list.map((nc) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NonConformityCard, {
							nc,
							canDecide,
							canRespond: isMiner
						}, nc.id))
					})
				})
			}, key))]
		})
	] });
}
//#endregion
export { NonConformitiesPage as component };
