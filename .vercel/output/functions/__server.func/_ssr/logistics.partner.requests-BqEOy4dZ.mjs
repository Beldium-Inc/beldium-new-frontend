import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as ApiError } from "./client-CU6z9Orn.mjs";
import { At as FileText, D as Send, H as Paperclip, in as CircleCheck, l as Upload, st as LoaderCircle } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { r as useApp } from "./store-CYv43-VL.mjs";
import { c as Pill, o as PageHeader, s as Panel, t as AppShell } from "./AppShell-Bs0XCgDv.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/logistics.partner.requests-BqEOy4dZ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function PartnerRequests() {
	const { requests, myCompany } = useApp();
	const mine = requests.filter((r) => r.companyId === myCompany?.id);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, {
		role: "partner",
		breadcrumbs: [{
			label: myCompany?.name ?? "Your company",
			to: "/logistics/partner"
		}, { label: "Information requests" }],
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Information requests",
			description: "Beldium compliance has asked for the items below. Upload each document and reply to close the request."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-4",
			children: [mine.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RequestCard, { id: r.id }, r.id)), mine.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "py-6 text-center text-sm text-muted-foreground",
				children: "No information requests. Beldium compliance will raise one here if it needs more evidence."
			}) }) : null]
		})]
	});
}
var describe = (err) => err instanceof ApiError || err instanceof Error ? err.message : "Please try again.";
function RequestCard({ id }) {
	const { requests, respondToRequest } = useApp();
	const req = requests.find((r) => r.id === id);
	const [files, setFiles] = import_react.useState({});
	const [message, setMessage] = import_react.useState("");
	const [busy, setBusy] = import_react.useState(false);
	if (!req) return null;
	const open = req.status === "Open";
	const items = req.items.length ? req.items : [req.reason];
	const attached = Object.entries(files).map(([item, file]) => ({
		item,
		file
	}));
	const submit = async () => {
		if (attached.length === 0) {
			toast.error("Attach at least one document before replying.");
			return;
		}
		setBusy(true);
		try {
			await respondToRequest(req.id, message.trim() || "Requested documents attached for review.", attached);
			setFiles({});
			setMessage("");
			toast.success("Response sent to Beldium compliance");
		} catch (err) {
			toast.error("Your response was not sent", { description: describe(err) });
		} finally {
			setBusy(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
		bodyClassName: "p-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-sm font-semibold text-[var(--brand)]",
						children: req.reason
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
						tone: open ? "warning" : req.status === "Responded" ? "info" : "success",
						children: open ? "Action required" : req.status === "Responded" ? "With the reviewer" : "Closed"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "ml-auto text-xs " + (req.overdue && open ? "text-red-600" : "text-muted-foreground"),
						children: [
							"Raised ",
							req.raisedAt,
							" · due ",
							req.due,
							req.overdue && open ? " (overdue)" : ""
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-muted-foreground",
				children: req.message
			}),
			open && req.reviewNotes ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900",
				children: ["Sent back by the reviewer: ", req.reviewNotes]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 grid gap-4 lg:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-semibold tracking-wide text-muted-foreground uppercase",
					children: "Exactly what is missing"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-2 space-y-2",
					children: items.map((item) => {
						const file = files[item];
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex items-center gap-2 rounded-lg border border-border bg-muted/50 px-3 py-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-3.5 w-3.5 shrink-0 text-[var(--warning)]" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "min-w-0 flex-1 text-xs text-[var(--brand)]",
									children: [item, file ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block truncate text-[11px] text-muted-foreground",
										children: file.name
									}) : null]
								}),
								file ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Pill, {
									tone: "success",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-3 w-3" }), " Attached"]
								}) : null,
								open ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "inline-flex cursor-pointer items-center gap-1 rounded-md border border-border bg-white px-2 py-1 text-[11px] font-medium text-[var(--brand)] hover:border-[var(--link)]/60",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "file",
											className: "hidden",
											accept: ".pdf,.doc,.docx,.jpg,.jpeg,.png",
											disabled: busy,
											onChange: (event) => {
												const picked = event.target.files?.[0];
												event.target.value = "";
												if (picked) setFiles((f) => ({
													...f,
													[item]: picked
												}));
											}
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "h-3 w-3" }),
										" ",
										file ? "Change" : "Upload"
									]
								}) : null
							]
						}, item);
					})
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-semibold tracking-wide text-muted-foreground uppercase",
						children: "Reply to reviewer"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						value: message,
						onChange: (e) => setMessage(e.target.value),
						disabled: !open || busy,
						rows: 5,
						placeholder: "Add context for the compliance reviewer…",
						className: "mt-2 w-full rounded-lg border border-border bg-white px-3 py-2 text-sm outline-none focus:border-[var(--link)] disabled:bg-muted"
					}),
					attached.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-2 flex flex-wrap gap-1.5",
						children: attached.map(({ item, file }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Pill, {
							tone: "info",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paperclip, { className: "h-3 w-3" }),
								" ",
								file.name
							]
						}) }, item))
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => void submit(),
						disabled: !open || busy,
						className: "mt-3 inline-flex items-center gap-1.5 rounded-lg bg-[var(--brand)] px-3.5 py-2 text-xs font-medium text-white hover:bg-[var(--brand)]/90 disabled:opacity-50",
						children: [busy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-3.5 w-3.5 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "h-3.5 w-3.5" }), busy ? "Sending…" : "Submit response"]
					})
				] })]
			}),
			req.response ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 rounded-lg border border-[#b9d3fb] bg-[var(--brand-soft)]/50 px-3 py-2 text-xs",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "font-medium text-[var(--brand)]",
						children: ["Your response · ", req.response.at]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-0.5 text-muted-foreground",
						children: req.response.message
					}),
					(req.response.fileNames ?? []).map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 flex items-center gap-1.5 text-[var(--link)]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paperclip, { className: "h-3 w-3" }),
							" ",
							f.name
						]
					}, f.id))
				]
			}) : null
		]
	});
}
//#endregion
export { PartnerRequests as component };
