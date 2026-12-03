import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { S as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { C as ShieldCheck, at as LogOut, nt as Mail } from "../_libs/lucide-react.mjs";
import { r as useApp } from "./store-CYv43-VL.mjs";
import { a as KeyValue, c as Pill, f as ScoreBar, o as PageHeader, s as Panel, t as AppShell } from "./AppShell-Bs0XCgDv.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/logistics.operator.profile-BkNGYTIu.js
var import_jsx_runtime = require_jsx_runtime();
function ProfilePage() {
	const { session, signOut, companies, requests, canReview } = useApp();
	const navigate = useNavigate();
	const mine = companies.filter((c) => c.claim === "mine");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, {
		role: "operator",
		breadcrumbs: [{
			label: "Compliance Operations",
			to: "/logistics/operator"
		}, { label: "My profile" }],
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "My profile",
			description: "Your reviewer identity, permissions and current caseload."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-4 lg:grid-cols-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
				title: "Reviewer",
				className: "lg:col-span-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyValue, { items: [
						{
							label: "Name",
							value: session?.person ?? ""
						},
						{
							label: "Title",
							value: session?.title ?? ""
						},
						{
							label: "Organisation",
							value: session?.org ?? ""
						},
						{
							label: "Email",
							value: session?.email ?? ""
						},
						{
							label: "Reviewer code",
							value: "BLD-OPS-014"
						},
						{
							label: "Time zone",
							value: "Africa/Lagos (WAT)"
						}
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-5 flex flex-wrap gap-2",
						children: [canReview ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Pill, {
								tone: "success",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-3 w-3" }), " Can approve applications"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
								tone: "success",
								children: "Can verify documents"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
								tone: "success",
								children: "Can raise information requests"
							})
						] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
								tone: "warning",
								children: "Pending staff vetting"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
								tone: "neutral",
								children: "Approve applications: locked until vetted"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
								tone: "neutral",
								children: "Verify documents: locked until vetted"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
								tone: "neutral",
								children: "Raise information requests: locked until vetted"
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
							tone: "neutral",
							children: "Cannot edit partner company data"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-xs leading-5 text-muted-foreground",
						children: canReview ? "Your reviewer permissions were granted after Beldium staff vetted your compliance organisation." : "Your account has not been vetted by Beldium staff yet. Until it is, you can view the register and your caseload, but you cannot review partners, verify documents, raise information requests or record decisions."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => {
							signOut();
							navigate({ to: "/" });
						},
						className: "mt-6 inline-flex items-center gap-1.5 rounded-lg bg-[var(--brand)] px-3.5 py-2 text-xs font-medium text-white hover:bg-[var(--brand)]/90",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "h-3.5 w-3.5" }), " Log out of Beldium"]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
					title: "My caseload",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScoreBar, {
								label: "Cases assigned",
								value: Math.min(100, mine.length * 20),
								suffix: ` (${mine.length})`
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScoreBar, {
								label: "Open requests",
								value: Math.min(100, requests.filter((r) => r.status === "Open").length * 20),
								suffix: ""
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScoreBar, {
								label: "SLA adherence",
								value: 91
							})
						]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
					title: "Notification preferences",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "space-y-2 text-xs text-[var(--brand)]",
						children: [
							"Critical expiry alerts",
							"New application assignments",
							"Partner responses",
							"Weekly risk digest"
						].map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex items-center justify-between gap-2 rounded-lg bg-muted px-3 py-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-center gap-1.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "h-3.5 w-3.5 text-[var(--link)]" }),
									" ",
									p
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
								tone: "success",
								children: "On"
							})]
						}, p))
					})
				})]
			})]
		})]
	});
}
//#endregion
export { ProfilePage as component };
