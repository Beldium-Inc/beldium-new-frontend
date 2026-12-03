import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { ln as ChevronRight, un as ChevronLeft } from "../_libs/lucide-react.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { j as useMiningAudit } from "./mining-queries-CklOos_r.mjs";
import { t as Chip } from "./chips-Bi7SYxYa.mjs";
import { a as PageHeader, o as Panel } from "./primitives-7svkKvkz.mjs";
import { t as ListState, u as useMiningPermissions } from "./listkit-pJapplLv.mjs";
import { a as TableHeader, i as TableHead, n as TableBody, o as TableRow, r as TableCell, t as Table } from "./table-C0WYWEQX.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/mining.audit-DmP7ewET.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var PAGE_SIZE = 50;
/** "production_record_created" -> "Production record created". */
function humanise(action) {
	const s = action.replace(/[_.]+/g, " ").trim();
	return s ? s[0].toUpperCase() + s.slice(1) : action;
}
function AuditPage() {
	const { isRegulator } = useMiningPermissions();
	const [page, setPage] = (0, import_react.useState)(1);
	const [search, setSearch] = (0, import_react.useState)("");
	const audit = useMiningAudit({
		page,
		page_size: PAGE_SIZE,
		ordering: "-created_at"
	});
	const q = search.trim().toLowerCase();
	const rows = (audit.data?.results ?? []).filter((e) => !q || [
		e.actor,
		e.action,
		e.target,
		e.detail,
		e.role
	].some((v) => v.toLowerCase().includes(q)));
	const total = audit.data?.count ?? 0;
	const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			eyebrow: "Assurance",
			title: isRegulator ? "Audit history" : "Audit trail",
			description: "Every action taken in the mining register: who, when, what and on which record. Read only."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-4 space-y-1.5 sm:w-80",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
				htmlFor: "audit-search",
				children: "Filter this page"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
				id: "audit-search",
				value: search,
				onChange: (e) => setSearch(e.target.value),
				placeholder: "Actor, action or record"
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListState, {
			loading: audit.isPending,
			error: audit.error,
			empty: rows.length === 0,
			emptyTitle: q ? "Nothing on this page matches" : "No audit events yet",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
				bodyClassName: "p-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "overflow-x-auto",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "When" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Actor" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Role" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Action" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Record" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Detail" })
					] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: rows.map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							className: "text-xs whitespace-nowrap tabular-nums",
							children: new Date(e.created_at).toLocaleString("en-GB", {
								day: "numeric",
								month: "short",
								year: "numeric",
								hour: "2-digit",
								minute: "2-digit"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							className: "text-sm font-medium",
							children: e.actor || "System"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: e.role ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, { children: e.role }) : "—" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							className: "text-sm",
							children: humanise(e.action)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							className: "text-sm",
							children: e.target || "—"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							className: "max-w-sm text-xs text-muted-foreground",
							children: e.detail || "—"
						})
					] }, e.id)) })] })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between border-t border-border px-5 py-3 text-xs text-muted-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
						total,
						" event",
						total === 1 ? "" : "s",
						" · page ",
						page,
						" of ",
						pages
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "sm",
							variant: "outline",
							disabled: page <= 1 || audit.isFetching,
							onClick: () => setPage((p) => p - 1),
							"aria-label": "Previous page",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "size-4" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "sm",
							variant: "outline",
							disabled: page >= pages || audit.isFetching,
							onClick: () => setPage((p) => p + 1),
							"aria-label": "Next page",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "size-4" })
						})]
					})]
				})]
			})
		})
	] });
}
//#endregion
export { AuditPage as component };
