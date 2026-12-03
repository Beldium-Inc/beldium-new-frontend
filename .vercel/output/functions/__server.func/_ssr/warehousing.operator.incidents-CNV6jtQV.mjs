import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Textarea } from "./textarea-kko37XEX.mjs";
import { o as useDemo, u as useWarehousingApplicationRequests } from "./store-BuE0O-XR.mjs";
import { t as AppShell } from "./app-shell-cUK8DRlo.mjs";
import { a as toneForStatus, i as StatusPill, n as Panel } from "./compliance-ui-Dowmjn2B.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/warehousing.operator.incidents-CNV6jtQV.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var CATEGORIES = [
	"safety",
	"environmental",
	"security",
	"stock_integrity"
];
var SEVERITIES = [
	"low",
	"medium",
	"high"
];
function IncidentsPage() {
	const { state, myWarehouse, myApplication, reportIncident, closeIncident, respondToRequest } = useDemo();
	const requests = useWarehousingApplicationRequests(myApplication?.id ?? null);
	const [message, setMessage] = (0, import_react.useState)({});
	const incidents = state.incidents.filter((i) => i.warehouse === myWarehouse?.id);
	const facilities = state.facilities.filter((f) => f.warehouse === myWarehouse?.id);
	const [form, setForm] = (0, import_react.useState)({
		title: "",
		category: "safety",
		severity: "medium",
		facility: facilities[0]?.id ?? "",
		occurred_on: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10),
		location: "",
		description: ""
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, {
		role: "operator",
		title: "Incidents",
		subtitle: "Report site incidents and respond to reviewer information requests",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
				title: "Report an incident",
				description: "Safety, environmental, security and stock-integrity events on site.",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-3 sm:grid-cols-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								placeholder: "Incident title",
								value: form.title,
								onChange: (e) => setForm((f) => ({
									...f,
									title: e.target.value
								}))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								placeholder: "Location (e.g. Bay A-02, Dock 3)",
								value: form.location,
								onChange: (e) => setForm((f) => ({
									...f,
									location: e.target.value
								}))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								className: "h-9 rounded-lg border border-input bg-background px-3 text-sm",
								value: form.category,
								onChange: (e) => setForm((f) => ({
									...f,
									category: e.target.value
								})),
								children: CATEGORIES.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: c,
									children: c.replace("_", " ")
								}, c))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								className: "h-9 rounded-lg border border-input bg-background px-3 text-sm",
								value: form.severity,
								onChange: (e) => setForm((f) => ({
									...f,
									severity: e.target.value
								})),
								children: SEVERITIES.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: s,
									children: s
								}, s))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								className: "h-9 rounded-lg border border-input bg-background px-3 text-sm",
								value: form.facility,
								onChange: (e) => setForm((f) => ({
									...f,
									facility: e.target.value
								})),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "",
									children: "Select facility"
								}), facilities.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: f.id,
									children: f.name
								}, f.id))]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								type: "date",
								value: form.occurred_on,
								onChange: (e) => setForm((f) => ({
									...f,
									occurred_on: e.target.value
								}))
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
						className: "mt-3",
						rows: 2,
						placeholder: "What happened?",
						value: form.description,
						onChange: (e) => setForm((f) => ({
							...f,
							description: e.target.value
						}))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						className: "mt-3",
						disabled: !form.title.trim() || !form.facility || !myWarehouse,
						onClick: () => {
							reportIncident({
								warehouse: myWarehouse.id,
								facility: form.facility,
								lot: null,
								title: form.title,
								category: form.category,
								severity: form.severity,
								occurred_on: form.occurred_on,
								location: form.location,
								description: form.description
							});
							setForm((f) => ({
								...f,
								title: "",
								location: "",
								description: ""
							}));
							toast.success("Incident reported");
						},
						children: "Report incident"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				title: "Incident register",
				className: "mt-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-3",
					children: [incidents.map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-border/70 p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-medium text-foreground",
									children: i.title
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, {
										tone: toneForStatus(i.severity),
										children: i.severity
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, {
										tone: toneForStatus(i.status),
										children: i.status.replace("_", " ")
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1 text-xs text-muted-foreground",
								children: [
									i.category.replace("_", " "),
									" · ",
									i.location || "-",
									" · ",
									i.occurred_on
								]
							}),
							i.description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm text-muted-foreground",
								children: i.description
							}),
							i.status !== "closed" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								variant: "outline",
								className: "mt-3",
								onClick: () => {
									closeIncident(i.id, "Resolved");
									toast.success(`${i.title} closed`);
								},
								children: "Close incident"
							})
						]
					}, i.id)), incidents.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "py-8 text-center text-sm text-muted-foreground",
						children: "No incidents reported."
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				title: "Information requests",
				description: "Respond with a message; the reviewer decides whether to accept it.",
				className: "mt-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-3",
					children: [(requests.data ?? []).map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-border/70 p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-medium text-foreground",
									children: r.reason
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, {
									tone: toneForStatus(r.status),
									children: r.status
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm text-muted-foreground",
								children: r.message
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1 text-xs text-muted-foreground",
								children: [
									"Due ",
									r.due_date,
									" · items: ",
									r.items.join(", ")
								]
							}),
							r.status === "open" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-3 flex flex-wrap items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									className: "h-9 flex-1 min-w-48 rounded-lg border border-input bg-background px-3 text-sm",
									placeholder: "Your response",
									value: message[r.id] ?? "",
									onChange: (e) => setMessage((prev) => ({
										...prev,
										[r.id]: e.target.value
									}))
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									className: "h-9 rounded-lg bg-link text-xs text-link-foreground hover:bg-link/90",
									onClick: () => {
										if (!message[r.id]?.trim()) {
											toast.error("Write a response first");
											return;
										}
										respondToRequest(r.id, message[r.id], []);
										toast.success("Response submitted");
									},
									children: "Respond"
								})]
							})
						]
					}, r.id)), (requests.data ?? []).length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "py-8 text-center text-sm text-muted-foreground",
						children: "No information requests."
					})]
				})
			})
		]
	});
}
//#endregion
export { IncidentsPage as component };
