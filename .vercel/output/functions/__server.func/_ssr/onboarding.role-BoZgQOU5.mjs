import { i as __toESM } from "../_runtime.mjs";
import { i as VERTICAL_BY_SLUG } from "./verticals-qj1aJwpj.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { S as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { Wt as ExternalLink } from "../_libs/lucide-react.mjs";
import { i as ProgressHeader, r as OptionCard, t as AuthShell } from "./ui-DI3yY_7P.mjs";
import { i as useOnboarding } from "./store-CUZIKR3c.mjs";
import { r as joinsWithCode } from "./data-CUA4ob17.mjs";
import { t as Route } from "./onboarding.role-DycFGEZJ.mjs";
import { n as useOnboardingOptions } from "./options-ytCdyKm-.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/onboarding.role-BoZgQOU5.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var KIND_LABEL = {
	register: "Register",
	join: "Join",
	regulatory: "Regulatory",
	specific: "Other"
};
/**
* "How will you use Beldium?" Pick a side of the sector (its own companies,
* or the compliance partners that review them), then one of its options:
* register a new company, join an existing one, regulatory access, or a
* sector-specific item. Section 1 of the backend plan.
*/
function RolePage() {
	const { sector, setRole, setOrgPath } = useOnboarding();
	const navigate = useNavigate();
	const search = Route.useSearch();
	const { dashboards } = useOnboardingOptions(sector);
	(0, import_react.useEffect)(() => {
		if (!sector) navigate({
			to: "/onboarding/sector",
			replace: true
		});
	}, [sector, navigate]);
	const [sideKey, setSideKey] = (0, import_react.useState)(search.side ?? null);
	const side = dashboards.find((d) => d.key === sideKey) ?? dashboards[0];
	const [optionKey, setOptionKey] = (0, import_react.useState)(null);
	const option = side?.options.find((o) => o.key === optionKey) ?? null;
	if (!sector || !side) return null;
	const pickSide = (key) => {
		setSideKey(key);
		setOptionKey(null);
	};
	const next = (o) => {
		if (o.external_url) {
			window.location.href = o.external_url;
			return;
		}
		setRole(o.role);
		if (o.org_path) setOrgPath(o.org_path);
		const joining = o.org_path === "existing";
		navigate({ to: joining && joinsWithCode(sector, o.role) ? "/onboarding/join" : "/onboarding/account" });
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AuthShell, {
		title: "How will you use Beldium?",
		description: `Choose how you take part in ${VERTICAL_BY_SLUG[sector].name}.`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProgressHeader, {
				step: 2,
				total: 6,
				onBack: () => navigate({ to: "/onboarding/sector" })
			}),
			dashboards.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mb-2 text-xs font-semibold tracking-wider text-muted-foreground uppercase",
					children: "I am"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-2 sm:grid-cols-2",
					role: "radiogroup",
					"aria-label": "Which side of the sector",
					children: dashboards.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						role: "radio",
						"aria-checked": side.key === d.key,
						onClick: () => pickSide(d.key),
						className: cn("rounded-[14px] border-2 px-4 py-3 text-left transition-colors", side.key === d.key ? "border-brand bg-brand-soft/40" : "border-border hover:border-brand/40"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block text-sm font-semibold text-brand",
							children: d.label
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-0.5 block text-xs text-muted-foreground",
							children: d.description
						})]
					}, d.key))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-3",
				children: side.options.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OptionCard, {
					active: option?.key === o.key,
					title: o.label,
					description: o.description,
					onClick: () => setOptionKey(o.key),
					meta: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "flex flex-wrap items-center gap-2 text-[11px] text-muted-foreground",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "rounded-full border border-border px-2 py-0.5 font-medium",
								children: KIND_LABEL[o.kind]
							}),
							o.note,
							o.external_url && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "size-3" })
						]
					})
				}, o.key))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-6 text-xs text-muted-foreground",
				children: "Beldium staff accounts are provisioned internally and are not available for public sign-up. Choosing an option identifies what you are applying for; it does not grant any access until Beldium or your company administrator approves it."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-7 flex flex-wrap gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					size: "lg",
					disabled: !option,
					onClick: () => option && next(option),
					children: option?.external_label ?? "Continue"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					size: "lg",
					variant: "ghost",
					onClick: () => navigate({ to: "/signin" }),
					children: "I already have an account"
				})]
			})
		]
	});
}
//#endregion
export { RolePage as component };
