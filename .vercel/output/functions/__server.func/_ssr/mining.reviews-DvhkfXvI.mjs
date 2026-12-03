import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { i as TabsTrigger, n as TabsContent, r as TabsList, t as Tabs } from "./tabs-CCJRliUM.mjs";
import { t as ExpiryBadge } from "./expiry-badge-Q9EkiL1S.mjs";
import { i as useStore } from "./store-klygm7QU.mjs";
import { i as StatusChip } from "./chips-Bi7SYxYa.mjs";
import { a as PageHeader, o as Panel } from "./primitives-7svkKvkz.mjs";
import { a as fmtDate, d as useSiteNames, i as errorMessage, l as useListFilters, n as ListToolbar, s as matchesFilters, t as ListState, u as useMiningPermissions } from "./listkit-pJapplLv.mjs";
import { a as TableHeader, i as TableHead, n as TableBody, o as TableRow, r as TableCell, t as Table } from "./table-C0WYWEQX.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/mining.reviews-DvhkfXvI.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var PRIORITY_ORDER = {
	High: 0,
	Normal: 1,
	Low: 2
};
function ReviewsPage() {
	const { reviews, isLoading, error } = useStore();
	const siteName = useSiteNames();
	const [filters, setFilters] = useListFilters();
	const filtered = reviews.filter((r) => matchesFilters(filters, r, [
		r.subject,
		r.type,
		siteName(r.siteId),
		r.assignedTo
	]));
	const byDue = (a, b) => (a.due || "9999").localeCompare(b.due || "9999") || PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority];
	const open = filtered.filter((r) => r.status !== "Completed").sort(byDue);
	const done = filtered.filter((r) => r.status === "Completed");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			eyebrow: "Review",
			title: "Pending reviews",
			description: "Site submissions waiting for the compliance desk, oldest due date first."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListToolbar, {
			filters,
			onChange: setFilters,
			placeholder: "Search subject, type or site"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
			defaultValue: "open",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsList, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsTrigger, {
					value: "open",
					children: [
						"Open (",
						open.length,
						")"
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsTrigger, {
					value: "done",
					children: [
						"Completed (",
						done.length,
						")"
					]
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
					value: "open",
					className: "mt-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListState, {
						loading: isLoading,
						error,
						empty: open.length === 0,
						emptyTitle: "No reviews waiting",
						emptyDescription: "New site submissions appear here when the desk queues them.",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReviewTable, { rows: open })
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
					value: "done",
					className: "mt-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListState, {
						loading: isLoading,
						empty: done.length === 0,
						emptyTitle: "No completed reviews yet",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReviewTable, { rows: done })
					})
				})
			]
		})
	] });
}
function ReviewTable({ rows }) {
	const { startReview, completeReview } = useStore();
	const { canDecide } = useMiningPermissions();
	const siteName = useSiteNames();
	const [busy, setBusy] = (0, import_react.useState)(null);
	const act = async (id, fn, done) => {
		setBusy(id);
		try {
			await fn(id);
			toast.success(done);
		} catch (err) {
			toast.error("Could not update the review", { description: errorMessage(err) });
		} finally {
			setBusy(null);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
		bodyClassName: "p-0",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "overflow-x-auto",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Subject" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Site" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Priority" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Submitted" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Due" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Status" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Assigned to" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
					className: "text-right",
					children: "Action"
				})
			] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: rows.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
					className: "font-medium",
					children: [r.subject, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: r.type
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					className: "text-sm",
					children: siteName(r.siteId)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusChip, { value: r.priority }) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					className: "text-sm",
					children: fmtDate(r.submitted)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: r.status === "Completed" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-sm",
					children: fmtDate(r.due)
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExpiryBadge, {
					date: r.due || null,
					compact: true,
					mode: "due"
				}) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusChip, { value: r.status }) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					className: "text-sm",
					children: r.assignedTo || "Unassigned"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					className: "text-right",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex justify-end gap-2",
						children: [
							canDecide && r.status === "Queued" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								disabled: busy === r.id,
								onClick: () => act(r.id, startReview, "Review started"),
								children: "Start"
							}),
							canDecide && r.status === "In Progress" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								disabled: busy === r.id,
								onClick: () => act(r.id, completeReview, "Review completed"),
								children: "Complete"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								size: "sm",
								variant: "outline",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/mining/sites/$siteId",
									params: { siteId: r.siteId },
									children: "Open site"
								})
							})
						]
					})
				})
			] }, r.id)) })] })
		})
	});
}
//#endregion
export { ReviewsPage as component };
