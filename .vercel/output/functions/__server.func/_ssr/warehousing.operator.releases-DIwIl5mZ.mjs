import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { a as TableHeader, i as TableHead, n as TableBody, o as TableRow, r as TableCell, t as Table } from "./table-C0WYWEQX.mjs";
import { o as useDemo } from "./store-BuE0O-XR.mjs";
import { t as AppShell } from "./app-shell-cUK8DRlo.mjs";
import { a as toneForStatus, i as StatusPill, n as Panel } from "./compliance-ui-Dowmjn2B.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/warehousing.operator.releases-DIwIl5mZ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ReleasesPage() {
	const { state, myWarehouse, requestRelease, decideRelease } = useDemo();
	const releasable = state.lots.filter((l) => l.warehouse === myWarehouse?.id).filter((l) => l.status === "stored");
	const releases = state.releaseRequests.filter((r) => r.warehouse === myWarehouse?.id);
	const pending = releases.filter((r) => r.status === "pending");
	const decided = releases.filter((r) => r.status !== "pending");
	const [form, setForm] = import_react.useState({});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, {
		role: "operator",
		title: "Release requests",
		subtitle: "Stock cannot leave site without a recorded authorisation and weighbridge reconciliation",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				title: "Ready for release",
				description: "Stored lots eligible for a release request.",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Lot" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Product" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Quantity" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Requested by" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Destination" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {})
				] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableBody, { children: [releasable.map((l) => {
					const f = form[l.id] ?? {
						destination: "",
						requestedBy: l.owner_name,
						actual: ""
					};
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							className: "font-medium text-primary",
							children: l.reference
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							className: "text-sm",
							children: l.product_name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
							className: "text-sm",
							children: [
								Number(l.quantity).toLocaleString(),
								" ",
								l.unit
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							className: "h-8 w-40 text-xs",
							value: f.requestedBy,
							onChange: (e) => setForm((p) => ({
								...p,
								[l.id]: {
									...f,
									requestedBy: e.target.value
								}
							}))
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							className: "h-8 w-44 text-xs",
							placeholder: "Destination",
							value: f.destination,
							onChange: (e) => setForm((p) => ({
								...p,
								[l.id]: {
									...f,
									destination: e.target.value
								}
							}))
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							className: "text-right",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								className: "h-8 rounded-lg bg-link text-xs text-link-foreground hover:bg-link/90",
								disabled: !f.destination.trim(),
								onClick: () => {
									requestRelease({
										warehouse: myWarehouse.id,
										lot: l.id,
										requested_by_name: f.requestedBy || l.owner_name,
										destination: f.destination,
										declared_quantity: l.quantity,
										unit: l.unit
									});
									toast.success(`Release requested for ${l.reference}`);
								},
								children: "Request release"
							})
						})
					] }, l.id);
				}), releasable.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					colSpan: 6,
					className: "py-8 text-center text-sm text-muted-foreground",
					children: "Nothing eligible for release."
				}) })] })] })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				title: "Pending authorisation",
				description: "Reconcile declared vs. weighbridge-actual quantity before authorising.",
				className: "mt-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Lot" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Destination" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Declared" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Actual (weighbridge)" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Variance" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {})
				] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableBody, { children: [pending.map((r) => {
					const lot = state.lots.find((l) => l.id === r.lot);
					const actualKey = `actual-${r.id}`;
					const actual = form[actualKey]?.actual ?? "";
					const variance = actual ? Math.round((Number(actual) - Number(r.declared_quantity)) / Number(r.declared_quantity) * 1e3) / 10 : null;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							className: "font-medium text-primary",
							children: lot?.reference ?? r.lot
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							className: "text-sm text-muted-foreground",
							children: r.destination
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
							className: "text-sm",
							children: [
								Number(r.declared_quantity).toLocaleString(),
								" ",
								r.unit
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							className: "h-8 w-32 text-xs",
							placeholder: "Actual weight",
							value: actual,
							onChange: (e) => setForm((p) => ({
								...p,
								[actualKey]: {
									destination: "",
									requestedBy: "",
									actual: e.target.value
								}
							}))
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							className: "text-sm",
							children: variance != null ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: Math.abs(variance) > .5 ? "text-destructive" : "text-muted-foreground",
								children: [
									variance > 0 ? "+" : "",
									variance,
									"%"
								]
							}) : "-"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
							className: "flex justify-end gap-2 text-right",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								className: "h-8 rounded-lg bg-link text-xs text-link-foreground hover:bg-link/90",
								onClick: () => {
									decideRelease(r.id, {
										status: "authorised",
										actual_weighbridge_quantity: actual ? Number(actual) : void 0
									});
									toast.success(`${lot?.reference ?? r.id} authorised for release`);
								},
								children: "Authorise"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "outline",
								className: "h-8 text-xs text-destructive",
								onClick: () => {
									decideRelease(r.id, {
										status: "declined",
										reason: "Declined by operator"
									});
									toast.error(`Release declined for ${lot?.reference ?? r.id}`);
								},
								children: "Decline"
							})]
						})
					] }, r.id);
				}), pending.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					colSpan: 6,
					className: "py-8 text-center text-sm text-muted-foreground",
					children: "Nothing awaiting authorisation."
				}) })] })] })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				title: "Decided",
				className: "mt-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Lot" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Destination" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Variance" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Status" })
				] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableBody, { children: [decided.map((r) => {
					const lot = state.lots.find((l) => l.id === r.lot);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							className: "font-medium text-primary",
							children: lot?.reference ?? r.lot
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							className: "text-sm",
							children: r.destination
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							className: "text-sm",
							children: r.variance_percent != null ? `${r.variance_percent}%` : "-"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, {
							tone: toneForStatus(r.status),
							children: r.status
						}) })
					] }, r.id);
				}), decided.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					colSpan: 4,
					className: "py-8 text-center text-sm text-muted-foreground",
					children: "Nothing decided yet."
				}) })] })] })
			})
		]
	});
}
//#endregion
export { ReleasesPage as component };
