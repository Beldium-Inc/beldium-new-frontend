import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { n as EXPORT_DOMAIN_LABELS, u as useStore } from "./store-uSGHYJwz.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { t as AppShell } from "./AppShell-CRLYGzcs.mjs";
import { a as Panel, o as Pill, r as DocStatusPill } from "./ui-kit-CtS9WLHF.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/export.documents-w6gzpJ3_.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var FILTERS = [
	"all",
	"pending",
	"verified",
	"rejected",
	"expiring"
];
function DocumentsPage() {
	const { state, user } = useStore();
	const [q, setQ] = import_react.useState("");
	const [filter, setFilter] = import_react.useState("all");
	const rows = (user?.role === "exporter" ? state.documents.filter((d) => d.application === state.applications.find((a) => a.exporter === user.exporterId)?.id) : state.documents).filter((d) => `${d.title} ${d.issuer} ${d.reference}`.toLowerCase().includes(q.toLowerCase())).filter((d) => {
		if (filter === "all") return true;
		if (filter === "expiring") return d.validity === "expiring";
		if (filter === "verified") return d.status === "verified";
		if (filter === "rejected") return d.status === "rejected";
		return d.status === "pending";
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		title: "Documents",
		subtitle: `${rows.length} document records`,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
			bodyClassName: "p-0",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center gap-2 border-b border-border px-5 py-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					value: q,
					onChange: (e) => setQ(e.target.value),
					placeholder: "Search documents, issuers or references",
					className: "h-9 max-w-sm"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap gap-1.5",
					children: FILTERS.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => setFilter(f),
						className: cn("rounded-full border px-3 py-1 text-xs font-medium capitalize transition-colors", filter === f ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground"),
						children: f
					}, f))
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "divide-y divide-border",
				children: [rows.map((d) => {
					const application = state.applications.find((a) => a.id === d.application);
					const exporter = state.exporters.find((e) => e.id === application?.exporter);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/export/exporters/$id",
						params: { id: exporter?.id ?? "" },
						className: "flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 hover:bg-secondary/60",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm font-medium",
										children: d.title
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DocStatusPill, { status: d.status }),
									d.validity === "expiring" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Pill, {
										tone: "warning",
										children: ["Expires ", d.expires_on]
									}),
									d.validity === "expired" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Pill, {
										tone: "danger",
										children: ["Expired ", d.expires_on]
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-muted-foreground",
								children: [
									exporter?.name,
									" · ",
									EXPORT_DOMAIN_LABELS[d.domain],
									" · ",
									d.issuer || "-",
									" · ref",
									" ",
									d.reference || "-"
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-muted-foreground",
							children: ["Issued ", d.issued_on ?? "-"]
						})]
					}, d.id);
				}), rows.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "px-5 py-10 text-center text-sm text-muted-foreground",
					children: "No documents match."
				})]
			})]
		})
	});
}
//#endregion
export { DocumentsPage as component };
