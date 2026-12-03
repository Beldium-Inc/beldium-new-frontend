import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as ApiError } from "./client-CU6z9Orn.mjs";
import { n as useQuery } from "../_libs/tanstack__react-query.mjs";
import { C as useParams } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as BeldiumLogo } from "./beldium-logo-Ct9i_Opf.mjs";
import { w as ShieldAlert, wn as BadgeCheck } from "../_libs/lucide-react.mjs";
import { A as verifyCertificate } from "./quality-B6v6Ryh6.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/verify._hash-CHCBm00E.js
var import_jsx_runtime = require_jsx_runtime();
function formatDate(iso) {
	return iso ? new Date(iso).toLocaleDateString(void 0, { dateStyle: "medium" }) : "No expiry";
}
function VerifyPage() {
	const { hash } = useParams({ from: "/verify/$hash" });
	const query = useQuery({
		queryKey: [
			"quality",
			"verify",
			hash
		],
		queryFn: () => verifyCertificate(hash),
		retry: false
	});
	const cert = query.data;
	const notFound = query.error instanceof ApiError && query.error.status === 404;
	const verdict = cert?.verification;
	const valid = verdict === "valid";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-screen flex-col items-center bg-background px-4 py-12",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BeldiumLogo, { className: "size-10" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-xs tracking-wide text-muted-foreground uppercase",
				children: "Beldium Quality & Control"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-8 w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-sm",
				children: query.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-center text-sm text-muted-foreground",
					children: "Checking certificate…"
				}) : notFound ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "mx-auto size-10 text-danger-foreground" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "mt-3 font-display text-lg font-semibold text-navy",
							children: "Certificate not found"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-muted-foreground",
							children: "No Beldium certificate matches this code. Treat the material as unverified."
						})
					]
				}) : query.error || !cert ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-center text-sm text-muted-foreground",
					children: query.error instanceof ApiError && query.error.status === 429 ? "Too many checks from this connection. Please wait a minute and try again." : "The certificate could not be checked right now. Please try again."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-center",
					children: [
						valid ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BadgeCheck, { className: "mx-auto size-10 text-link" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "mx-auto size-10 text-danger-foreground" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "mt-3 font-display text-lg font-semibold text-navy",
							children: valid ? "Genuine and valid" : verdict === "legacy_not_verified" ? "Legacy record, not verified" : verdict === "revoked" ? "Certificate revoked" : verdict === "expired" ? "Certificate expired" : "Certificate not valid"
						}),
						verdict === "legacy_not_verified" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-2 text-sm text-muted-foreground",
							children: [cert.legacy_label ?? "Legacy, not verified", ". This record was carried over from before Beldium verification and is not a Beldium verification certificate."]
						}) : null
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
					className: "mt-5 divide-y divide-border text-sm",
					children: [
						["Certificate", cert.reference],
						["Sample", cert.sample_reference],
						["Material", cert.material],
						["Issued", formatDate(cert.issued_at)],
						["Valid until", formatDate(cert.valid_until)],
						["Times verified", String(cert.scans)],
						["Checked", cert.checked_at ? new Date(cert.checked_at).toLocaleString() : "Now"]
					].map(([label, value]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex justify-between gap-4 py-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "text-muted-foreground",
							children: label
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "text-right font-medium text-navy",
							children: value
						})]
					}, label))
				})] })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-6 max-w-md text-center text-xs text-muted-foreground",
				children: "Beldium issues an independent verification record. It is not a government permit or licence."
			})
		]
	});
}
//#endregion
export { VerifyPage as component };
