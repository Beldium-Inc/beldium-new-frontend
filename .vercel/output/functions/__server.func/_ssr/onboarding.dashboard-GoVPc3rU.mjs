import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as ApiError } from "./client-CU6z9Orn.mjs";
import { M as useApplicationActivity, N as useApplicationMessages, U as useCurrentUser, W as useDashboard, X as useMarkMessagesRead, q as useDocumentRequirements, rt as usePostMessage } from "./queries-DekPZGz_.mjs";
import { S as useNavigate, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { At as FileText, C as ShieldCheck, D as Send, Jt as Clock, d as TriangleAlert, in as CircleCheck, r as Users, st as LoaderCircle } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Textarea } from "./textarea-kko37XEX.mjs";
import { n as DOCUMENT_STATUS_LABELS, t as APPLICATION_STATUS_LABELS } from "./types-CcAr6ZJC.mjs";
import { n as InfoRow, t as AuthShell } from "./ui-DI3yY_7P.mjs";
import { i as useOnboarding } from "./store-CUZIKR3c.mjs";
import { t as Progress } from "./progress-DOIEKRJF.mjs";
import { p as roleCatalogueFor } from "./data-CUA4ob17.mjs";
import { t as useApplicationContext } from "./application-f5_3Wnhk.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/onboarding.dashboard-GoVPc3rU.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var STATUS_COPY = {
	draft: {
		title: "Application in draft",
		body: "Finish the outstanding sections below and submit for verification.",
		tone: "border-border bg-muted/50",
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "size-5" })
	},
	under_review: {
		title: "Under review by the Beldium verification team",
		body: "Typical turnaround is 5 working days. You will be notified if anything further is needed.",
		tone: "border-brand/30 bg-brand-soft/60",
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "size-5" })
	},
	action_required: {
		title: "Information required",
		body: "Reviewers need more from you before verification can continue. The requested documents are listed below.",
		tone: "border-warning/50 bg-warning/15",
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "size-5" })
	},
	conditionally_approved: {
		title: "Conditionally verified",
		body: "You have limited platform access while the conditions below are outstanding.",
		tone: "border-warning/50 bg-warning/10",
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "size-5" })
	},
	verified: {
		title: "Organisation verified",
		body: "Full access has been granted to your compliance workspace.",
		tone: "border-success/50 bg-success/25",
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-5" })
	},
	rejected: {
		title: "Application not approved",
		body: "Your application was declined. The reviewer's notes are below; resolve them and resubmit.",
		tone: "border-danger/50 bg-danger/15",
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "size-5" })
	}
};
/** Backend `progress.sections` keys, in the order the flow presents them. */
var SECTION_LABELS = {
	account: "Organisation linked",
	organisation: "Organisation details",
	documents: "Required documents",
	personnel: "Personnel registered",
	inspection_capability: "Inspection capability",
	conflict_declaration: "Conflict declaration",
	declaration: "Declarations signed"
};
function OnboardingDashboard() {
	const { role, sector } = useOnboarding();
	const navigate = useNavigate();
	const dashboard = useDashboard();
	const { application, organisation, applicationId } = useApplicationContext();
	const currentUser = useCurrentUser();
	const requirements = useDocumentRequirements(applicationId);
	const messages = useApplicationMessages(applicationId);
	const postMessage = usePostMessage(applicationId);
	const markRead = useMarkMessagesRead(applicationId);
	const activity = useApplicationActivity(applicationId);
	const [reply, setReply] = (0, import_react.useState)("");
	const roleEntry = roleCatalogueFor(sector).find((r) => r.role === role);
	const row = dashboard.data?.applications.find((a) => a.application_id === applicationId) ?? dashboard.data?.applications[0];
	const status = row?.status ?? application?.status ?? "draft";
	const copy = STATUS_COPY[status];
	const progress = row?.progress ?? application?.progress;
	const pct = progress?.percent ?? 0;
	(0, import_react.useEffect)(() => {
		if (applicationId && (row?.unread_messages ?? 0) > 0) markRead.mutate();
	}, [applicationId, row?.unread_messages]);
	const requestedDocuments = (requirements.data ?? []).filter((r) => r.status === "requested");
	const conditions = (row?.conditional_requirements ?? application?.conditional_requirements ?? "").split("\n").map((line) => line.trim()).filter(Boolean);
	const reviewNotes = row?.review_notes ?? application?.review_notes ?? "";
	if (dashboard.isLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthShell, {
		eyebrow: "Onboarding workspace",
		title: "Loading your workspace",
		width: "lg",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-2 text-sm text-muted-foreground",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }), " Reading your application status…"]
		})
	});
	if (!row && !application) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthShell, {
		eyebrow: "Onboarding workspace",
		title: "No application yet",
		description: "Start your organisation application to open the verification workspace.",
		width: "lg",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				asChild: true,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/onboarding/application",
					children: "Start application"
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				asChild: true,
				variant: "outline",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/onboarding/join",
					children: "Join an existing organisation"
				})
			})]
		})
	});
	const firstName = currentUser.data?.first_name ?? "";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AuthShell, {
		eyebrow: "Onboarding workspace",
		title: `Welcome${firstName ? `, ${firstName}` : ""}`,
		description: roleEntry ? `${roleEntry.title} · permissions are provisioned once verification completes.` : "Complete your registration to gain access.",
		width: "lg",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: `rounded-[20px] border p-5 ${copy.tone}`,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-start justify-between gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "grid size-10 shrink-0 place-items-center rounded-[14px] bg-surface",
							children: copy.icon
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-display text-base font-semibold",
								children: copy.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 max-w-xl text-sm text-muted-foreground",
								children: copy.body
							}),
							application?.submitted_at && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1 text-xs text-muted-foreground",
								children: ["Submitted ", new Date(application.submitted_at).toLocaleString()]
							})
						] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium",
						children: APPLICATION_STATUS_LABELS[status]
					})]
				}),
				(row?.reference ?? application?.reference) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-4 text-xs text-muted-foreground",
					children: ["Reference ", row?.reference ?? application?.reference]
				}),
				status === "verified" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					className: "mt-4",
					onClick: () => navigate({ to: "/onboarding/welcome" }),
					children: "Open my workspace"
				}),
				(status === "draft" || status === "action_required" || status === "rejected") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					className: "mt-4",
					asChild: true,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/onboarding/application",
						children: status === "draft" ? `Continue application (${pct}% done)` : "Update application"
					})
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-6 grid gap-5 lg:grid-cols-[1.4fr_1fr]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-[20px] border border-border p-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-display text-sm font-semibold",
									children: "Registration progress"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-sm font-medium tabular-nums",
									children: [pct, "%"]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Progress, {
								value: pct,
								className: "mt-3"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-4 grid gap-2 sm:grid-cols-2",
								children: Object.entries(progress?.sections ?? {}).map(([key, done]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex items-center gap-2 text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `grid size-5 place-items-center rounded-full text-[10px] ${done ? "bg-success/60" : "bg-muted text-muted-foreground"}`,
										children: done ? "✓" : "–"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: done ? "" : "text-muted-foreground",
										children: SECTION_LABELS[key] ?? key
									})]
								}, key))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-5 flex flex-wrap gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										variant: "outline",
										size: "sm",
										asChild: true,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
											to: "/onboarding/application",
											children: "Continue application"
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										variant: "outline",
										size: "sm",
										asChild: true,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
											to: "/onboarding/join",
											children: "Organisation access"
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										variant: "outline",
										size: "sm",
										asChild: true,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
											to: "/onboarding/admin",
											children: "Administrator review"
										})
									})
								]
							})
						]
					}),
					requestedDocuments.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-[20px] border border-warning/50 p-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-sm font-semibold",
							children: "Documents requested by the reviewer"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-3 space-y-3",
							children: requestedDocuments.map((r) => {
								const document = application?.documents.find((d) => d.document_type === r.document_type);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-[14px] border border-border p-4",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm font-medium",
												children: r.title
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs text-muted-foreground",
												children: DOCUMENT_STATUS_LABELS[r.status]
											})]
										}),
										document?.request_message && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-1 text-sm text-muted-foreground",
											children: document.request_message
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											className: "mt-3",
											size: "sm",
											variant: "outline",
											asChild: true,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
												to: "/onboarding/application",
												children: "Upload in the application"
											})
										})
									]
								}, r.document_type);
							})
						})]
					}),
					conditions.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-[20px] border border-warning/50 p-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-sm font-semibold",
							children: "Conditions of your provisional access"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-3 space-y-2 text-sm text-muted-foreground",
							children: conditions.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "mt-1.5 size-1.5 shrink-0 rounded-full bg-warning" }), c]
							}, c))
						})]
					}),
					reviewNotes && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-[20px] border border-border p-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-sm font-semibold",
							children: "Reviewer notes"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-muted-foreground",
							children: reviewNotes
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-[20px] border border-border p-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-sm font-semibold",
							children: "Submitted details"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
									label: "Contact",
									value: `${currentUser.data?.first_name ?? ""} ${currentUser.data?.last_name ?? ""} · ${currentUser.data?.email ?? ""}`.trim()
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
									label: "Organisation",
									value: row?.organisation_name ?? organisation?.name ?? "-"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
									label: "Documents",
									value: `${row?.documents_submitted ?? 0} of ${row?.documents_required ?? 0} required`
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
									label: "Personnel",
									value: `${row?.personnel_count ?? 0} registered`
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
									label: "Inspection capability",
									value: application?.inspection_capability?.conducts_physical_inspections ? "Declared" : "Not declared"
								})
							]
						})]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-[20px] border border-border p-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-display text-sm font-semibold",
								children: "Permissions granted"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-3 space-y-2 text-xs text-muted-foreground",
								children: (roleEntry?.permissions ?? []).map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex items-center gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "size-3.5" }),
										" ",
										p,
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "ml-auto",
											children: status === "verified" ? "Active" : status === "conditionally_approved" ? "Limited" : "Pending"
										})
									]
								}, p))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-[11px] text-muted-foreground",
								children: "Role permissions are a local catalogue; the API does not publish a per-role permission list."
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-[20px] border border-border p-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-display text-sm font-semibold",
								children: "Activity"
							}),
							activity.isLoading && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-3 flex items-center gap-2 text-xs text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-3.5 animate-spin" }), " Loading…"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
								className: "mt-3 space-y-3",
								children: [(activity.data?.results ?? []).slice(0, 8).map((entry) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "border-l-2 border-border pl-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm",
										children: entry.description
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-0.5 text-[11px] text-muted-foreground",
										children: [
											entry.actor,
											" · ",
											new Date(entry.created_at).toLocaleString()
										]
									})]
								}, entry.id)), (activity.data?.results ?? []).length === 0 && !activity.isLoading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
									className: "text-xs text-muted-foreground",
									children: "No activity recorded yet."
								})]
							}),
							(activity.data?.count ?? 0) > 8 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-3 text-[11px] text-muted-foreground",
								children: [
									"Showing the 8 most recent of ",
									activity.data?.count,
									"."
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-[20px] border border-border p-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-display text-sm font-semibold",
								children: "Messages"
							}),
							messages.isLoading && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-3 flex items-center gap-2 text-xs text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-3.5 animate-spin" }), " Loading…"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
								className: "mt-3 space-y-3",
								children: [(messages.data ?? []).map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "border-l-2 border-border pl-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm",
										children: m.body
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-0.5 text-[11px] text-muted-foreground",
										children: [
											m.author_email,
											" · ",
											new Date(m.created_at).toLocaleString()
										]
									})]
								}, m.id)), (messages.data ?? []).length === 0 && !messages.isLoading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
									className: "text-xs text-muted-foreground",
									children: "No messages yet."
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-3 space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
									rows: 2,
									placeholder: "Message the review team.",
									value: reply,
									onChange: (e) => setReply(e.target.value)
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									size: "sm",
									disabled: postMessage.isPending || !applicationId,
									onClick: async () => {
										if (reply.trim().length < 2) {
											toast.error("Write a message before sending.");
											return;
										}
										try {
											await postMessage.mutateAsync(reply.trim());
											setReply("");
											toast.success("Message sent to the review team.");
										} catch (error) {
											toast.error(error instanceof ApiError ? error.message : "That message could not be sent.");
										}
									},
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "mr-1 size-3.5" }),
										" ",
										postMessage.isPending ? "Sending…" : "Send"
									]
								})]
							})
						]
					})
				]
			})]
		})]
	});
}
//#endregion
export { OnboardingDashboard as component };
