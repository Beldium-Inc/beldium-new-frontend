import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as ApiError } from "./client-CU6z9Orn.mjs";
import { K as useDecideJoinRequest, Y as useJoinCode, st as useRotateJoinCode, tt as useOrganisationJoinRequests } from "./queries-DekPZGz_.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { I as RefreshCw, Kt as Copy, st as LoaderCircle } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Textarea } from "./textarea-kko37XEX.mjs";
import { a as ORGANISATION_ADMIN_ROLES, i as MEMBERSHIP_ROLE_LABELS, r as JOIN_REQUEST_STATUS_LABELS, s as fullName, t as APPLICATION_STATUS_LABELS } from "./types-CcAr6ZJC.mjs";
import { t as AuthShell } from "./ui-DI3yY_7P.mjs";
import { t as useApplicationContext } from "./application-f5_3Wnhk.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/onboarding.admin-Cuk2t97p.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var STATUS_TONE = {
	approved: "border-success/50 bg-success/30",
	rejected: "border-danger/40 bg-danger/20",
	cancelled: "border-border bg-muted",
	pending: "border-warning/50 bg-warning/20"
};
function AdminReviewPage() {
	const { application, organisation, loading } = useApplicationContext();
	const isAdmin = ORGANISATION_ADMIN_ROLES.includes(organisation?.my_role ?? "other");
	const joinRequests = useOrganisationJoinRequests(isAdmin ? organisation?.id ?? null : null);
	const decide = useDecideJoinRequest();
	const [notes, setNotes] = (0, import_react.useState)({});
	const [deciding, setDeciding] = (0, import_react.useState)(null);
	const submitDecision = async (id, decision, requesterName) => {
		setDeciding(id);
		try {
			const updated = await decide.mutateAsync({
				id,
				decision,
				...notes[id]?.trim() ? { notes: notes[id].trim() } : {}
			});
			toast.success(updated.status === "approved" ? `${requesterName} now has access as ${MEMBERSHIP_ROLE_LABELS[updated.requested_role]}.` : `${requesterName}'s request was declined.`);
			setNotes((current) => ({
				...current,
				[id]: ""
			}));
		} catch (error) {
			toast.error(error instanceof ApiError ? error.message : "That decision could not be recorded.");
		} finally {
			setDeciding(null);
		}
	};
	if (loading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthShell, {
		eyebrow: "Organisation administrator",
		title: "Loading",
		width: "lg",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-2 text-sm text-muted-foreground",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }), " Reading your organisation…"]
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AuthShell, {
		eyebrow: "Organisation administrator",
		title: "Access requests & application review",
		description: "Administrators of a registered organisation approve or decline requests from colleagues, and can see the status of the organisation's own application.",
		width: "lg",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rounded-[20px] border border-border p-5",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-sm font-semibold",
						children: application?.organisation_profile?.name || organisation?.name || "Your organisation application"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-muted-foreground",
						children: [
							application?.reference ? `Reference ${application.reference}` : "Not yet started",
							" ·",
							" ",
							application?.progress.documents.submitted ?? 0,
							" of",
							" ",
							application?.progress.documents.required ?? 0,
							" documents ·",
							" ",
							application?.personnel.length ?? 0,
							" personnel"
						]
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium",
						children: application ? APPLICATION_STATUS_LABELS[application.status] : "Draft"
					})]
				})
			}),
			!organisation && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-5 text-sm text-muted-foreground",
				children: [
					"You do not belong to an organisation yet.",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/onboarding/join",
						className: "font-medium text-brand underline",
						children: "Request access to one"
					}),
					" ",
					"or start an application."
				]
			}),
			organisation && !isAdmin && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-5 rounded-[14px] border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground",
				children: [
					"Only the owner or an administrator of ",
					organisation.name,
					" can review access requests. Your role here is ",
					MEMBERSHIP_ROLE_LABELS[organisation.my_role ?? "other"],
					"."
				]
			}),
			isAdmin && organisation && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(JoinCodeCard, { organisationId: organisation.id }),
			isAdmin && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-5 space-y-3",
				children: [
					joinRequests.isLoading && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "flex items-center gap-2 text-sm text-muted-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }), " Loading access requests…"]
					}),
					joinRequests.isError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-danger",
						children: joinRequests.error instanceof ApiError ? joinRequests.error.message : "Access requests could not be loaded."
					}),
					joinRequests.data?.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted-foreground",
						children: "No access requests yet."
					}),
					(joinRequests.data ?? []).map((request) => {
						const requesterName = fullName(request.requester);
						const busy = deciding === request.id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-[18px] border border-border p-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-start justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-display text-sm font-semibold",
											children: requesterName
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs text-muted-foreground",
											children: [
												MEMBERSHIP_ROLE_LABELS[request.requested_role],
												" · ",
												request.requester.email
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "mt-1 text-xs text-muted-foreground",
											children: [
												"Requesting access to ",
												request.organisation_name,
												" ·",
												" ",
												new Date(request.created_at).toLocaleDateString()
											]
										})
									] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `rounded-full border px-2.5 py-1 text-xs font-medium ${STATUS_TONE[request.status]}`,
										children: JOIN_REQUEST_STATUS_LABELS[request.status]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-3 rounded-[12px] bg-muted/50 px-4 py-3 text-sm text-muted-foreground",
									children: request.justification
								}),
								request.status === "pending" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-3 space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
										rows: 2,
										placeholder: "Decision note (visible to the requester)",
										value: notes[request.id] ?? "",
										onChange: (e) => setNotes({
											...notes,
											[request.id]: e.target.value
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											size: "sm",
											disabled: busy,
											onClick: () => void submitDecision(request.id, "approved", requesterName),
											children: busy ? "Saving…" : "Approve access"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											size: "sm",
											variant: "outline",
											disabled: busy,
											onClick: () => void submitDecision(request.id, "rejected", requesterName),
											children: "Decline"
										})]
									})]
								}) : request.decision_notes && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-3 text-xs text-muted-foreground",
									children: [
										"Decision note: ",
										request.decision_notes,
										request.decided_at ? ` · ${new Date(request.decided_at).toLocaleDateString()}` : ""
									]
								})
							]
						}, request.id);
					})
				]
			})
		]
	});
}
function JoinCodeCard({ organisationId }) {
	const joinCode = useJoinCode(organisationId);
	const rotate = useRotateJoinCode(organisationId);
	const copy = async (text, what) => {
		try {
			await navigator.clipboard.writeText(text);
			toast.success(`${what} copied.`);
		} catch {
			toast.error(`Could not copy the ${what.toLowerCase()}. Select it and copy it by hand.`);
		}
	};
	const replace = async () => {
		if (!window.confirm("Make a new join code? The current code and link stop working straight away. Requests already sent are not affected.")) return;
		try {
			await rotate.mutateAsync();
			toast.success("New join code ready. Share it with the people you want to invite.");
		} catch (error) {
			toast.error(error instanceof ApiError ? error.message : "The join code could not be changed.");
		}
	};
	const code = joinCode.data?.join_code ?? "";
	const shown = code.length > 4 ? `${code.slice(0, 4)}-${code.slice(4)}` : code;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-5 rounded-[20px] border border-border p-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-display text-sm font-semibold",
				children: "Invite colleagues with a code or link"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-xs text-muted-foreground",
				children: "Share either one with people who work for your organisation. They use it to send a request to join, and nobody gets access until you accept them here. You will get an email for every new request."
			}),
			joinCode.isLoading && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-4 flex items-center gap-2 text-sm text-muted-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }), " Loading the join code…"]
			}),
			joinCode.isError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-sm text-danger",
				children: joinCode.error instanceof ApiError ? joinCode.error.message : "The join code could not be loaded."
			}),
			joinCode.data && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 space-y-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "rounded-[12px] border border-border bg-muted/40 px-4 py-2 font-mono text-lg tracking-[0.25em]",
							children: shown
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							size: "sm",
							variant: "outline",
							onClick: () => void copy(code, "Code"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "size-3.5" }), " Copy code"]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "min-w-0 flex-1 truncate rounded-[12px] border border-border bg-muted/40 px-3 py-2 text-xs text-muted-foreground",
							children: joinCode.data.join_url
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							size: "sm",
							variant: "outline",
							onClick: () => void copy(joinCode.data.join_url, "Link"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "size-3.5" }), " Copy link"]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						size: "sm",
						variant: "ghost",
						disabled: rotate.isPending,
						onClick: () => void replace(),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "size-3.5" }), rotate.isPending ? "Making a new code…" : "Make a new code"]
					})
				]
			})
		]
	});
}
//#endregion
export { AdminReviewPage as component };
