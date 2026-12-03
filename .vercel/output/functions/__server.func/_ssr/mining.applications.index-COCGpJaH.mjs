import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as ApiError } from "./client-CU6z9Orn.mjs";
import { n as useAuth } from "./auth-Vm7pVrJ0.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { A as useMiningApplications, G as useReleaseApplication, M as useMiningCapabilities, u as useClaimApplication } from "./mining-queries-CklOos_r.mjs";
import { i as StatusChip } from "./chips-Bi7SYxYa.mjs";
import { a as PageHeader, n as EmptyState, o as Panel } from "./primitives-7svkKvkz.mjs";
import { a as TableHeader, i as TableHead, n as TableBody, o as TableRow, r as TableCell, t as Table } from "./table-C0WYWEQX.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/mining.applications.index-COCGpJaH.js
var import_jsx_runtime = require_jsx_runtime();
var statusLabel = {
	pending: "Pending",
	under_review: "Under Review",
	approved: "Approved",
	rejected: "Rejected",
	info_requested: "Info Requested"
};
function ClaimCell({ application }) {
	const { user } = useAuth();
	const capabilities = useMiningCapabilities();
	const canDecide = Boolean(capabilities.data?.can_decide);
	const claim = useClaimApplication();
	const release = useReleaseApplication();
	const claimedByMe = Boolean(user && application.assigned_to === user.id);
	const claimedByOther = Boolean(application.assigned_to && !claimedByMe);
	const onClaim = async () => {
		try {
			await claim.mutateAsync(application.id);
			toast.success(`Claimed ${application.reference}`, { description: "Only you can review it now. Open the review to begin verification." });
		} catch (err) {
			toast.error(err instanceof ApiError && err.code === "already_claimed" ? "Someone else just claimed this application." : "Could not claim this application.", { description: err instanceof ApiError ? err.message : "Please try again." });
		}
	};
	const onRelease = async () => {
		try {
			await release.mutateAsync(application.id);
			toast.success(`Released ${application.reference}`);
		} catch (err) {
			toast.error("Could not release this application.", { description: err instanceof ApiError ? err.message : "Please try again." });
		}
	};
	if (claimedByOther) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: "text-sm text-muted-foreground",
		children: ["Claimed by ", application.assigned_to_name ?? "another reviewer"]
	});
	if (claimedByMe) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center justify-end gap-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			asChild: true,
			size: "sm",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/mining/applications/$applicationId",
				params: { applicationId: application.id },
				children: "Open review"
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			size: "sm",
			variant: "outline",
			disabled: release.isPending,
			onClick: () => void onRelease(),
			children: "Release"
		})]
	});
	if (application.status === "approved" || application.status === "rejected") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
		asChild: true,
		size: "sm",
		variant: "ghost",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/mining/applications/$applicationId",
			params: { applicationId: application.id },
			children: "View history"
		})
	});
	if (!canDecide) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "text-sm text-muted-foreground",
		children: "Unclaimed"
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
		size: "sm",
		disabled: claim.isPending,
		onClick: () => void onClaim(),
		children: "Claim"
	});
}
function Page() {
	const { data, isPending, error } = useMiningApplications();
	const applications = data?.results ?? [];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		title: "Applications",
		description: "Mine site admission and amendment applications. Claim one to open its application, mining site and mining organisation for review. The first reviewer to claim it locks out every other compliance partner."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
		title: "Applications",
		bodyClassName: "p-0",
		children: isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "p-6 text-sm text-muted-foreground",
			children: "Loading applications…"
		}) : error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "p-6 text-sm text-destructive",
			children: error instanceof ApiError ? error.message : "Could not load applications."
		}) : applications.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
			title: "No applications yet",
			description: "Applications submitted by miners will appear here automatically."
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "overflow-x-auto",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Reference" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Site" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Type" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Mineral" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Status" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Submitted" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
					className: "text-right",
					children: "Reviewer"
				})
			] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: applications.map((app) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					className: "font-mono text-xs font-medium",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/mining/applications/$applicationId",
						params: { applicationId: app.id },
						className: "underline-offset-2 hover:underline",
						children: app.reference
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					className: "text-sm",
					children: app.site_name || "—"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					className: "text-sm capitalize",
					children: app.type || "—"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					className: "text-sm",
					children: app.mineral || "—"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusChip, { value: statusLabel[app.status] ?? app.status }) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					className: "text-sm text-muted-foreground",
					children: app.submitted_on ?? "—"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					className: "text-right",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClaimCell, { application: app })
				})
			] }, app.id)) })] })
		})
	})] });
}
//#endregion
export { Page as component };
