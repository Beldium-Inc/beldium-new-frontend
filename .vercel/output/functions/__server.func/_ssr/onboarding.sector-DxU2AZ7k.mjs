import { i as __toESM } from "../_runtime.mjs";
import { t as COMPLIANCE_SITE_VERTICALS } from "./verticals-qj1aJwpj.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { S as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { d as qcUrl, f as warehouseUrl, l as isWarehouseHost, s as isQcHost } from "./hosts-Drzi0nGq.mjs";
import { i as ProgressHeader, r as OptionCard, t as AuthShell } from "./ui-DI3yY_7P.mjs";
import { i as useOnboarding } from "./store-CUZIKR3c.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/onboarding.sector-DxU2AZ7k.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function SectorPage() {
	const { sector, setSector } = useOnboarding();
	const navigate = useNavigate();
	const selected = sector ?? "mining";
	const siteSector = isQcHost() ? "quality" : isWarehouseHost() ? "warehousing" : null;
	import_react.useEffect(() => {
		if (siteSector) {
			setSector(siteSector);
			navigate({
				to: "/onboarding/role",
				replace: true
			});
		}
	}, []);
	if (siteSector) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AuthShell, {
		title: "Which sector are you joining?",
		description: "Choose the one your organisation or practice operates in; this scopes the application you complete next.",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProgressHeader, {
				step: 1,
				total: 6,
				onBack: () => navigate({ to: "/" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [COMPLIANCE_SITE_VERTICALS.map((v) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OptionCard, {
					active: selected === v.slug,
					title: v.name,
					description: v.tagline,
					onClick: () => setSector(v.slug),
					meta: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-[11px] text-muted-foreground",
						children: [
							v.roles.length,
							" roles · ",
							v.roles.map((r) => r.label).join(", ")
						]
					})
				}, v.slug)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OptionCard, {
					active: selected === "quality",
					title: "Quality & Control oversight",
					description: "For government regulators and oversight agencies: request read-only access to Quality & Control, or join your agency's regulator account.",
					onClick: () => setSector("quality"),
					meta: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[11px] text-muted-foreground",
						children: "Regulators only · Regulatory access, Join your agency"
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-7 flex flex-wrap gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					size: "lg",
					onClick: () => {
						setSector(selected);
						navigate({ to: "/onboarding/role" });
					},
					children: "Continue"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					size: "lg",
					variant: "ghost",
					onClick: () => navigate({ to: "/signin" }),
					children: "I already have an account"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-5 text-sm text-muted-foreground",
				children: [
					"Registering a laboratory or joining as a Q&C professional?",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: qcUrl("/onboarding/sector"),
						className: "font-semibold text-brand underline",
						children: "Apply on the Quality & Control site"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-2 text-sm text-muted-foreground",
				children: [
					"Running a warehouse, depot or bonded store?",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: warehouseUrl("/onboarding/sector"),
						className: "font-semibold text-brand underline",
						children: "Register on the warehouse operator site"
					})
				]
			})
		]
	});
}
//#endregion
export { SectorPage as component };
