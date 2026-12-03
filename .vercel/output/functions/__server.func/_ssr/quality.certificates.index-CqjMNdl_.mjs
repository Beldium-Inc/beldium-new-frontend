import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { z as QrCode } from "../_libs/lucide-react.mjs";
import { r as useBeldium } from "./store-CTEtNGpf.mjs";
import { t as AppShell } from "./shell-DFL8kWJu.mjs";
import { a as SectionTitle, c as Surface, i as Pill, o as Stat, r as PageHeader, s as StatusPill, t as EmptyState } from "./ui-DNnJ0tjK.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/quality.certificates.index-CqjMNdl_.js
var import_jsx_runtime = require_jsx_runtime();
function CertificatesPage() {
	const { state } = useBeldium();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			eyebrow: "Proof of material",
			title: "Certificates",
			description: "A Beldium certificate is a pointer into the record: sealed sample, accredited method, reviewed result. It can be verified by anyone and revoked at any time."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-4 sm:grid-cols-2 xl:grid-cols-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Issued",
					value: state.certificates.length
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Valid today",
					value: state.certificates.filter((c) => c.displayStatus === "valid").length,
					tone: "pale"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Revoked",
					value: state.certificates.filter((c) => c.status === "revoked").length
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Verification scans",
					value: state.certificates.reduce((n, c) => n + c.scans, 0),
					sub: "public checks recorded"
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Surface, {
			className: "mt-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
				title: "Certificate register",
				hint: "Open a certificate for the full verification detail"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "divide-y divide-border",
				children: state.certificates.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { title: "No certificates issued yet" }) : state.certificates.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/quality/certificates/$id",
					params: { id: c.id },
					className: "grid gap-2 px-6 py-4 transition hover:bg-accent/50 lg:grid-cols-12 lg:items-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lg:col-span-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-display text-sm font-semibold text-navy",
								children: c.ref
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-muted-foreground",
								children: [
									c.material,
									" · sample ",
									c.sampleRef
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground lg:col-span-3",
							children: c.issuedBy
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-muted-foreground lg:col-span-2",
							children: [
								c.issuedAt,
								" → ",
								c.validUntil
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "flex items-center gap-1.5 text-xs text-muted-foreground lg:col-span-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QrCode, { className: "size-3.5" }),
								" ",
								c.scans
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap gap-1.5 lg:col-span-2 lg:justify-end",
							children: [c.legacyLabel ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
								tone: "warning",
								children: c.legacyLabel
							}) : null, c.legacyLabel ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, { value: c.displayStatus })]
						})
					]
				}, c.id))
			})]
		})
	] });
}
var SplitComponent = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CertificatesPage, {}) });
//#endregion
export { SplitComponent as component };
