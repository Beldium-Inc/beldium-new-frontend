import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { a as KeyValue, f as ScoreBar } from "./AppShell-Bs0XCgDv.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/mineral-DxBAnWnU.js
var import_jsx_runtime = require_jsx_runtime();
var mineralCheck = (company) => company.checks.find((c) => c.key === "mineral");
var declarationOf = (data) => data?.["transports_minerals"] === true ? "yes" : data?.["transports_minerals"] === false ? "no" : "none";
var servicesMentionMinerals = (company) => company.services.some((s) => /mineral/i.test(s));
function mineralState(company) {
	const check = mineralCheck(company);
	if (!check) {
		const score = company.scores.mineral;
		return {
			applicable: true,
			declaration: "none",
			label: score >= 60 ? "Mineral scope cleared" : "Mineral scope restricted",
			tone: score >= 60 ? "success" : "warning",
			warning: score >= 60 ? null : `Mineral transport scores ${score}/100.`,
			restricted: score < 60,
			score
		};
	}
	const declaration = declarationOf(check.data);
	if (check.applicable === false) return {
		applicable: false,
		declaration,
		label: declaration === "no" ? "Declared no mineral haulage" : "Mineral transport not applicable",
		tone: "neutral",
		warning: null,
		restricted: false,
		score: null
	};
	const base = {
		applicable: true,
		declaration,
		score: check.score
	};
	if (!check.hasData) return {
		...base,
		label: "Mineral declaration missing",
		tone: "warning",
		warning: "Mineral transport applies, but the company has not completed its mineral haulage declaration.",
		restricted: true
	};
	switch (check.status) {
		case "passed": return {
			...base,
			label: "Mineral scope cleared",
			tone: "success",
			warning: null,
			restricted: false
		};
		case "pending": return {
			...base,
			label: "Awaiting mineral review",
			tone: "info",
			warning: "Mineral transport has not been reviewed yet. Mineral assignments stay closed until it passes.",
			restricted: true
		};
		default: {
			const verdict = check.status === "failed" ? "failed" : "needs attention";
			return {
				...base,
				label: "Mineral scope restricted",
				tone: check.status === "failed" ? "danger" : "warning",
				warning: `Mineral transport ${verdict} (${check.score}/100)${check.reviewNotes ? `: ${check.reviewNotes}` : "."}`,
				restricted: true
			};
		}
	}
}
/** The mineral score bar, or a plain "not applicable" line instead of a red 0. */
function MineralScore({ company, label = "Mineral transport" }) {
	const state = mineralState(company);
	if (state.score === null) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center justify-between text-xs",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "font-medium text-[var(--brand)]",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-muted-foreground",
			children: "Not applicable"
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScoreBar, {
		label,
		value: state.score
	});
}
var MINERAL_LABEL = {
	tin_ore: "Tin ore or concentrate",
	columbite: "Columbite or tantalite",
	lithium: "Lithium ore",
	lead_zinc: "Lead or zinc ore",
	gold: "Gold ore",
	barite: "Barite",
	coal: "Coal",
	limestone: "Limestone",
	granite: "Granite or aggregate",
	gypsum: "Gypsum",
	other: "Other"
};
var HAULAGE_LABEL = {
	mine_to_warehouse: "Mine site to warehouse",
	mine_to_processing: "Mine site to processing plant",
	facility_to_port: "Facility to port",
	inter_facility: "Between facilities",
	other: "Other"
};
var ACCESS_LABEL = {
	owned: "Owned",
	leased: "Leased",
	contracted: "Contracted",
	assigned_vehicle: "Assigned by a fleet owner",
	driver_only: "Driver only"
};
var CUSTODY_LABEL = {
	loading: "Loading records",
	weighing: "Weight records",
	securing: "Sealed and secured loads",
	delivery_evidence: "Signed delivery evidence",
	incident_reporting: "Incident reporting"
};
var strings = (v) => Array.isArray(v) ? v.filter((x) => typeof x === "string") : [];
var named = (v, labels) => strings(v).map((k) => labels[k] ?? k).join(", ") || "Not given";
/** What the company declared in the Mineral transport section, for the reviewer. */
function MineralDeclarationView({ data }) {
	const declaration = declarationOf(data);
	if (declaration === "none") {
		const items = strings(data?.["items"]);
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mb-3 text-xs text-muted-foreground",
			children: data && Object.keys(data).length ? `Organisation declaration${typeof data["category"] === "string" ? `: ${data["category"]}` : ""}${items.length ? ` (${items.join(", ")})` : ""}. No yes or no answer on file.` : "No mineral haulage declaration on file."
		});
	}
	if (declaration === "no") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "mb-3 text-xs text-muted-foreground",
		children: "The operator declared that it does not transport solid minerals."
	});
	const auth = data?.["authorisation"] ?? {};
	const custody = data?.["custody"] ?? {};
	const minerals = named(data?.["minerals"], MINERAL_LABEL).replace("Other", typeof data?.["minerals_other"] === "string" ? `Other: ${data["minerals_other"]}` : "Other");
	const missingCustody = Object.keys(CUSTODY_LABEL).filter((k) => custody[k] !== true);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mb-3 rounded-lg border border-border bg-card p-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mb-2 font-display text-xs font-semibold text-[var(--brand)]",
			children: "Mineral haulage declaration"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyValue, { items: [
			{
				label: "Transports solid minerals",
				value: "Yes"
			},
			{
				label: "Minerals",
				value: minerals
			},
			{
				label: "Haulage services",
				value: named(data?.["haulage_services"], HAULAGE_LABEL)
			},
			{
				label: "Vehicle access",
				value: named(data?.["vehicle_access"], ACCESS_LABEL)
			},
			{
				label: "Capacity",
				value: data?.["capacity_depends_on_assigned_vehicle"] === true ? "Depends on the vehicle assigned" : `${String(data?.["payload_tonnes_per_trip"] ?? "?")} t per trip · ${String(data?.["monthly_capacity_tonnes"] ?? "?")} t per month`
			},
			{
				label: "Operating states",
				value: strings(data?.["operating_states"]).join(", ") || "Not given"
			},
			{
				label: "Corridors",
				value: strings(data?.["corridors"]).join(", ") || "Not given"
			},
			{
				label: "Authorisation",
				value: auth["status"] === "held" ? `${auth["reference"] ?? ""} · ${auth["issuer"] ?? ""} · expires ${auth["expires_on"] ?? ""}` : auth["status"] === "not_applicable" ? `None applies: ${auth["not_applicable_reason"] ?? ""}` : "Not given"
			},
			{
				label: "Custody",
				value: missingCustody.length ? `Not confirmed: ${missingCustody.map((k) => CUSTODY_LABEL[k]).join(", ")}` : "All five declarations confirmed"
			}
		] })]
	});
}
//#endregion
export { servicesMentionMinerals as a, mineralState as i, MineralScore as n, declarationOf as r, MineralDeclarationView as t };
