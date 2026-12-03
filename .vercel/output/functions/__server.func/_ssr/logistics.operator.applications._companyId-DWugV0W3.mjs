import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as ApiError } from "./client-CU6z9Orn.mjs";
import { _ as lazyRouteComponent, v as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as X } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { r as useApp } from "./store-CYv43-VL.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/logistics.operator.applications._companyId-DWugV0W3.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var REQUEST_REASONS = [
	"Missing document",
	"Illegible or poor-quality scan",
	"Expired document",
	"Details do not match registry records",
	"Incomplete fleet or driver schedule",
	"Insurance cover below required limit",
	"Additional clarification required",
	"Mineral transport authorisation outstanding"
];
var $$splitComponentImporter = () => import("./logistics.operator.applications._companyId-CYYomjZ9.mjs");
var describeError = (err) => err instanceof ApiError || err instanceof Error ? err.message : "Please try again.";
var Route$1 = createFileRoute("/logistics/operator/applications/$companyId")({
	validateSearch: (search) => ({
		tab: search["tab"] ?? "overview",
		...typeof search["doc"] === "string" ? { doc: search["doc"] } : {}
	}),
	head: () => ({ meta: [
		{ title: "Company review | Beldium Compliance Operations" },
		{
			name: "description",
			content: "Nine-domain compliance review with inline document verification and approval decision."
		},
		{
			property: "og:title",
			content: "Company review | Beldium Compliance Operations"
		},
		{
			property: "og:description",
			content: "Corporate, regulatory, fleet, driver, insurance, H&S, operational, mineral and platform checks."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
/** Everything on record that pulls this company's risk up, most serious first. */
function RequestInfoModal({ companyId: fixedCompanyId, onClose }) {
	const { createRequest, companies } = useApp();
	const choices = companies.filter((c) => [
		"Under Review",
		"Awaiting Information",
		"Conditionally Approved"
	].includes(c.status));
	const [pickedCompanyId, setPickedCompanyId] = import_react.useState(choices[0]?.id ?? "");
	const companyId = fixedCompanyId ?? pickedCompanyId;
	const [reason, setReason] = import_react.useState(REQUEST_REASONS[0]);
	const [message, setMessage] = import_react.useState("");
	const [items, setItems] = import_react.useState("");
	const [sending, setSending] = import_react.useState(false);
	const send = async () => {
		setSending(true);
		try {
			await createRequest(companyId, reason ?? "Additional information required", message.trim(), items.split("\n").map((i) => i.trim()).filter(Boolean));
			toast.success("Information request sent to partner");
			onClose();
		} catch (err) {
			toast.error("The request was not sent", { description: describeError(err) });
		} finally {
			setSending(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 grid place-items-center bg-[var(--brand)]/40 p-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-lg rounded-2xl border border-border bg-card shadow-xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
					className: "flex items-center justify-between border-b border-border px-5 py-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-sm font-semibold text-[var(--brand)]",
						children: "Request additional information"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						"aria-label": "Close",
						className: "rounded-md p-1 text-muted-foreground hover:bg-muted",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-3.5 px-5 py-4",
					children: [
						fixedCompanyId ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "mb-1.5 block text-xs font-medium text-[var(--brand)]",
							children: "Company"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							value: pickedCompanyId,
							onChange: (e) => setPickedCompanyId(e.target.value),
							className: "w-full rounded-lg border border-input bg-white px-3 py-2 text-sm outline-none focus:border-[var(--link)]",
							children: [choices.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "",
								children: "No application under review"
							}) : null, choices.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
								value: c.id,
								children: [
									c.name,
									" (",
									c.id,
									")"
								]
							}, c.id))]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "mb-1.5 block text-xs font-medium text-[var(--brand)]",
							children: "Reason"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							value: reason,
							onChange: (e) => setReason(e.target.value),
							className: "w-full rounded-lg border border-input bg-white px-3 py-2 text-sm outline-none focus:border-[var(--link)]",
							children: REQUEST_REASONS.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: r }, r))
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "mb-1.5 block text-xs font-medium text-[var(--brand)]",
							children: "Required items (one per line)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							rows: 3,
							value: items,
							onChange: (e) => setItems(e.target.value),
							placeholder: "Mineral Transport Licence\nEscort arrangement letter",
							className: "w-full rounded-lg border border-input bg-white px-3 py-2 text-sm outline-none focus:border-[var(--link)]"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "mb-1.5 block text-xs font-medium text-[var(--brand)]",
							children: "Message to partner"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							rows: 4,
							value: message,
							onChange: (e) => setMessage(e.target.value),
							placeholder: "Explain exactly what is required and by when…",
							className: "w-full rounded-lg border border-input bg-white px-3 py-2 text-sm outline-none focus:border-[var(--link)]"
						})] })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
					className: "flex justify-end gap-2 border-t border-border px-5 py-3.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						className: "rounded-lg border border-border px-3 py-2 text-xs font-medium text-[var(--brand)]",
						children: "Cancel"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						disabled: !message.trim() || !companyId || sending,
						onClick: () => void send(),
						className: "rounded-lg bg-[var(--brand)] px-3 py-2 text-xs font-medium text-white disabled:opacity-40",
						children: sending ? "Sending…" : "Send request"
					})]
				})
			]
		})
	});
}
//#endregion
export { RequestInfoModal as n, Route$1 as r, REQUEST_REASONS as t };
