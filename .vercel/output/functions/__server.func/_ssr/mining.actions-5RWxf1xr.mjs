import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { t as Textarea } from "./textarea-kko37XEX.mjs";
import { a as DialogHeader, i as DialogFooter, n as DialogContent, o as DialogTitle, r as DialogDescription, t as Dialog } from "./dialog-DIo89e4g.mjs";
import { n as daysUntil, t as ExpiryBadge } from "./expiry-badge-Q9EkiL1S.mjs";
import { i as useStore } from "./store-klygm7QU.mjs";
import { i as StatusChip, t as Chip } from "./chips-Bi7SYxYa.mjs";
import { a as PageHeader, i as KpiCard, o as Panel } from "./primitives-7svkKvkz.mjs";
import { d as useSiteNames, i as errorMessage, t as ListState } from "./listkit-pJapplLv.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/mining.actions-5RWxf1xr.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/**
* One to-do list for the miner, built from three registers the store already
* loads: open information requests, findings that need corrective action, and
* licences inside the 90-day window. Soonest due first.
*/
function ActionsPage() {
	const { infoRequests, nonConformities, licences, isLoading, error } = useStore();
	const siteName = useSiteNames();
	const [responding, setResponding] = (0, import_react.useState)(null);
	const items = [
		...infoRequests.filter((r) => r.status === "Open").map((r) => ({
			id: `ir-${r.id}`,
			kind: "Information request",
			title: r.subject,
			detail: r.details,
			siteId: r.siteId,
			due: r.dueBy || null,
			priority: r.priority,
			open: () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				size: "sm",
				onClick: () => setResponding(r),
				children: "Respond"
			})
		})),
		...nonConformities.filter((nc) => nc.status === "Open" || nc.status === "In Progress" || nc.status === "Escalated").map((nc) => ({
			id: `nc-${nc.id}`,
			kind: "Non-conformity",
			title: `${nc.ref} · ${nc.title}`,
			detail: nc.requiredAction,
			siteId: nc.siteId,
			due: nc.deadline || null,
			priority: nc.severity,
			open: () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				asChild: true,
				size: "sm",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/mining/nonconformities",
					children: "Submit evidence"
				})
			})
		})),
		...licences.filter((l) => {
			const d = daysUntil(l.expiry);
			return d !== null && d <= 90;
		}).map((l) => ({
			id: `lic-${l.id}`,
			kind: "Licence",
			title: `Renew ${l.type} ${l.number}`,
			detail: `Issued by ${l.authority || "the authority"}. Upload the renewed licence before it lapses.`,
			siteId: l.siteId,
			due: l.expiry || null,
			priority: l.status,
			open: () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				asChild: true,
				size: "sm",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/mining/documents",
					children: "Upload renewal"
				})
			})
		}))
	].sort((a, b) => (a.due ?? "9999").localeCompare(b.due ?? "9999"));
	const overdue = items.filter((i) => {
		const d = daysUntil(i.due);
		return d !== null && d < 0;
	}).length;
	const count = (kind) => items.filter((i) => i.kind === kind).length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			eyebrow: "Compliance",
			title: "Action required",
			description: "Everything waiting on you, soonest due first."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KpiCard, {
					label: "Overdue",
					value: overdue,
					tone: overdue ? "danger" : "success"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KpiCard, {
					label: "Information requests",
					value: count("Information request"),
					tone: "warning"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KpiCard, {
					label: "Findings to fix",
					value: count("Non-conformity"),
					tone: "warning"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KpiCard, {
					label: "Licences to renew",
					value: count("Licence")
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListState, {
			loading: isLoading,
			error,
			empty: items.length === 0,
			emptyTitle: "Nothing needs you right now",
			emptyDescription: "New requests from the compliance desk will appear here.",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				bodyClassName: "p-0",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "divide-y divide-border",
					children: items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0 flex-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
											tone: "info",
											children: item.kind
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusChip, { value: item.priority }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs text-muted-foreground",
											children: siteName(item.siteId)
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1.5 text-sm font-semibold",
									children: item.title
								}),
								item.detail && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-0.5 line-clamp-2 text-xs text-muted-foreground",
									children: item.detail
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3 sm:shrink-0",
							children: [item.due && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExpiryBadge, {
								date: item.due,
								mode: item.kind === "Licence" ? "expiry" : "due"
							}), item.open()]
						})]
					}, item.id))
				})
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RespondDialog, {
			request: responding,
			onClose: () => setResponding(null)
		})
	] });
}
function RespondDialog({ request, onClose }) {
	const { respondToInfoRequest } = useStore();
	const [message, setMessage] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const submit = async () => {
		if (!request) return;
		if (!message.trim()) {
			toast.error("Write your response");
			return;
		}
		setBusy(true);
		try {
			await respondToInfoRequest(request.id, message.trim(), []);
			toast.success("Response sent to the compliance desk");
			setMessage("");
			onClose();
		} catch (err) {
			toast.error("Could not send the response", { description: errorMessage(err) });
		} finally {
			setBusy(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open: request !== null,
		onOpenChange: (o) => !o && onClose(),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: request?.subject }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: request?.details || "The compliance desk asked for more information." })] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-1.5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "ir-response",
						children: "Your response"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
						id: "ir-response",
						rows: 5,
						value: message,
						onChange: (e) => setMessage(e.target.value)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: "To send a document, upload it on the site page under the section the request is about, or on Licences & documents."
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, { children: [request && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				asChild: true,
				variant: "outline",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/mining/sites/$siteId",
					params: { siteId: request.siteId },
					children: "Open site"
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				disabled: busy,
				onClick: submit,
				children: "Send response"
			})] })
		] })
	});
}
//#endregion
export { ActionsPage as component };
