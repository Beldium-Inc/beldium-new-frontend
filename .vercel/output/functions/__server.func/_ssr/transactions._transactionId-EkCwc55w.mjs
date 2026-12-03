import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { Dn as ArrowLeft } from "../_libs/lucide-react.mjs";
import { n as EvidenceShell } from "./evidence-shell-Be3sgPvh.mjs";
import { t as Route } from "./transactions._transactionId-D59md4Ib.mjs";
import { a as LIFECYCLE_STAGES, c as formatMoney, d as useInvoice, i as InvoiceBalanceSummary, l as stageIndexOf, n as EvidenceExportMenu, p as useTransaction, s as PlatformFeeSummary, u as stageLabel } from "./invoice-balance-DN2qcHUb.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/transactions._transactionId-EkCwc55w.js
var import_jsx_runtime = require_jsx_runtime();
function Page() {
	const { transactionId } = Route.useParams();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EvidenceShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Detail, { id: transactionId }) });
}
function Section({ title, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "rounded-xl border border-border bg-card",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "border-b border-border px-5 py-3 text-sm font-semibold",
			children: title
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "p-5",
			children
		})]
	});
}
function fmtDate(value) {
	if (!value) return "-";
	const d = new Date(value);
	return Number.isNaN(d.getTime()) ? value : d.toLocaleString(void 0, {
		dateStyle: "medium",
		timeStyle: "short"
	});
}
function Detail({ id }) {
	const { data: tx, isPending, error } = useTransaction(id);
	if (isPending) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "text-sm text-muted-foreground",
		children: "Loading transaction…"
	});
	if (error || !tx) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-xl border border-border bg-card p-8 text-center",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-destructive",
			children: error?.message ?? "Transaction not found."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/transactions",
			className: "mt-3 inline-block text-sm text-primary hover:underline",
			children: "Back to transactions"
		})]
	});
	const parties = {
		seller: {
			id: tx.seller_organisation,
			name: tx.seller_name
		},
		buyer: {
			id: tx.buyer_organisation,
			name: tx.buyer_name
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/transactions",
			className: "mb-4 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "size-4" }), " All transactions"]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-6 flex flex-wrap items-start justify-between gap-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-2xl font-semibold",
				children: tx.reference
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-1 text-sm text-muted-foreground",
				children: [
					tx.seller_name,
					" to ",
					tx.buyer_name,
					" · ",
					tx.mineral,
					tx.grade_spec ? ` · ${tx.grade_spec}` : "",
					" · ",
					stageLabel(tx.stage)
				]
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EvidenceExportMenu, {
				transactionId: tx.id,
				reference: tx.reference,
				size: "default"
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-6 lg:grid-cols-[1fr_1.1fr]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid content-start gap-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
						title: "Contract",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
							className: "grid grid-cols-2 gap-3 text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Committed",
									value: `${Number(tx.committed_tonnes).toLocaleString()} t`
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Unit price",
									value: `${formatMoney(tx.unit_price, tx.currency)} / t`
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Contract value",
									value: formatMoney(tx.value, tx.currency)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Mine site",
									value: tx.mine_site_name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Incoterm",
									value: tx.incoterm || "-"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Destination",
									value: tx.destination || "-"
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
						title: "Platform fee",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PlatformFeeSummary, {
							fee: tx,
							parties
						})
					}),
					tx.finance_invoice ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InvoiceSection, {
						invoiceId: tx.finance_invoice,
						tx
					}) : null
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
				title: "Timeline",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Timeline, { tx })
			})]
		})
	] });
}
function Field({ label, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
		className: "text-xs text-muted-foreground",
		children: label
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
		className: "font-medium",
		children: value
	})] });
}
function InvoiceSection({ invoiceId, tx }) {
	const { data: invoice, isPending, error } = useInvoice(invoiceId);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
		title: "Invoice",
		children: isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted-foreground",
			children: "Loading invoice…"
		}) : error || !invoice ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted-foreground",
			children: error?.message ?? "Invoice not available."
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mb-3 text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-xs text-muted-foreground",
					children: "Reference "
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-mono text-xs font-medium",
					children: invoice.reference
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InvoiceBalanceSummary, {
				invoice,
				className: "mb-4"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground",
				children: "Platform fee on this invoice"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PlatformFeeSummary, {
				fee: invoice,
				parties: {
					seller: {
						id: invoice.seller_organisation,
						name: invoice.seller_organisation_name || tx.seller_name
					},
					buyer: {
						id: invoice.buyer_organisation,
						name: invoice.buyer_organisation_name || tx.buyer_name
					}
				}
			})
		] })
	});
}
function Timeline({ tx }) {
	const current = stageIndexOf(tx.stage);
	const at = (stage) => tx.stage_events.find((e) => e.stage === stage)?.occurred_at;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
		className: "space-y-2.5",
		children: LIFECYCLE_STAGES.map((stage, i) => {
			const done = i < current;
			const active = i === current;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "flex items-baseline justify-between gap-3 text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: active ? "font-semibold" : done ? "text-foreground" : "text-muted-foreground",
					children: [stage.label, active ? " (current)" : ""]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "shrink-0 text-xs text-muted-foreground",
					children: done || active ? fmtDate(at(stage.id)) : ""
				})]
			}, stage.id);
		})
	});
}
//#endregion
export { Page as component };
