import { a as homeFor, i as VERTICAL_BY_SLUG } from "./verticals-qj1aJwpj.mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { r as useSession } from "./session-kMVJ3CWi.mjs";
import { S as useNavigate, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { in as CircleCheck } from "../_libs/lucide-react.mjs";
import { t as AuthShell } from "./ui-DI3yY_7P.mjs";
import { i as useOnboarding } from "./store-CUZIKR3c.mjs";
import { p as roleCatalogueFor } from "./data-CUA4ob17.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/onboarding.welcome-VLOfyMLn.js
var import_jsx_runtime = require_jsx_runtime();
/**
* Maps an approved onboarding account onto the seat it gets inside a sector.
*
* Onboarding describes *what kind of entity you are* (a compliance organisation,
* an officer within one, a regulator body, an independent professional). Each
* vertical instead defines *seats* in its own registry, and the two taxonomies
* do not line up one to one, so this is where the translation lives.
*
* Every vertical lists its primary seat first (see src/lib/verticals.ts), which
* is the sensible default for anyone who is not joining as a regulator.
*/
function seatFor(sector, role) {
	const vertical = VERTICAL_BY_SLUG[sector];
	const primary = vertical.roles[0].id;
	if (role === "regulator-org" || role === "regulator-officer") return vertical.roles.find((r) => r.id === "regulator")?.id ?? primary;
	if (role === "logistics-company") return "partner";
	if (role === "participant" || role === "participant-member") {
		const applicantSeat = {
			mining: "miner",
			processing: "processor",
			warehousing: "operator",
			export: "exporter",
			marketplace: "buyer",
			logistics: "partner",
			quality: "miner"
		};
		return vertical.roles.find((r) => r.id === applicantSeat[sector])?.id ?? primary;
	}
	return primary;
}
function WelcomePage() {
	const { sector, role, application, account, markWelcomeSeen, capability } = useOnboarding();
	const { signIn } = useSession();
	const navigate = useNavigate();
	const entry = roleCatalogueFor(sector).find((r) => r.role === role);
	const enter = () => {
		const slug = sector ?? "mining";
		const seat = seatFor(slug, role);
		markWelcomeSeen();
		signIn(slug, seat);
		navigate({ to: homeFor(slug, seat) });
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AuthShell, {
		eyebrow: "Verification complete",
		title: "You're verified: welcome to Beldium",
		description: `${application.legalName || account.fullName || "Your account"} has passed verification. Your workspace is provisioned with the permissions for your role.`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start gap-3 rounded-[20px] border border-success/50 bg-success/20 p-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "mt-0.5 size-6" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-display text-sm font-semibold",
					children: entry?.title ?? "Verified user"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-1 text-sm text-muted-foreground",
					children: [
						application.ref ? `Application ${application.ref} approved.` : "Account approved.",
						" ",
						"Verified checks: identity, email, phone, statutory documents",
						capability.offersInspection ? ", inspection accreditation" : "",
						"."
					]
				})] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6 grid gap-3 sm:grid-cols-2",
				children: (entry?.permissions ?? []).map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-[14px] border border-border px-4 py-3 text-sm",
					children: [p, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mt-0.5 block text-[11px] text-success-foreground/70 text-muted-foreground",
						children: "Active"
					})]
				}, p))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-7 flex flex-wrap gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					size: "lg",
					onClick: enter,
					children: "Enter my workspace"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					size: "lg",
					variant: "ghost",
					asChild: true,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/onboarding/dashboard",
						children: "Back to onboarding status"
					})
				})]
			})
		]
	});
}
//#endregion
export { WelcomePage as component };
