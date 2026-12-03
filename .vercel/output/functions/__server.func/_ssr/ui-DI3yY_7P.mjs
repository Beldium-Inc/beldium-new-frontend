import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { t as BeldiumLogo } from "./beldium-logo-Ct9i_Opf.mjs";
import { Dn as ArrowLeft, fn as Check } from "../_libs/lucide-react.mjs";
import { l as isWarehouseHost, s as isQcHost } from "./hosts-Drzi0nGq.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/ui-DI3yY_7P.js
var import_jsx_runtime = require_jsx_runtime();
function ProgressHeader({ step, total, onBack }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mb-8",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center justify-between gap-4",
			children: [onBack ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: onBack,
				className: "inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "size-4" }), " Back"]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "text-sm font-medium text-muted-foreground",
				children: [
					"Step ",
					step,
					" of ",
					total
				]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-4 h-1.5 w-full overflow-hidden rounded-full bg-muted",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "h-full rounded-full bg-brand transition-all",
				style: { width: `${step / total * 100}%` }
			})
		})]
	});
}
function AuthShell({ eyebrow, title, description, children, aside, width = "md" }) {
	const max = {
		sm: "max-w-md",
		md: "max-w-2xl",
		lg: "max-w-5xl"
	}[width];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "min-h-screen bg-muted/40 px-4 py-8 sm:px-6 sm:py-12",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: cn("mx-auto w-full", max),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/",
					className: "mb-8 flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BeldiumLogo, { className: "size-10" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block font-display text-sm font-semibold",
						children: "Beldium"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block text-xs text-muted-foreground",
						children: isQcHost() ? "Quality & Control" : isWarehouseHost() ? "Warehouse Operators" : "Compliance Platform"
					})] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-[24px] border border-border bg-surface p-6 shadow-panel sm:p-9",
					children: [
						eyebrow && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] font-semibold uppercase tracking-[0.16em] text-brand",
							children: eyebrow
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "mt-2 font-display text-2xl font-semibold tracking-tight sm:text-[28px]",
							children: title
						}),
						description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground",
							children: description
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-7",
							children
						})
					]
				}),
				aside && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: aside
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-8 text-center text-[11px] text-muted-foreground",
					children: "Accounts, email and phone verification, the organisation register, the compliance and company applications and regulator access requests are live. The independent-professional application is still simulated in your browser."
				})
			]
		})
	});
}
function StepBar({ steps, current }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
		className: "mb-8 flex flex-wrap gap-2",
		children: steps.map((s, i) => {
			const done = i < current;
			const active = i === current;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: cn("flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium", active ? "border-brand bg-brand text-brand-foreground" : done ? "border-success/50 bg-success/25 text-foreground" : "border-border bg-muted/60 text-muted-foreground"),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: cn("grid size-5 place-items-center rounded-full text-[10px] font-semibold", active ? "bg-brand-foreground/20" : done ? "bg-success/60" : "bg-background"),
					children: done ? "✓" : i + 1
				}), s]
			}, s);
		})
	});
}
function OptionCard({ active, title, description, meta, onClick }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick,
		"aria-pressed": active,
		className: cn("flex w-full items-start gap-4 rounded-[18px] border-2 bg-surface p-5 text-left transition-colors sm:p-6", active ? "border-brand" : "border-border hover:border-brand/40"),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "min-w-0 flex-1",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "block font-display text-base font-semibold text-brand",
					children: title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mt-1.5 block text-sm leading-relaxed text-muted-foreground",
					children: description
				}),
				meta && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mt-2 block",
					children: meta
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: cn("mt-0.5 grid size-6 shrink-0 place-items-center rounded-full border-2 transition-colors", active ? "border-brand bg-brand text-brand-foreground" : "border-border"),
			children: active && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
				className: "size-3.5",
				strokeWidth: 3
			})
		})]
	});
}
var stateStyles = {
	Draft: "border-border bg-muted text-muted-foreground",
	"Under Review": "border-brand/30 bg-brand-soft text-brand",
	"Information Required": "border-warning/40 bg-warning/20 text-foreground",
	"Conditionally Verified": "border-warning/40 bg-warning/15 text-foreground",
	Verified: "border-success/50 bg-success/30 text-foreground",
	Rejected: "border-danger/40 bg-danger/20 text-foreground"
};
function StateChip({ state }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: cn("inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium", stateStyles[state]),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-1.5 rounded-full bg-current" }), state]
	});
}
function InfoRow({ label, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-wrap items-baseline justify-between gap-2 border-b border-border py-2 last:border-0",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-xs text-muted-foreground",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-sm font-medium",
			children: value || /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-muted-foreground",
				children: "-"
			})
		})]
	});
}
//#endregion
export { StateChip as a, ProgressHeader as i, InfoRow as n, StepBar as o, OptionCard as r, AuthShell as t };
