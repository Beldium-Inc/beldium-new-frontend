import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { n as useAuth } from "./auth-Vm7pVrJ0.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { i as TabsTrigger, n as TabsContent, r as TabsList, t as Tabs } from "./tabs-CCJRliUM.mjs";
import { A as useMiningApplications, B as useOrganisationVerification, M as useMiningCapabilities } from "./mining-queries-CklOos_r.mjs";
import { i as StatusChip } from "./chips-Bi7SYxYa.mjs";
import { a as PageHeader, n as EmptyState, o as Panel } from "./primitives-7svkKvkz.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/mining.organisations-Z9mhGfAT.js
var import_jsx_runtime = require_jsx_runtime();
var statusLabel = {
	draft: "Under Review",
	under_review: "Under Review",
	verified: "Verified",
	rejected: "Rejected",
	suspended: "Suspended"
};
/**
* Your own register of mining organisations. Nothing is decided here: the
* verification happens on the claimed application's review screen. In progress
* takes you back to verifications you have started; History lists the
* organisations you have decided.
*/
function Page() {
	const { user } = useAuth();
	const { data, isPending, error } = useOrganisationVerification();
	const applications = useMiningApplications();
	const capabilities = useMiningCapabilities();
	const seesAll = Boolean(capabilities.data?.is_staff);
	const apps = applications.data?.results ?? [];
	const decided = (o) => o.verification_status === "verified" || o.verification_status === "rejected";
	const claimedByMe = (o) => apps.find((a) => a.organisation === o.id && user && a.assigned_to === user.id) ?? null;
	const decidedByMe = (o) => Boolean(user && o.verified_by === user.id);
	const all = data?.results ?? [];
	const history = all.filter((o) => decided(o) && (seesAll || decidedByMe(o)));
	const inProgress = all.filter((o) => !decided(o) && (seesAll || claimedByMe(o)));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		title: "Mining Organisations",
		description: "The organisations you are verifying and have verified. Open an in-progress organisation to pick its verification up where you left it; the decision itself is made on the application's review screen."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
		defaultValue: "in-progress",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsList, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsTrigger, {
			value: "in-progress",
			children: [
				"In progress (",
				inProgress.length,
				")"
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsTrigger, {
			value: "history",
			children: [
				"History (",
				history.length,
				")"
			]
		})] }), ["in-progress", "history"].map((tab) => {
			const rows = tab === "history" ? history : inProgress;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
				value: tab,
				className: "mt-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
					title: "Organisations",
					bodyClassName: "p-0",
					children: [
						isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "p-5 text-sm text-muted-foreground",
							children: "Loading organisations…"
						}) : null,
						error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "p-5 text-sm text-destructive",
							children: "Could not load the register."
						}) : null,
						data && rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
							title: tab === "history" ? "You have not decided any organisations yet" : "No verifications in progress",
							...tab === "history" ? {} : { description: "Claim an application to begin verifying its organisation." }
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "divide-y divide-border",
							children: rows.map((org) => {
								const application = claimedByMe(org) ?? apps.find((a) => a.organisation === org.id) ?? null;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex flex-wrap items-start justify-between gap-4 px-5 py-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0 space-y-1",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-medium",
													children: org.name
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusChip, { value: statusLabel[org.verification_status] })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-xs text-muted-foreground",
												children: [
													org.beldium_id ?? "-",
													" · Organisation documents",
													" ",
													org.documents_verified,
													"/",
													org.documents_total,
													" verified · Sites",
													" ",
													org.sites_verified,
													"/",
													org.sites_total,
													" verified",
													application ? ` · ${application.reference}` : ""
												]
											}),
											!decided(org) && org.blockers.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
												className: "list-disc pl-4 text-xs text-muted-foreground",
												children: org.blockers.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: b }, b))
											}) : null,
											org.verification_status === "rejected" && org.rejection_reason ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-xs text-danger-foreground",
												children: ["Rejected: ", org.rejection_reason]
											}) : null
										]
									}), application ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										asChild: true,
										size: "sm",
										variant: tab === "history" ? "outline" : "default",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
											to: "/mining/applications/$applicationId",
											params: { applicationId: application.id },
											children: tab === "history" ? "View review" : "Continue verification"
										})
									}) : null]
								}, org.id);
							})
						})
					]
				})
			}, tab);
		})]
	})] });
}
//#endregion
export { Page as component };
