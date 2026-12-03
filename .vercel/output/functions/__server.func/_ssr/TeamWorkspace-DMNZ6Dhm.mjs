import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { K as useDecideJoinRequest, Q as useMyOrganisations, U as useCurrentUser, Y as useJoinCode, dt as useSuspendMember, et as useOrganisationInvitations, ft as useUpdateMember, it as useRemoveMember, j as useActivateMember, nt as useOrganisationMembers, ot as useRevokeInvitation, st as useRotateJoinCode, tt as useOrganisationJoinRequests, z as useCreateInvitation } from "./queries-DekPZGz_.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { C as ShieldCheck, I as RefreshCw, Kt as Copy, o as UserMinus, ot as Lock, rt as MailPlus } from "../_libs/lucide-react.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { t as Textarea } from "./textarea-kko37XEX.mjs";
import { a as ORGANISATION_ADMIN_ROLES, i as MEMBERSHIP_ROLE_LABELS, r as JOIN_REQUEST_STATUS_LABELS, s as fullName } from "./types-CcAr6ZJC.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-Dg1urBTx.mjs";
import { i as TabsTrigger, n as TabsContent, r as TabsList, t as Tabs } from "./tabs-CCJRliUM.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/TeamWorkspace-DMNZ6Dhm.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/** Roles an administrator can hand out. Ownership moves through its own workflow. */
var ASSIGNABLE_ROLES = Object.keys(MEMBERSHIP_ROLE_LABELS).filter((r) => r !== "owner");
var INVITE_DAYS = 14;
function errorText(err) {
	return err instanceof Error ? err.message : "Please try again.";
}
function fmt(value) {
	if (!value) return "—";
	const t = Date.parse(value);
	return Number.isNaN(t) ? value : new Date(t).toLocaleDateString("en-GB", {
		day: "numeric",
		month: "short",
		year: "numeric"
	});
}
/** The company the signed-in user belongs to, and whether they administer it. */
function useMyCompany() {
	const organisations = useMyOrganisations();
	const organisation = (organisations.data?.results ?? []).find((o) => o.my_role) ?? null;
	return {
		organisation,
		isAdmin: ORGANISATION_ADMIN_ROLES.includes(organisation?.my_role ?? "other"),
		loading: organisations.isPending
	};
}
/**
* Shown wherever a staff member reaches something only an administrator may
* do: "Only your company admin can do this", naming the admins.
*/
function AdminOnlyNotice({ action = "do this" }) {
	const { organisation } = useMyCompany();
	const admins = (useOrganisationMembers(organisation?.id ?? null).data ?? []).filter((m) => m.is_active && ORGANISATION_ADMIN_ROLES.includes(m.role)).map((m) => fullName(m.user));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-start gap-2.5 rounded-lg border border-border bg-muted/60 px-4 py-3 text-sm",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "mt-0.5 size-4 shrink-0 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
			"Only your company admin can ",
			action,
			".",
			admins.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				" Ask ",
				admins.join(" or "),
				"."
			] })
		] })]
	});
}
function Card({ title, description, actions, children, bodyClass }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "rounded-lg border border-border bg-card shadow-sm",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-3.5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-sm font-semibold",
				children: title
			}), description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-0.5 text-xs text-muted-foreground",
				children: description
			})] }), actions]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: cn("p-5", bodyClass),
			children
		})]
	});
}
function Badge({ tone, children }) {
	const cls = {
		ok: "border-success/60 bg-success/30 text-success-foreground",
		warn: "border-warning/60 bg-warning/25 text-warning-foreground",
		muted: "border-border bg-muted text-muted-foreground",
		brand: "border-brand/30 bg-brand-soft text-brand"
	}[tone];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("inline-flex rounded-full border px-2.5 py-0.5 text-xs font-medium", cls),
		children
	});
}
function TeamWorkspace() {
	const { organisation, isAdmin, loading } = useMyCompany();
	if (loading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "py-10 text-center text-sm text-muted-foreground",
		children: "Loading your team…"
	});
	if (!organisation) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
		title: "Team",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted-foreground",
			children: "Your account is not linked to a company yet. Register your company or join one with the code your administrator shared, from the onboarding screen."
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex flex-wrap items-end justify-between gap-3",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[11px] font-semibold tracking-wider text-muted-foreground uppercase",
					children: "Company"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display text-2xl font-semibold tracking-tight",
					children: "Team"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-1 text-sm text-muted-foreground",
					children: [
						organisation.name,
						organisation.beldium_id ? ` · ${organisation.beldium_id}` : "",
						" · you are",
						" ",
						MEMBERSHIP_ROLE_LABELS[organisation.my_role ?? "other"]
					]
				})
			] })
		}), isAdmin ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminTeam, { organisation }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StaffTeam, { organisation })]
	});
}
function StaffTeam({ organisation }) {
	const active = (useOrganisationMembers(organisation.id).data ?? []).filter((m) => m.is_active);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminOnlyNotice, { action: "invite people, approve join requests or change roles" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
		title: `Members (${active.length})`,
		bodyClass: "p-0",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "divide-y divide-border",
			children: active.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "flex items-center justify-between gap-3 px-5 py-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-sm font-medium",
					children: fullName(m.user)
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
					tone: ORGANISATION_ADMIN_ROLES.includes(m.role) ? "brand" : "muted",
					children: MEMBERSHIP_ROLE_LABELS[m.role]
				})]
			}, m.id))
		})
	})] });
}
function AdminTeam({ organisation }) {
	const pending = (useOrganisationJoinRequests(organisation.id).data ?? []).filter((r) => r.status === "pending").length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
		defaultValue: pending > 0 ? "requests" : "members",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsList, {
				className: "flex-wrap",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
						value: "members",
						children: "Members"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsTrigger, {
						value: "requests",
						children: ["Join requests", pending > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "ml-1.5 rounded-full bg-warning px-1.5 text-[11px] font-semibold text-warning-foreground",
							children: pending
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
						value: "invites",
						children: "Invitations"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
						value: "code",
						children: "Join code"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
				value: "members",
				className: "mt-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MembersPanel, { organisation })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
				value: "requests",
				className: "mt-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(JoinRequestsPanel, { organisationId: organisation.id })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
				value: "invites",
				className: "mt-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InvitationsPanel, { organisationId: organisation.id })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
				value: "code",
				className: "mt-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(JoinCodePanel, { organisationId: organisation.id })
			})
		]
	});
}
function MembersPanel({ organisation }) {
	const me = useCurrentUser();
	const members = useOrganisationMembers(organisation.id);
	const update = useUpdateMember(organisation.id);
	const suspend = useSuspendMember(organisation.id);
	const activate = useActivateMember(organisation.id);
	const remove = useRemoveMember(organisation.id);
	const rows = members.data ?? [];
	const activeAdmins = rows.filter((m) => m.is_active && ORGANISATION_ADMIN_ROLES.includes(m.role));
	const run = async (fn, done) => {
		try {
			await fn();
			toast.success(done);
		} catch (err) {
			toast.error("That change was not saved", { description: errorText(err) });
		}
	};
	/** The last administrator cannot be demoted, suspended or removed (BE-O7). */
	const isLastAdmin = (m) => m.is_active && ORGANISATION_ADMIN_ROLES.includes(m.role) && activeAdmins.length <= 1;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
		title: `Members (${rows.filter((m) => m.is_active).length} active)`,
		description: "Change a role, suspend access for a while, or remove someone from the company.",
		bodyClass: "p-0",
		children: members.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "p-5 text-sm text-muted-foreground",
			children: "Loading…"
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "overflow-x-auto",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
				className: "w-full text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
					className: "bg-muted/50 text-left text-xs text-muted-foreground",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-5 py-2.5 font-medium",
							children: "Person"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-5 py-2.5 font-medium",
							children: "Role"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-5 py-2.5 font-medium",
							children: "Status"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-5 py-2.5 font-medium",
							children: "Since"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-5 py-2.5 text-right font-medium",
							children: "Action"
						})
					] })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
					className: "divide-y divide-border",
					children: rows.map((m) => {
						const isOwner = m.role === "owner";
						const isMe = me.data?.id === m.user.id;
						const locked = isOwner || isLastAdmin(m);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
								className: "px-5 py-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "font-medium",
									children: [fullName(m.user), isMe && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "ml-1.5 text-xs text-muted-foreground",
										children: "(you)"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted-foreground",
									children: m.user.email
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-5 py-3",
								children: locked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
									tone: "brand",
									children: MEMBERSHIP_ROLE_LABELS[m.role]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
									value: m.role,
									onValueChange: (role) => run(() => update.mutateAsync({
										membershipId: m.id,
										role
									}), `${fullName(m.user)} is now ${MEMBERSHIP_ROLE_LABELS[role]}`),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
										className: "h-8 w-52",
										"aria-label": `Role of ${fullName(m.user)}`,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: ASSIGNABLE_ROLES.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: r,
										children: MEMBERSHIP_ROLE_LABELS[r]
									}, r)) })]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-5 py-3",
								children: m.is_active ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
									tone: "ok",
									children: "Active"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
									tone: "warn",
									children: "Suspended"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-5 py-3 text-xs",
								children: fmt(m.created_at)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-5 py-3 text-right",
								children: locked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs text-muted-foreground",
									children: isOwner ? "Company owner" : "Last administrator"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex justify-end gap-2",
									children: [m.is_active ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "sm",
										variant: "outline",
										onClick: () => run(() => suspend.mutateAsync(m.id), "Access suspended"),
										children: "Suspend"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "sm",
										variant: "outline",
										onClick: () => run(() => activate.mutateAsync(m.id), "Access restored"),
										children: "Restore"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "sm",
										variant: "ghost",
										"aria-label": `Remove ${fullName(m.user)}`,
										onClick: () => {
											if (window.confirm(`Remove ${fullName(m.user)} from ${organisation.name}? They lose access straight away.`)) run(() => remove.mutateAsync(m.id), "Member removed");
										},
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserMinus, { className: "size-4" })
									})]
								})
							})
						] }, m.id);
					})
				})]
			})
		})
	});
}
function JoinRequestsPanel({ organisationId }) {
	const requests = useOrganisationJoinRequests(organisationId);
	const decide = useDecideJoinRequest();
	const [notes, setNotes] = (0, import_react.useState)({});
	const rows = (0, import_react.useMemo)(() => [...requests.data ?? []].sort((a, b) => Number(b.status === "pending") - Number(a.status === "pending") || b.created_at.localeCompare(a.created_at)), [requests.data]);
	const act = async (id, decision) => {
		const note = (notes[id] ?? "").trim();
		if (decision === "rejected" && !note) {
			toast.error("Add a short reason", { description: "The person is told why they were declined." });
			return;
		}
		try {
			await decide.mutateAsync({
				id,
				decision,
				...note ? { notes: note } : {}
			});
			toast.success(decision === "approved" ? "Request approved" : "Request declined");
		} catch (err) {
			toast.error("The decision was not saved", { description: errorText(err) });
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
		title: "Join requests",
		description: "People who used your join code. They see nothing of the company until you approve them, and join as Member unless you change their role afterwards.",
		bodyClass: "p-0",
		children: requests.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "p-5 text-sm text-muted-foreground",
			children: "Loading…"
		}) : rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "p-5 text-sm text-muted-foreground",
			children: "No one has asked to join yet."
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "divide-y divide-border",
			children: rows.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "space-y-2 px-5 py-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-medium",
							children: fullName(r.requester)
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-muted-foreground",
							children: [
								r.requester.email,
								" · asked ",
								fmt(r.created_at),
								" · as",
								" ",
								MEMBERSHIP_ROLE_LABELS[r.requested_role]
							]
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
							tone: r.status === "pending" ? "warn" : r.status === "approved" ? "ok" : "muted",
							children: JOIN_REQUEST_STATUS_LABELS[r.status]
						})]
					}),
					r.justification && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm text-muted-foreground",
						children: [
							"“",
							r.justification,
							"”"
						]
					}),
					r.status === "pending" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col gap-2 sm:flex-row sm:items-end",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
							rows: 1,
							className: "min-h-9 sm:flex-1",
							placeholder: "Note (required to decline)",
							value: notes[r.id] ?? "",
							onChange: (e) => setNotes((n) => ({
								...n,
								[r.id]: e.target.value
							})),
							"aria-label": `Note for ${fullName(r.requester)}`
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								variant: "outline",
								disabled: decide.isPending,
								onClick: () => act(r.id, "rejected"),
								children: "Decline"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								disabled: decide.isPending,
								onClick: () => act(r.id, "approved"),
								children: "Approve"
							})]
						})]
					}) : r.decision_notes && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-muted-foreground",
						children: ["Note: ", r.decision_notes]
					})
				]
			}, r.id))
		})
	});
}
function InvitationsPanel({ organisationId }) {
	const invitations = useOrganisationInvitations(organisationId);
	const create = useCreateInvitation(organisationId);
	const revoke = useRevokeInvitation(organisationId);
	const [email, setEmail] = (0, import_react.useState)("");
	const [role, setRole] = (0, import_react.useState)("member");
	const send = async () => {
		const address = email.trim().toLowerCase();
		if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address)) {
			toast.error("Enter a valid email address");
			return;
		}
		const expires = new Date(Date.now() + INVITE_DAYS * 864e5).toISOString();
		try {
			await create.mutateAsync({
				email: address,
				role,
				expires_at: expires
			});
			toast.success(`Invitation sent to ${address}`);
			setEmail("");
		} catch (err) {
			toast.error("The invitation was not sent", { description: errorText(err) });
		}
	};
	const rows = [...invitations.data ?? []].sort((a, b) => b.created_at.localeCompare(a.created_at));
	const stateOf = (i) => i.accepted_at ? "Accepted" : i.revoked_at ? "Revoked" : Date.parse(i.expires_at) < Date.now() ? "Expired" : "Waiting";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
			title: "Invite someone",
			description: `They get an email with a link that works for ${INVITE_DAYS} days. Accepting it adds them with the role you pick, with no second approval.`,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-3 sm:flex-row sm:items-end",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5 sm:flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "invite-email",
							children: "Work email"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "invite-email",
							type: "email",
							value: email,
							onChange: (e) => setEmail(e.target.value),
							placeholder: "name@company.com"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5 sm:w-56",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "invite-role",
							children: "Role"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
							value: role,
							onValueChange: (v) => setRole(v),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
								id: "invite-role",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: ASSIGNABLE_ROLES.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: r,
								children: MEMBERSHIP_ROLE_LABELS[r]
							}, r)) })]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						disabled: create.isPending,
						onClick: send,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MailPlus, { className: "size-4" }), " Send invitation"]
					})
				]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
			title: "Sent invitations",
			bodyClass: "p-0",
			children: invitations.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "p-5 text-sm text-muted-foreground",
				children: "Loading…"
			}) : rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "p-5 text-sm text-muted-foreground",
				children: "No invitations sent yet."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "divide-y divide-border",
				children: rows.map((i) => {
					const state = stateOf(i);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex flex-wrap items-center justify-between gap-3 px-5 py-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-medium",
							children: i.email
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-muted-foreground",
							children: [
								MEMBERSHIP_ROLE_LABELS[i.role],
								" · sent ",
								fmt(i.created_at),
								" · expires",
								" ",
								fmt(i.expires_at)
							]
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
								tone: state === "Accepted" ? "ok" : state === "Waiting" ? "warn" : "muted",
								children: state
							}), state === "Waiting" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								variant: "ghost",
								disabled: revoke.isPending,
								onClick: () => revoke.mutateAsync(i.id).then(() => toast.success("Invitation revoked")).catch((err) => toast.error("Could not revoke", { description: errorText(err) })),
								children: "Revoke"
							})]
						})]
					}, i.id);
				})
			})
		})]
	});
}
function JoinCodePanel({ organisationId }) {
	const code = useJoinCode(organisationId);
	const rotate = useRotateJoinCode(organisationId);
	const copy = (text, what) => navigator.clipboard.writeText(text).then(() => toast.success(`${what} copied`)).catch(() => toast.error("Copy failed; select and copy it instead"));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
		title: "Join code",
		description: "Share this with colleagues so they can ask to join. Knowing it only lets someone ask; you still approve each request.",
		actions: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "size-4 text-muted-foreground" }),
		children: code.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted-foreground",
			children: "Loading…"
		}) : !code.data ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted-foreground",
			children: "The join code could not be loaded."
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "rounded-md border border-border bg-muted px-4 py-2 font-mono text-lg tracking-widest",
						children: code.data.join_code
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						size: "sm",
						variant: "outline",
						onClick: () => copy(code.data.join_code, "Code"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "size-4" }), " Copy code"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						size: "sm",
						variant: "outline",
						onClick: () => copy(code.data.join_url, "Link"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "size-4" }), " Copy link"]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center gap-3 border-t border-border pt-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					size: "sm",
					variant: "outline",
					disabled: rotate.isPending,
					onClick: () => {
						if (!window.confirm("Make a new code? The current code and every link built from it stop working.")) return;
						rotate.mutateAsync().then(() => toast.success("New join code issued")).catch((err) => toast.error("Could not issue a new code", { description: errorText(err) }));
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "size-4" }), " Issue a new code"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-xs text-muted-foreground",
					children: "Do this if the code reached someone it should not have."
				})]
			})]
		})
	});
}
//#endregion
export { TeamWorkspace as t };
