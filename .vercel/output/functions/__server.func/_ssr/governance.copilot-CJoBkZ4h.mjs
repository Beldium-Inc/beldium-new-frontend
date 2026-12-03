import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { bn as BookOpen } from "../_libs/lucide-react.mjs";
import { t as Textarea } from "./textarea-kko37XEX.mjs";
import { a as PageHeader, f as humanise, g as useAskGovernanceCopilot, l as errorMessage, o as Panel } from "./ui-ndn5eUQo.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/governance.copilot-CJoBkZ4h.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var PROMPTS = [
	"Which risks are escalated in mining?",
	"What do we hold on export licensing?",
	"Show controls for custody ledger cybersecurity",
	"Which findings involve data protection?"
];
function Copilot() {
	const ask = useAskGovernanceCopilot();
	const [messages, setMessages] = (0, import_react.useState)([]);
	const [question, setQuestion] = (0, import_react.useState)("");
	const send = (text) => {
		const q = text.trim();
		if (!q || ask.isPending) return;
		setQuestion("");
		ask.mutate(q, {
			onSuccess: (a) => setMessages((m) => [...m, {
				q,
				a
			}]),
			onError: (e) => setMessages((m) => [...m, {
				q,
				error: errorMessage(e)
			}])
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		title: "Governance Copilot",
		desc: "Answers are assembled only from records in the governance register you are cleared to read, each one cited. Review before relying on any answer."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-72 space-y-4",
		children: [
			messages.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-2 md:grid-cols-2",
				children: PROMPTS.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: () => send(p),
					className: "rounded-lg border p-3 text-left text-sm hover:border-primary/40 hover:bg-accent",
					children: p
				}, p))
			}),
			messages.map((m, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "ml-auto w-fit max-w-xl rounded-lg bg-primary px-4 py-2 text-sm text-primary-foreground",
					children: m.q
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "max-w-2xl rounded-lg border bg-muted/50 p-4 text-sm",
					children: "error" in m ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-destructive",
						children: m.error
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-2 flex items-center gap-1.5 text-xs font-medium text-warning",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "h-3.5 w-3.5" }), " Drawn from the register · requires human review"]
					}), m.a.citations.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: m.a.answer }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: m.a.citations.length === 1 ? "1 record matches this question:" : `${m.a.citations.length} records match this question:` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-2 space-y-2",
						children: m.a.citations.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "rounded-md border bg-card p-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "rounded bg-accent px-1.5 py-0.5 text-[10px] font-medium text-accent-foreground uppercase",
										children: humanise(c.kind)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-mono text-xs text-muted-foreground",
										children: c.reference
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-medium",
										children: c.title
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-xs text-muted-foreground",
								children: c.detail
							})]
						}, `${c.kind}-${c.id}`))
					})] })] })
				})]
			}, i)),
			ask.isPending && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted-foreground",
				children: "Searching the register…"
			})
		]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		className: "mt-4 flex gap-2",
		onSubmit: (e) => {
			e.preventDefault();
			send(question);
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
			rows: 2,
			value: question,
			maxLength: 1e3,
			onChange: (e) => setQuestion(e.target.value),
			onKeyDown: (e) => {
				if (e.key === "Enter" && !e.shiftKey) {
					e.preventDefault();
					send(question);
				}
			},
			placeholder: "Ask about policies, risks, regulations, stakeholders or documents…",
			"aria-label": "Question"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			type: "submit",
			disabled: ask.isPending || !question.trim(),
			children: "Send"
		})]
	})] })] });
}
//#endregion
export { Copilot as component };
