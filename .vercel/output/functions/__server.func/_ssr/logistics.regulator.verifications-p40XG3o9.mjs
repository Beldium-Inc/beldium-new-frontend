import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { r as useApp } from "./store-CYv43-VL.mjs";
import { c as Pill, l as ReadOnlyNotice, o as PageHeader, s as Panel, t as AppShell } from "./AppShell-Bs0XCgDv.mjs";
import { o as parseVerification } from "./verification-C2inXAY6.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/logistics.regulator.verifications-p40XG3o9.js
var import_jsx_runtime = require_jsx_runtime();
function RegulatorVerifications() {
	const { companies } = useApp();
	const rows = companies.flatMap((c) => c.documents.filter((d) => d.status === "verified").map((d) => ({
		doc: d,
		company: c,
		record: parseVerification(d.reviewNotes)
	})));
	const structured = rows.filter((r) => r.record).length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, {
		role: "regulator",
		breadcrumbs: [{
			label: "Regulatory Oversight",
			to: "/logistics/regulator"
		}, { label: "Verification records" }],
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
				title: "Verification records",
				description: "Every verified document, with where and how the officer checked it and what they found."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReadOnlyNotice, { text: "Read-only. Verification decisions are made by Beldium compliance officers, not from this portal." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				className: "mt-4",
				bodyClassName: "p-0",
				title: "Verified evidence",
				description: `${rows.length} verified documents · ${structured} with a structured record`,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "overflow-x-auto",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "w-full min-w-[980px] text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							className: "border-b border-border bg-muted/60 text-left text-[11px] tracking-wide text-muted-foreground uppercase",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-5 py-3 font-semibold",
									children: "Requirement"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-3 py-3 font-semibold",
									children: "Operator"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-3 py-3 font-semibold",
									children: "Source"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-3 py-3 font-semibold",
									children: "Method"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-3 py-3 font-semibold",
									children: "Findings"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-3 py-3 font-semibold",
									children: "Decision / scope"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-5 py-3 font-semibold",
									children: "Next review"
								})
							]
						}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", {
							className: "divide-y divide-border",
							children: [rows.map(({ doc, company, record }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "align-top hover:bg-muted/40",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
										className: "px-5 py-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm font-medium text-[var(--brand)]",
											children: doc.name
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[11px] text-muted-foreground",
											children: [doc.category, doc.reviewedAt ? ` · ${doc.reviewedAt}` : ""]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-3 py-3 text-xs",
										children: company.name
									}),
									record ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-3 py-3 text-xs",
											children: record.source
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-3 py-3 text-xs",
											children: record.method
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "max-w-xs px-3 py-3 text-xs",
											children: record.findings
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
											className: "px-3 py-3 text-xs",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
												tone: "success",
												children: record.decision || "Verified"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mt-1 text-muted-foreground",
												children: record.scope
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-5 py-3 text-xs",
											children: record.nextReview || "Not set"
										})
									] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
										colSpan: 5,
										className: "px-3 py-3 text-xs text-muted-foreground",
										children: ["Verified before structured records: ", doc.reviewNotes || "no note recorded"]
									})
								]
							}, `${company.id}-${doc.id}`)), rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								colSpan: 7,
								className: "px-5 py-8 text-center text-sm text-muted-foreground",
								children: "No verified documents yet."
							}) }) : null]
						})]
					})
				})
			})
		]
	});
}
//#endregion
export { RegulatorVerifications as component };
