import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { I as useComplianceApplication } from "./queries-DekPZGz_.mjs";
import { S as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { in as CircleCheck, st as LoaderCircle } from "../_libs/lucide-react.mjs";
import { t as APPLICATION_STATUS_LABELS } from "./types-CcAr6ZJC.mjs";
import { n as InfoRow, t as AuthShell } from "./ui-DI3yY_7P.mjs";
import { i as useOnboarding } from "./store-CUZIKR3c.mjs";
import { t as useApplicationContext } from "./application-f5_3Wnhk.mjs";
import { t as Route } from "./onboarding.submitted-5uAPbkss.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/onboarding.submitted-eVmMsblM.js
var import_jsx_runtime = require_jsx_runtime();
function SubmittedPage() {
	const { role, professional, sector, account, regulator } = useOnboarding();
	const search = Route.useSearch();
	const navigate = useNavigate();
	const context = useApplicationContext();
	const requested = useComplianceApplication(search.id ?? null);
	const application = requested.data ?? context.application;
	const organisation = context.organisation;
	const isProfessional = role === "independent";
	if (role === "regulator-org") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SubmittedShell, {
		heading: "Access request sent",
		applicant: regulator.legalName || account.fullName,
		reference: regulator.ref || "REQ-PENDING",
		status: "Waiting for Beldium approval",
		submitted: "Just now",
		onSignIn: () => navigate({ to: "/signin" })
	});
	if (role === "participant") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SubmittedShell, {
		heading: "Company application received",
		applicant: account.fullName,
		reference: professional.ref || "APP-PENDING",
		status: "Under Review",
		submitted: "Just now",
		onSignIn: () => navigate({ to: "/signin" })
	});
	if (sector === "quality" && role === "compliance-officer") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SubmittedShell, {
		heading: "Professional application received",
		applicant: account.fullName,
		reference: search.reference ?? "Pending",
		status: "Under Review",
		submitted: "Just now",
		onSignIn: () => navigate({ to: "/signin" })
	});
	if (isProfessional) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SubmittedShell, {
		heading: "Professional application received",
		applicant: professional.fullName,
		reference: professional.ref || "APP-PENDING",
		status: "Under Review",
		submitted: "Just now",
		documentCount: 0,
		onSignIn: () => navigate({ to: "/signin" })
	});
	if (context.loading || requested.isLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthShell, {
		eyebrow: "Submission received",
		title: "Confirming your submission",
		width: "md",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-2 text-sm text-muted-foreground",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }), " Reading the submission back from the API…"]
		})
	});
	const submittedAt = application?.submitted_at ? new Date(application.submitted_at).toLocaleString() : "Just now";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SubmittedShell, {
		heading: "Organisation application received",
		applicant: application?.organisation_profile?.name ?? organisation?.name ?? "",
		reference: application?.reference ?? organisation?.beldium_id ?? "APP-PENDING",
		status: application ? APPLICATION_STATUS_LABELS[application.status] : "Under review",
		submitted: submittedAt,
		documentCount: application?.documents.length ?? 0,
		onSignIn: () => navigate({ to: "/signin" })
	});
}
function SubmittedShell({ heading, applicant, reference, status, submitted, documentCount, onSignIn }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AuthShell, {
		eyebrow: "Submission received",
		title: "Application submitted successfully",
		description: "Your application has been received by the Beldium verification team. You can sign in at any time to track progress, respond to information requests and view review activity.",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start gap-3 rounded-[20px] border border-success/50 bg-success/20 p-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "mt-0.5 size-6" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-display text-sm font-semibold",
					children: heading
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-1 text-sm text-muted-foreground",
					children: [applicant ? `${applicant}: ` : "", "we will contact you through the platform if anything further is required."]
				})] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 space-y-1 rounded-[18px] border border-border p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
						label: "Application reference",
						value: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold",
							children: reference
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
						label: "Status",
						value: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold uppercase tracking-wide",
							children: status
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
						label: "Submitted",
						value: submitted
					}),
					documentCount !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
						label: "Documents attached",
						value: `${documentCount}`
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-6 text-sm text-muted-foreground",
				children: "Operational compliance functions stay locked until Beldium completes verification. After approval, your Beldium Compliance ID is issued and only your approved capabilities are activated."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-7 flex flex-wrap gap-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					size: "lg",
					onClick: onSignIn,
					children: "Go to Sign In"
				})
			})
		]
	});
}
//#endregion
export { SubmittedPage as component };
