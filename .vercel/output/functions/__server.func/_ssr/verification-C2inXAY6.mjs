import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/verification-C2inXAY6.js
var import_jsx_runtime = require_jsx_runtime();
var VERIFICATION_DECISIONS = ["Verified", "Verified with conditions"];
var VERIFICATION_METHODS = [
	"Registry or portal search",
	"Issuer confirmation",
	"Original document sighted",
	"Site inspection",
	"Cross-check with other evidence",
	"Other"
];
var HEADER = "Verification record";
var FIELDS = [
	["source", "Source"],
	["method", "Method"],
	["findings", "Findings"],
	["decision", "Decision"],
	["scope", "Scope"],
	["nextReview", "Next review"]
];
function missingVerificationFields(r) {
	return FIELDS.slice(0, 3).filter(([key]) => !r[key].trim()).map(([, label]) => label.toLowerCase());
}
/** The review_notes text sent with a verification. One field per line; newlines in values are flattened. */
function encodeVerification(r) {
	return [HEADER, ...FIELDS.map(([key, label]) => `${label}: ${r[key].replace(/\s*\n\s*/g, " ").trim() || "-"}`)].join("\n");
}
/** Reads a record written by `encodeVerification`; null for any other note. */
function parseVerification(notes) {
	if (!notes) return null;
	const lines = notes.split("\n");
	if (lines[0]?.trim() !== HEADER) return null;
	const record = {
		source: "",
		method: "",
		findings: "",
		decision: "",
		scope: "",
		nextReview: ""
	};
	for (const line of lines.slice(1)) {
		const field = FIELDS.find(([, label]) => line.startsWith(`${label}: `));
		if (field) {
			const value = line.slice(field[1].length + 2).trim();
			record[field[0]] = value === "-" ? "" : value;
		}
	}
	return record;
}
function VerificationRecordView({ record, officer, at, className }) {
	const rows = [
		["Source", record.source],
		["Method", record.method],
		["Findings", record.findings],
		["Decision", record.decision],
		["Scope", record.scope],
		["Next review", record.nextReview || "Not set"],
		...officer ? [["Officer", officer]] : [],
		...at ? [["Recorded", at]] : []
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
		className: cn("space-y-1.5 text-xs", className),
		children: rows.map(([k, v]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid grid-cols-[96px_1fr] gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
				className: "text-muted-foreground",
				children: k
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
				className: "font-medium break-words text-[var(--brand)]",
				children: v || "-"
			})]
		}, k))
	});
}
//#endregion
export { missingVerificationFields as a, encodeVerification as i, VERIFICATION_METHODS as n, parseVerification as o, VerificationRecordView as r, VERIFICATION_DECISIONS as t };
