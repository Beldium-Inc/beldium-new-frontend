import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { i as TabsTrigger, n as TabsContent, r as TabsList, t as Tabs } from "./tabs-CCJRliUM.mjs";
import { A as useMiningApplications, B as useOrganisationVerification, M as useMiningCapabilities } from "./mining-queries-CklOos_r.mjs";
import { i as useStore } from "./store-klygm7QU.mjs";
import { i as StatusChip, n as RiskChip, r as ScorePill } from "./chips-Bi7SYxYa.mjs";
import { a as PageHeader, n as EmptyState, o as Panel } from "./primitives-7svkKvkz.mjs";
import { a as TableHeader, i as TableHead, n as TableBody, o as TableRow, r as TableCell, t as Table } from "./table-C0WYWEQX.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/mining.sites.index-3sc2lqb8.js
var import_jsx_runtime = require_jsx_runtime();
/**
* Sites of verified organisations only. In progress: sites still awaiting their own verification. History:
* sites whose review is finished, either verified (operational) or whose
* admission application was decided.
*/
function SitesPage() {
	const { sites: allSites } = useStore();
	const applications = useMiningApplications();
	const capabilities = useMiningCapabilities();
	const organisations = useOrganisationVerification();
	const verifiedOrgs = new Set((organisations.data?.results ?? []).filter((o) => o.verification_status === "verified").map((o) => o.id));
	const sites = capabilities.data?.audience !== "miner" ? allSites.filter((s) => verifiedOrgs.has(s.orgId)) : allSites;
	const decidedSites = new Set((applications.data?.results ?? []).filter((a) => a.site && (a.status === "approved" || a.status === "rejected")).map((a) => a.site));
	const isHistory = (s) => s.status === "Operational" || decidedSites.has(s.id);
	const history = sites.filter(isHistory);
	const inProgress = sites.filter((s) => !isHistory(s));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		title: "Mining sites",
		description: "Sites of verified mining organisations. A site is verified from its claimed application, and completed reviews move to History."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
		defaultValue: "in-progress",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsList, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsTrigger, {
				value: "in-progress",
				children: [
					"In progress (",
					inProgress.length,
					")"
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsTrigger, {
				value: "history",
				children: [
					"History (",
					history.length,
					")"
				]
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
				value: "in-progress",
				className: "mt-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteTable, {
					sites: inProgress,
					empty: "No sites of verified organisations are awaiting verification."
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
				value: "history",
				className: "mt-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteTable, {
					sites: history,
					empty: "No completed site reviews yet."
				})
			})
		]
	})] });
}
function SiteTable({ sites, empty }) {
	if (sites.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
		title: "Site register",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { title: empty })
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
		title: "Site register",
		bodyClassName: "p-0",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "overflow-x-auto",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Site" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Mineral" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Location" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Status" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Score" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Risk" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
					className: "text-right",
					children: "Action"
				})
			] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: sites.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
					className: "font-medium",
					children: [s.name, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-mono text-xs text-muted-foreground",
						children: s.code
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					className: "text-sm",
					children: s.mineral
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
					className: "text-sm",
					children: [
						s.lga,
						", ",
						s.state,
						" State"
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusChip, { value: s.status }) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScorePill, { score: s.complianceScore }) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RiskChip, { value: s.risk }) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					className: "text-right",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						size: "sm",
						variant: "outline",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/mining/sites/$siteId",
							params: { siteId: s.id },
							children: "Open"
						})
					})
				})
			] }, s.id)) })] })
		})
	}) });
}
//#endregion
export { SitesPage as component };
