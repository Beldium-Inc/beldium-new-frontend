import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as ApiError } from "./client-CU6z9Orn.mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { r as useBeldium } from "./store-CTEtNGpf.mjs";
import { t as AppShell } from "./shell-DFL8kWJu.mjs";
import { a as SectionTitle, c as Surface, i as Pill, r as PageHeader, t as EmptyState } from "./ui-DNnJ0tjK.mjs";
import { n as useAuditLog, t as ServerPager } from "./server-pager-Bq065R8D.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/quality.audit-kcGcebM0.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var RECORD_TYPES = [
	"",
	"sample",
	"verification_certificate",
	"quality_application",
	"ncr_capa",
	"users_and_roles",
	"setting",
	"audit_log"
];
function AuditPage() {
	const { canDo } = useBeldium();
	const allowed = canDo("audit_log", "read");
	const [draft, setDraft] = import_react.useState({
		outcome: "",
		record_type: ""
	});
	const [query, setQuery] = import_react.useState({ page: 1 });
	const log = useAuditLog(query, allowed);
	if (!allowed) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Surface, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
		title: "Your role does not have access to the audit log",
		hint: "Q&C, the CEO, the Technical Lead and Legal read it. Beldium Admin does not (decision 8)."
	}) });
	const apply = () => setQuery({
		...draft,
		page: 1
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			eyebrow: "Evidence",
			title: "Audit trail",
			description: "Every Q&C action is written once and never changed, including refused attempts. Reading this log is itself recorded."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Surface, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
			title: "Filter",
			hint: "At most 366 days per search."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			className: "grid gap-3 p-6 md:grid-cols-3 xl:grid-cols-6",
			onSubmit: (event) => {
				event.preventDefault();
				apply();
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
					"aria-label": "Record type",
					value: draft.record_type ?? "",
					onChange: (e) => setDraft({
						...draft,
						record_type: e.target.value
					}),
					className: "h-9 rounded-md border border-input bg-background px-3 text-sm",
					children: RECORD_TYPES.map((type) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: type,
						children: type ? type.replace(/_/g, " ") : "All records"
					}, type))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
					"aria-label": "Outcome",
					value: draft.outcome ?? "",
					onChange: (e) => setDraft({
						...draft,
						outcome: e.target.value
					}),
					className: "h-9 rounded-md border border-input bg-background px-3 text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "",
							children: "All outcomes"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "success",
							children: "Done"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "refused",
							children: "Refused"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					"aria-label": "Record id",
					placeholder: "Record id",
					value: draft.record_id ?? "",
					onChange: (e) => setDraft({
						...draft,
						record_id: e.target.value
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					"aria-label": "From",
					type: "date",
					value: draft.from ?? "",
					onChange: (e) => setDraft({
						...draft,
						from: e.target.value
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					"aria-label": "To",
					type: "date",
					value: draft.to ?? "",
					onChange: (e) => setDraft({
						...draft,
						to: e.target.value
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "submit",
					children: "Search"
				})
			]
		})] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Surface, {
			className: "mt-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
					title: "Entries",
					hint: "Newest first"
				}),
				log.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { title: "Loading…" }) : log.isError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { title: log.error instanceof ApiError ? log.error.message : "The log could not be loaded." }) : log.data.results.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { title: "No matching entries" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "divide-y divide-border",
					children: log.data.results.map((entry) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EntryRow, { entry }, entry.id))
				}),
				log.data ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ServerPager, {
					page: query.page ?? 1,
					count: log.data.count,
					hasNext: Boolean(log.data.next),
					busy: log.isFetching,
					onPage: (page) => setQuery({
						...query,
						page
					})
				}) : null
			]
		})
	] });
}
function EntryRow({ entry }) {
	const [open, setOpen] = import_react.useState(false);
	const hasChange = entry.before !== null || entry.after !== null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "px-6 py-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-start justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-semibold text-navy",
								children: entry.action
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
								tone: entry.outcome === "refused" ? "danger" : "success",
								children: entry.outcome === "refused" ? "Refused" : "Done"
							}),
							entry.actor_role_code ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
								tone: "neutral",
								children: entry.actor_role_code
							}) : null
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 text-xs text-muted-foreground",
						children: [entry.record_label || entry.record_id || entry.record_type || "No record", entry.reason ? ` · ${entry.reason}` : ""]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-right",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-medium text-navy",
						children: entry.actor_name || "System"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-muted-foreground",
						children: [
							new Date(entry.occurred_at).toLocaleString(),
							" · ",
							entry.ip_address || "no address"
						]
					})]
				})]
			}),
			hasChange ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				className: "mt-2 text-xs font-medium text-link underline",
				onClick: () => setOpen(!open),
				children: open ? "Hide change" : "Show change"
			}) : null,
			open ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-2 grid gap-2 md:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("pre", {
					className: "overflow-auto rounded-lg bg-muted p-3 text-xs",
					children: ["Before: ", JSON.stringify(entry.before, null, 2)]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("pre", {
					className: "overflow-auto rounded-lg bg-muted p-3 text-xs",
					children: ["After: ", JSON.stringify(entry.after, null, 2)]
				})]
			}) : null
		]
	});
}
var SplitComponent = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuditPage, {}) });
//#endregion
export { SplitComponent as component };
