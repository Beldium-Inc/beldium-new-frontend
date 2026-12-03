import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { S as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { i as ProgressHeader, r as OptionCard, t as AuthShell } from "./ui-DI3yY_7P.mjs";
import { i as useOnboarding } from "./store-CUZIKR3c.mjs";
import { r as joinsWithCode } from "./data-CUA4ob17.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/onboarding.path-Dn9Sw2tT.js
var import_jsx_runtime = require_jsx_runtime();
function PathPage() {
	const { orgPath, setOrgPath, sector, role } = useOnboarding();
	const navigate = useNavigate();
	const selected = orgPath ?? "new";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AuthShell, {
		title: "Register or Join an Organisation",
		description: "How would you like to continue?",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProgressHeader, {
				step: 3,
				total: 6,
				onBack: () => navigate({ to: "/onboarding/role" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OptionCard, {
					active: selected === "new",
					title: "Register a New Organisation",
					description: "Choose this if your organisation is not yet registered on Beldium.",
					onClick: () => setOrgPath("new")
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OptionCard, {
					active: selected === "existing",
					title: "Join an Existing Organisation",
					description: "Choose this if your company or institution is already registered.",
					onClick: () => setOrgPath("existing")
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-7",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					size: "lg",
					onClick: () => {
						setOrgPath(selected);
						navigate({ to: selected === "existing" && joinsWithCode(sector, role) ? "/onboarding/join" : "/onboarding/account" });
					},
					children: "Continue"
				})
			})
		]
	});
}
//#endregion
export { PathPage as component };
