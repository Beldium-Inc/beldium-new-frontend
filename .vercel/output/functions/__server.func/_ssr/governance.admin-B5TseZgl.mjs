import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { n as useAuth } from "./auth-Vm7pVrJ0.mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { D as Send, Kt as Copy, a as UserPlus, t as X } from "../_libs/lucide-react.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Textarea } from "./textarea-kko37XEX.mjs";
import { A as useGovernanceAudit, E as useDecideGovernanceMember, J as useResendGovernanceInvitation, L as useGovernanceInvitations, R as useGovernanceMe, Y as useRevokeGovernanceInvitation, a as PageHeader, b as useCreateGovernanceInvitation, c as StatusBadge, d as formatDateTime, f as humanise, i as Loading, l as errorMessage, m as selectClass, n as Field, o as Panel, r as LoadError, t as DataTable, u as formatDate, z as useGovernanceMembers } from "./ui-ndn5eUQo.mjs";
import { a as DialogHeader, n as DialogContent, o as DialogTitle, r as DialogDescription, t as Dialog } from "./dialog-DIo89e4g.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/governance.admin-B5TseZgl.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var ROLE_SCOPE = {
	super_admin: "Users, invitations and access configuration. No authoring or approval.",
	executive: "Oversight and policy approval; reads the audit trail.",
	analyst: "Research, policy drafting and impact analysis.",
	risk_officer: "Risks, controls and policy development; escalates risks.",
	reviewer: "Independent review of policies and verification of findings.",
	viewer: "Read only visibility of internal records."
};
var inviteLink = (token) => `${window.location.origin}/governance/invitation?token=${encodeURIComponent(token)}`;
function Admin() {
	const me = useGovernanceMe();
	const allowed = Boolean(me.data?.capabilities.manage_access);
	const canAudit = Boolean(me.data?.capabilities.view_audit);
	const members = useGovernanceMembers(allowed);
	const invitations = useGovernanceInvitations(allowed);
	const audit = useGovernanceAudit(canAudit);
	const [inviting, setInviting] = (0, import_react.useState)(false);
	const [deciding, setDeciding] = (0, import_react.useState)(null);
	if (me.data && !allowed) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadError, { error: /* @__PURE__ */ new Error("Administration is open to Super Administrators only.") });
	const pending = (members.data ?? []).filter((m) => m.status === "pending");
	const others = (members.data ?? []).filter((m) => m.status !== "pending");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Administration",
			desc: "Who has access to the governance workspace, in what role. Every change is written to the audit trail.",
			actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				onClick: () => setInviting(true),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, {}), " Invite user"]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-6 lg:grid-cols-3",
			children: [
				pending.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
					title: `Access requests (${pending.length})`,
					className: "lg:col-span-3",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
						cols: [
							"Person",
							"Organisation",
							"Requested role",
							"Scope",
							"Requested",
							""
						],
						rows: pending.map((m) => [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-medium",
								children: m.user.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs text-muted-foreground",
								children: m.user.email
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: m.organisation }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs text-muted-foreground",
								children: m.job_title
							})] }),
							m.role_label,
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs",
								children: m.scope.join(", ")
							}),
							formatDate(m.created_at),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								onClick: () => setDeciding(m),
								children: "Review"
							})
						])
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
					title: "Users",
					className: "lg:col-span-2",
					children: members.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Loading, {}) : members.error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadError, { error: members.error }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
						cols: [
							"Name",
							"Role",
							"Organisation",
							"Status",
							""
						],
						empty: "No members yet.",
						rows: others.map((m) => [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-medium",
								children: m.user.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs text-muted-foreground",
								children: m.user.email
							})] }),
							m.role_label,
							m.organisation,
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, {
								value: m.status,
								label: m.status_label
							}),
							m.status === "declined" ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								variant: "outline",
								onClick: () => setDeciding(m),
								children: "Manage"
							})
						])
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
					title: "Roles & permissions",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "space-y-3 text-sm",
						children: (me.data?.roles ?? []).map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "font-medium",
							children: r.label
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-xs text-muted-foreground",
							children: ROLE_SCOPE[r.id]
						})] }, r.id))
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
					title: "Invitations",
					className: "lg:col-span-3",
					children: invitations.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Loading, {}) : invitations.error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadError, { error: invitations.error }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InvitationTable, { rows: invitations.data })
				}),
				canAudit && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
					title: "Audit log",
					className: "lg:col-span-3",
					children: audit.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Loading, {}) : audit.error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadError, { error: audit.error }) : audit.data.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted-foreground",
						children: "No governance activity yet."
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "max-h-96 space-y-1.5 overflow-y-auto font-mono text-xs break-words text-muted-foreground",
						children: audit.data.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
							formatDateTime(a.created_at),
							" · ",
							a.actor,
							" · ",
							humanise(a.event),
							a.metadata["reference"] ? ` · ${a.metadata["reference"]}` : "",
							a.metadata["email"] ? ` · ${a.metadata["email"]}` : ""
						] }, a.id))
					})
				})
			]
		}),
		inviting && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InviteDialog, {
			onClose: () => setInviting(false),
			roles: me.data?.roles ?? []
		}),
		deciding && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DecideDialog, {
			member: deciding,
			roles: me.data?.roles ?? [],
			onClose: () => setDeciding(null)
		}, deciding.id)
	] });
}
function InvitationTable({ rows }) {
	const resend = useResendGovernanceInvitation();
	const revoke = useRevokeGovernanceInvitation();
	const [link, setLink] = (0, import_react.useState)(null);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
		cols: [
			"Recipient",
			"Role",
			"Organisation",
			"Status",
			"Sent",
			"Expires",
			""
		],
		empty: "No invitations yet.",
		rows: rows.map((i) => [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "font-medium",
				children: i.name
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "text-xs text-muted-foreground",
				children: i.email
			})] }),
			i.role_label,
			i.organisation,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, {
				value: i.status,
				label: i.status_label
			}),
			`${i.sent_count}×, ${formatDate(i.last_sent_at)}`,
			formatDate(i.expires_at),
			i.status === "pending" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex gap-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					size: "icon",
					variant: "ghost",
					title: "Resend with a fresh link",
					"aria-label": `Resend invitation to ${i.name}`,
					disabled: resend.isPending,
					onClick: () => resend.mutate(i.id, {
						onSuccess: (r) => {
							toast.success(`Invitation resent to ${r.email}`);
							if (r.token) setLink({
								email: r.email,
								url: inviteLink(r.token)
							});
						},
						onError: (e) => toast.error(errorMessage(e))
					}),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, {})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					size: "icon",
					variant: "ghost",
					title: "Revoke invitation",
					"aria-label": `Revoke invitation for ${i.name}`,
					disabled: revoke.isPending,
					onClick: () => revoke.mutate(i.id, {
						onSuccess: () => toast.success("Invitation revoked"),
						onError: (e) => toast.error(errorMessage(e))
					}),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {})
				})]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-xs text-muted-foreground",
				children: i.status === "accepted" ? `Accepted ${formatDate(i.accepted_at)}` : ""
			})
		])
	}), link && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LinkDialog, {
		email: link.email,
		url: link.url,
		onClose: () => setLink(null)
	})] });
}
function LinkDialog({ email, url, onClose }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open: true,
		onOpenChange: (v) => !v && onClose(),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "w-[calc(100%_-_2rem)] sm:max-w-lg",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Invitation sent" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogDescription, { children: [
					"An email is on its way to ",
					email,
					". This link is shown once; any earlier link no longer works."
				] })] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						readOnly: true,
						value: url,
						"aria-label": "Invitation link",
						onFocus: (e) => e.currentTarget.select()
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "outline",
						onClick: () => navigator.clipboard.writeText(url).then(() => toast.success("Link copied"), () => toast.error("Copy failed. Select the link and copy it.")),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, {}), " Copy"]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex justify-end",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: onClose,
						children: "Done"
					})
				})
			]
		})
	});
}
function InviteDialog({ onClose, roles }) {
	const create = useCreateGovernanceInvitation();
	const [role, setRole] = (0, import_react.useState)("analyst");
	const [sent, setSent] = (0, import_react.useState)(null);
	if (sent) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LinkDialog, {
		email: sent.email,
		url: sent.url,
		onClose
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open: true,
		onOpenChange: (v) => !v && onClose(),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "max-h-[90dvh] w-[calc(100%_-_2rem)] overflow-y-auto sm:max-w-lg",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Invite user" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: "The invitee signs in or creates a Beldium account with this exact email address, then accepts. The link expires in 14 days." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "space-y-4",
				onSubmit: (e) => {
					e.preventDefault();
					const data = new FormData(e.currentTarget);
					create.mutate({
						name: String(data.get("name") ?? "").trim(),
						email: String(data.get("email") ?? "").trim(),
						organisation: String(data.get("org") ?? "").trim(),
						role
					}, {
						onSuccess: (i) => setSent({
							email: i.email,
							url: inviteLink(i.token ?? "")
						}),
						onError: (err) => toast.error(errorMessage(err))
					});
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Full name",
						htmlFor: "invite-name",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "invite-name",
							name: "name",
							required: true,
							pattern: ".*\\S.*"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Work email",
						htmlFor: "invite-email",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "invite-email",
							name: "email",
							type: "email",
							required: true
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Organisation",
						htmlFor: "invite-org",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "invite-org",
							name: "org",
							required: true,
							defaultValue: "Beldium Internal",
							pattern: ".*\\S.*"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Role",
						htmlFor: "invite-role",
						hint: ROLE_SCOPE[role],
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							id: "invite-role",
							value: role,
							onChange: (e) => setRole(e.target.value),
							className: selectClass,
							children: roles.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: r.id,
								children: r.label
							}, r.id))
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex justify-end gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							variant: "outline",
							onClick: onClose,
							children: "Cancel"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "submit",
							disabled: create.isPending,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, {}), " Send invitation"]
						})]
					})
				]
			})]
		})
	});
}
function DecideDialog({ member, roles, onClose }) {
	const decide = useDecideGovernanceMember();
	const { user } = useAuth();
	const [role, setRole] = (0, import_react.useState)(member.role);
	const [notes, setNotes] = (0, import_react.useState)("");
	const self = user?.id === member.user.id;
	const run = (status, withRole = false) => decide.mutate({
		id: member.id,
		status,
		notes,
		...withRole ? { role } : {}
	}, {
		onSuccess: (m) => {
			toast.success(`${m.user.name}: ${m.status_label}, ${m.role_label}`);
			onClose();
		},
		onError: (e) => toast.error(errorMessage(e))
	});
	const profile = Object.entries(member.profile).filter(([k, v]) => k !== "declarations" && typeof v === "string" && v);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open: true,
		onOpenChange: (v) => !v && onClose(),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "max-h-[90dvh] w-[calc(100%_-_2rem)] overflow-y-auto sm:max-w-lg",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: member.user.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogDescription, { children: [
					member.user.email,
					" · ",
					member.status_label
				] })] }),
				profile.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
					className: "grid grid-cols-2 gap-2 rounded-md border p-3 text-xs",
					children: profile.map(([k, v]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "text-muted-foreground",
						children: humanise(k)
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: String(v) })] }, k))
				}),
				self ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground",
					children: "You cannot change your own access. Ask another Super Administrator."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Role",
							htmlFor: "decide-role",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								id: "decide-role",
								className: selectClass,
								value: role,
								onChange: (e) => setRole(e.target.value),
								children: roles.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: r.id,
									children: r.label
								}, r.id))
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Notes",
							htmlFor: "decide-notes",
							hint: member.status === "pending" ? "Required when declining." : void 0,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
								id: "decide-notes",
								value: notes,
								onChange: (e) => setNotes(e.target.value)
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap justify-end gap-2",
							children: [
								member.status === "pending" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "destructive",
									disabled: decide.isPending || !notes.trim(),
									onClick: () => run("declined"),
									children: "Decline"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									disabled: decide.isPending,
									onClick: () => run("active", true),
									children: ["Approve as ", roles.find((r) => r.id === role)?.label]
								})] }),
								member.status === "active" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "destructive",
									disabled: decide.isPending,
									onClick: () => run("suspended"),
									children: "Suspend"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									disabled: decide.isPending || role === member.role,
									onClick: () => run("active", true),
									children: "Change role"
								})] }),
								member.status === "suspended" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									disabled: decide.isPending,
									onClick: () => run("active", true),
									children: "Reactivate"
								})
							]
						})
					]
				})
			]
		})
	});
}
//#endregion
export { Admin as component };
