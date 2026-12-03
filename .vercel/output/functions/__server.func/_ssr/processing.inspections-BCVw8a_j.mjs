import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { Zt as ClipboardCheck, _n as CalendarClock, c as UserCheck, tt as MapPin } from "../_libs/lucide-react.mjs";
import { _ as useAppState, a as Panel, c as RegisterState, g as statusTone, i as PageHeader, o as PanelHeader, s as Pill, t as ActionDialog } from "./store-CaqYDyqU.mjs";
import { t as Route } from "./processing.inspections-CpNzLMGi.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/processing.inspections-BCVw8a_j.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var CHECKLIST = [
	"Gate control, visitor register and site induction",
	"Weighbridge calibration seal and ticket sequence",
	"Reagent store bunding and secondary containment",
	"Effluent sump, sampling point and discharge route",
	"PPE issuance and worker interview sample",
	"Beldium Batch ID reconciliation for last 3 production runs",
	"Waste manifest cross-check against handler receipts"
];
function InspectionsPage() {
	const { inspections, updateInspection, capabilities, isLoading, error } = useAppState();
	const [dialog, setDialog] = import_react.useState(null);
	const readOnly = !capabilities?.can_decide;
	const { ref } = Route.useSearch();
	const [selected, setSelected] = import_react.useState(ref ?? "");
	import_react.useEffect(() => {
		if (ref) setSelected(ref);
	}, [ref]);
	const active = inspections.find((i) => i.id === selected) ?? inspections[0];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			eyebrow: readOnly ? "Regulatory oversight" : "Compliance operations",
			title: readOnly ? "National inspection queue" : "Inspection queue",
			description: readOnly ? "Visibility of scheduled, requested and completed inspections. Scheduling and assignment are performed by the compliance partner." : "Site visits flagged from application review, plus routine and follow-up inspections."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-6 xl:grid-cols-[1.1fr_1fr]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelHeader, {
				title: "Inspections",
				subtitle: `${inspections.length} records`,
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipboardCheck, { className: "size-4" })
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "divide-y divide-border",
				children: [inspections.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RegisterState, {
					isLoading,
					error,
					empty: {
						title: "No inspections scheduled",
						body: "Inspections appear here once the desk requests or schedules a site visit."
					}
				}) : null, inspections.map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					onClick: () => setSelected(i.id),
					className: cn("flex w-full flex-wrap items-center gap-2 px-5 py-4 text-left hover:bg-accent/60", active?.id === i.id && "bg-accent"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 flex-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-medium",
								children: i.facility
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[11px] text-muted-foreground",
								children: [
									i.id,
									" · ",
									i.company
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1 flex flex-wrap items-center gap-2 text-[11px] text-muted-foreground",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex items-center gap-1",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "size-3" }),
											" ",
											i.state,
											" State"
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex items-center gap-1",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarClock, { className: "size-3" }),
											" ",
											i.scheduled
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex items-center gap-1",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, { className: "size-3" }),
											" ",
											i.inspector
										]
									})
								]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col items-end gap-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
							tone: statusTone(i.status),
							children: i.status
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
							tone: "neutral",
							children: i.type
						})]
					})]
				}, i.id))]
			})] }), active ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelHeader, {
						title: `${active.id}: inspection brief`,
						subtitle: `${active.facility} · ${active.company}`,
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipboardCheck, { className: "size-4" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-3 px-5 py-4 text-xs sm:grid-cols-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info$1, {
								k: "Inspection type",
								v: active.type
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info$1, {
								k: "Status",
								v: active.status
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info$1, {
								k: "Scheduled",
								v: active.scheduled
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info$1, {
								k: "Assigned inspector",
								v: active.inspector
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info$1, {
								k: "State",
								v: `${active.state} State`
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info$1, {
								k: "Linked application",
								v: active.applicationId || "Not linked"
							})
						]
					}),
					active.outcome ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mx-5 mb-4 rounded-xl border border-success bg-success/40 px-3 py-2 text-xs text-success-foreground",
						children: ["Outcome: ", active.outcome]
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap gap-2 border-t border-border px-5 py-4",
						children: [active.applicationId ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/processing/applications/$id",
							params: { id: active.applicationId },
							className: "rounded-xl border border-border px-3 py-2 text-xs font-medium hover:bg-accent",
							children: "Open application"
						}) : null, !readOnly ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								disabled: active.status === "Completed",
								onClick: () => setDialog("inspector"),
								className: "rounded-xl border border-border px-3 py-2 text-xs font-medium hover:bg-accent disabled:opacity-40",
								children: "Assign inspector"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								disabled: active.status === "Completed",
								onClick: () => setDialog("schedule"),
								className: "rounded-xl bg-primary px-3 py-2 text-xs font-medium text-primary-foreground disabled:opacity-40",
								children: "Confirm schedule"
							}),
							active.status !== "Completed" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setDialog("outcome"),
								className: "rounded-xl border border-border px-3 py-2 text-xs font-medium hover:bg-accent",
								children: "Mark completed"
							}) : null
						] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-muted-foreground",
							children: "Oversight role: scheduling actions unavailable."
						})]
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelHeader, {
					title: "Site inspection checklist",
					subtitle: "Standard processing protocol"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "divide-y divide-border",
					children: CHECKLIST.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex items-start gap-3 px-5 py-3 text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "mt-1 size-3.5 shrink-0 rounded border border-border" }), c]
					}, c))
				})] })]
			}) : null]
		}),
		dialog === "inspector" && active ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActionDialog, {
			title: "Assign inspector",
			description: `${active.id} · ${active.facility}`,
			label: "Inspector",
			placeholder: "Eng. Musa Ibrahim",
			initial: active.inspector === "Unassigned" ? "" : active.inspector,
			onConfirm: (value) => updateInspection(active.id, { inspector_name: value }),
			onClose: () => setDialog(null)
		}) : null,
		dialog === "schedule" && active ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActionDialog, {
			title: "Confirm the inspection date",
			description: "Naming a date turns a request into a booking.",
			label: "Scheduled for",
			type: "date",
			initial: active.scheduled === "To be confirmed" ? "" : active.scheduled,
			confirmLabel: "Confirm",
			onConfirm: (value) => updateInspection(active.id, {
				scheduled_for: value || null,
				status: value ? "Scheduled" : "Requested"
			}),
			onClose: () => setDialog(null)
		}) : null,
		dialog === "outcome" && active ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActionDialog, {
			title: "Record the outcome",
			description: `${active.id} · ${active.facility}`,
			label: "What did the visit find?",
			placeholder: "2 minor findings: dust suppression, signage",
			confirmLabel: "Mark completed",
			onConfirm: (value) => updateInspection(active.id, {
				status: "Completed",
				outcome: value
			}),
			onClose: () => setDialog(null)
		}) : null
	] });
}
function Info$1({ k, v }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-xl bg-muted/60 px-3 py-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-[10px] tracking-wide text-muted-foreground uppercase",
			children: k
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-0.5 font-medium",
			children: v
		})]
	});
}
//#endregion
export { InspectionsPage as component };
