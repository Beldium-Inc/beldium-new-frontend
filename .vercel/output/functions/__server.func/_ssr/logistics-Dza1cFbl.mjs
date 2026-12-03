import { i as __toESM } from "../_runtime.mjs";
import { a as homeFor, o as roleIn } from "./verticals-qj1aJwpj.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { r as useSession } from "./session-kMVJ3CWi.mjs";
import { a as useQueryClient } from "../_libs/tanstack__react-query.mjs";
import { t as useSignOut } from "./sign-out-CsvLx1AH.mjs";
import { S as useNavigate, g as Outlet } from "../_libs/@tanstack/react-router+[...].mjs";
import { r as useApp, t as AppStateProvider } from "./store-CYv43-VL.mjs";
import { a as isSetupApproved, i as isLogisticsComplianceFirm, n as LOGISTICS_FIRM_SEAT, r as fetchAccountSetup, t as LOGISTICS_FIRM_PENDING_HOME } from "./setup-DP-drLV8.mjs";
import { n as rememberOnboardingSector, r as storedOnboardingRole } from "./store-CUZIKR3c.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/logistics-Dza1cFbl.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function LogisticsLayout() {
	const { session, hydrated } = useSession();
	const signOut = useSignOut();
	const navigate = useNavigate();
	const role = session?.vertical === "logistics" ? session.role : null;
	const valid = role !== null && roleIn("logistics", role) !== void 0;
	(0, import_react.useEffect)(() => {
		if (hydrated && !valid) navigate({ to: "/signin" });
	}, [
		hydrated,
		valid,
		navigate
	]);
	if (!hydrated || !valid) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted-foreground",
			children: hydrated ? "Redirecting to sign in…" : "Loading workspace…"
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		"data-vertical": "logistics",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppStateProvider, {
			role,
			onSignOut: signOut,
			children: role === "partner" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PartnerOutlet, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {})
		})
	});
}
/** Every partner page reads the signed-in company, so it has to be there first. */
function PartnerOutlet() {
	const { myCompany, isLoading, error } = useApp();
	const { signIn } = useSession();
	const navigate = useNavigate();
	const queryClient = useQueryClient();
	const [setupFailed, setSetupFailed] = (0, import_react.useState)(false);
	const needsRegistration = !isLoading && !myCompany && !error;
	(0, import_react.useEffect)(() => {
		if (!needsRegistration) return;
		let cancelled = false;
		setSetupFailed(false);
		fetchAccountSetup(queryClient).then((setup) => {
			if (cancelled) return;
			if (isLogisticsComplianceFirm(setup)) {
				if (isSetupApproved(setup)) {
					signIn("logistics", LOGISTICS_FIRM_SEAT);
					navigate({
						to: homeFor("logistics", LOGISTICS_FIRM_SEAT),
						replace: true
					});
				} else {
					rememberOnboardingSector("logistics");
					navigate({
						to: LOGISTICS_FIRM_PENDING_HOME,
						replace: true
					});
				}
				return;
			}
			navigate({
				to: "/onboarding/application",
				search: storedOnboardingRole() === "compliance-org" ? {} : { flow: "logistics-company" },
				replace: true
			});
		}).catch(() => {
			if (!cancelled) setSetupFailed(true);
		});
		return () => {
			cancelled = true;
		};
	}, [
		needsRegistration,
		navigate,
		queryClient,
		signIn
	]);
	if (myCompany) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {});
	const failed = Boolean(error) || setupFailed;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-screen flex-col items-center justify-center gap-3 bg-background",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted-foreground",
			children: failed ? "This workspace could not be loaded. Please try again." : isLoading ? "Loading workspace…" : "Checking your registration…"
		}), failed && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			className: "text-sm font-medium underline underline-offset-4",
			onClick: () => window.location.reload(),
			children: "Try again"
		})]
	});
}
//#endregion
export { LogisticsLayout as component };
