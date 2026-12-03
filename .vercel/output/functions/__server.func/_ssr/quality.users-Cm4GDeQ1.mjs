import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as ApiError } from "./client-CU6z9Orn.mjs";
import { $ as useOrganisationDirectory } from "./queries-DekPZGz_.mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { r as useBeldium } from "./store-CTEtNGpf.mjs";
import { t as AppShell } from "./shell-DFL8kWJu.mjs";
import { a as SectionTitle, c as Surface, i as Pill, r as PageHeader, s as StatusPill, t as EmptyState } from "./ui-DNnJ0tjK.mjs";
import { a as useDecideRoleAssignment, i as useCreateRoleAssignment, l as useRoleAssignments, o as useEndRoleAssignment, s as useQualityRoles, t as ServerPager } from "./server-pager-Bq065R8D.mjs";
import { t as ReasonDialog } from "./reason-dialog-DxdbI1MK.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/quality.users-Cm4GDeQ1.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var ORGANISATION_ROLES = [
	"SUP",
	"SMP",
	"INS",
	"LAB",
	"LOG",
	"EXP",
	"BYR"
];
var STATUS_FILTERS = [
	{
		value: "pending_approval",
		label: "Waiting for approval"
	},
	{
		value: "active",
		label: "Active"
	},
	{
		value: "ended",
		label: "Ended"
	},
	{
		value: "rejected",
		label: "Rejected"
	},
	{
		value: "",
		label: "All"
	}
];
function message(error) {
	return error instanceof ApiError ? error.message : "That did not go through. Please try again.";
}
function UsersPage() {
	const { canDo } = useBeldium();
	const canRead = canDo("users_and_roles", "read");
	const [status, setStatus] = import_react.useState("pending_approval");
	const [page, setPage] = import_react.useState(1);
	const assignments = useRoleAssignments({
		status,
		page
	}, canRead);
	const roles = useQualityRoles(canRead);
	if (!canRead) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Surface, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
		title: "Your role does not manage users and roles",
		hint: "Beldium Admin gives roles, the Q&C Partner approves them and the Technical Lead ends them."
	}) });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			eyebrow: "Access",
			title: "Users and roles",
			description: "A role gives no access until the Q&C Partner approves it. Assignments are never deleted: ending one removes access at once and keeps the record."
		}),
		canDo("users_and_roles", "create") ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GiveRoleForm, {}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Surface, {
			className: "mt-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
					title: "Role assignments",
					action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-wrap gap-2",
						children: STATUS_FILTERS.map((filter) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "sm",
							variant: status === filter.value ? "default" : "outline",
							onClick: () => {
								setStatus(filter.value);
								setPage(1);
							},
							children: filter.label
						}, filter.label))
					})
				}),
				assignments.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { title: "Loading…" }) : assignments.isError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { title: message(assignments.error) }) : assignments.data.results.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { title: "No assignments here" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "divide-y divide-border",
					children: assignments.data.results.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AssignmentRow, { row }, row.id))
				}),
				assignments.data ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ServerPager, {
					page,
					count: assignments.data.count,
					hasNext: Boolean(assignments.data.next),
					busy: assignments.isFetching,
					onPage: setPage
				}) : null
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Surface, {
			className: "mt-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
				title: "The 12 roles",
				hint: "From the access grid in the Build Pack (Figure 5). C create, R read, U update, A approve. * restricted view."
			}), roles.data ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-4 p-6 md:grid-cols-2 xl:grid-cols-3",
				children: roles.data.map((role) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-xl border border-border p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm font-semibold text-navy",
							children: [
								role.role_code,
								" · ",
								role.role_name
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
							tone: role.is_internal ? "navy" : "info",
							children: role.is_internal ? "Beldium" : "Outside"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-3 space-y-1 text-xs text-muted-foreground",
						children: Object.entries(role.grid).map(([record, actions]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: record.replace(/_/g, " ") }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-mono text-navy",
								children: [(actions ?? []).map((a) => a[0].toUpperCase()).join(""), role.restricted.includes(record) ? "*" : ""]
							})]
						}, record))
					})]
				}, role.role_code))
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { title: roles.isError ? message(roles.error) : "Loading…" })]
		})
	] });
}
function AssignmentRow({ row }) {
	const { canDo } = useBeldium();
	const decide = useDecideRoleAssignment();
	const end = useEndRoleAssignment();
	const [dialog, setDialog] = import_react.useState(null);
	const approve = async () => {
		try {
			await decide.mutateAsync({
				id: row.id,
				decision: "approve"
			});
			toast.success(`${row.role_code} approved for ${row.user_email}.`);
		} catch (error) {
			toast.error(message(error));
		}
	};
	const run = async (reason) => {
		try {
			if (dialog === "reject") {
				await decide.mutateAsync({
					id: row.id,
					decision: "reject",
					reason
				});
				toast.success("Assignment rejected.");
			} else {
				await end.mutateAsync({
					id: row.id,
					reason
				});
				toast.success("Assignment ended. Access is removed.");
			}
			return true;
		} catch (error) {
			toast.error(message(error));
			return false;
		}
	};
	const pending = row.status === "pending_approval";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-wrap items-start justify-between gap-3 px-6 py-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-semibold text-navy",
								children: row.user_name || row.user_email
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
								tone: "navy",
								children: row.role_code
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, { value: row.status })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 text-xs text-muted-foreground",
						children: [
							row.user_email,
							row.organisation_name ? ` · ${row.organisation_name}` : "",
							" · from ",
							row.valid_from,
							row.valid_to ? ` to ${row.valid_to}` : ""
						]
					}),
					row.decision_reason || row.end_reason ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 text-xs text-muted-foreground",
						children: ["Reason: ", row.end_reason || row.decision_reason]
					}) : null
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex gap-2",
				children: [pending && canDo("users_and_roles", "approve") ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					size: "sm",
					onClick: () => void approve(),
					disabled: decide.isPending,
					children: "Approve"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					size: "sm",
					variant: "outline",
					onClick: () => setDialog("reject"),
					children: "Reject"
				})] }) : null, row.status === "active" && canDo("users_and_roles", "update") ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					size: "sm",
					variant: "outline",
					onClick: () => setDialog("end"),
					children: "End"
				}) : null]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReasonDialog, {
				open: dialog !== null,
				onOpenChange: (open) => !open && setDialog(null),
				title: dialog === "reject" ? "Reject this role" : "End this role",
				description: dialog === "reject" ? "The person gets no access from this request." : "Access ends on the person's next request. The record is kept.",
				confirmLabel: dialog === "reject" ? "Reject" : "End role",
				busy: decide.isPending || end.isPending,
				onConfirm: run
			})
		]
	});
}
function GiveRoleForm() {
	const create = useCreateRoleAssignment();
	const roles = useQualityRoles();
	const [email, setEmail] = import_react.useState("");
	const [roleCode, setRoleCode] = import_react.useState("");
	const [organisationId, setOrganisationId] = import_react.useState("");
	const [validFrom, setValidFrom] = import_react.useState(() => (/* @__PURE__ */ new Date()).toISOString().slice(0, 10));
	const [validTo, setValidTo] = import_react.useState("");
	const needsOrganisation = roleCode !== "" && ORGANISATION_ROLES.includes(roleCode);
	const directory = useOrganisationDirectory({}, { enabled: needsOrganisation });
	const submit = async () => {
		if (!email.trim() || !roleCode) return;
		try {
			await create.mutateAsync({
				user_email: email.trim(),
				role_code: roleCode,
				organisation_id: needsOrganisation ? organisationId || null : null,
				valid_from: validFrom,
				valid_to: validTo || null
			});
			toast.success("Role requested. The Q&C Partner must approve it before it gives access.");
			setEmail("");
			setRoleCode("");
			setOrganisationId("");
			setValidTo("");
		} catch (error) {
			toast.error(message(error));
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Surface, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
		title: "Give a role",
		hint: "Beldium Admin only. It waits for the Q&C Partner."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		className: "grid gap-4 p-6 md:grid-cols-2 xl:grid-cols-5",
		onSubmit: (event) => {
			event.preventDefault();
			submit();
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-1.5 xl:col-span-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
					htmlFor: "role-email",
					children: "Person's email"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					id: "role-email",
					type: "email",
					value: email,
					onChange: (e) => setEmail(e.target.value)
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-1.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
					htmlFor: "role-code",
					children: "Role"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
					id: "role-code",
					value: roleCode,
					onChange: (e) => setRoleCode(e.target.value),
					className: "h-9 w-full rounded-md border border-input bg-background px-3 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: "",
						children: "Choose…"
					}), (roles.data ?? []).map((role) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
						value: role.role_code,
						children: [
							role.role_code,
							" · ",
							role.role_name
						]
					}, role.role_code))]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-1.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
					htmlFor: "role-from",
					children: "From"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					id: "role-from",
					type: "date",
					value: validFrom,
					onChange: (e) => setValidFrom(e.target.value)
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-1.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
					htmlFor: "role-to",
					children: "To (optional)"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					id: "role-to",
					type: "date",
					value: validTo,
					onChange: (e) => setValidTo(e.target.value)
				})]
			}),
			needsOrganisation ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-1.5 md:col-span-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
					htmlFor: "role-org",
					children: "Organisation (must be verified, and the person a member)"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
					id: "role-org",
					value: organisationId,
					onChange: (e) => setOrganisationId(e.target.value),
					className: "h-9 w-full rounded-md border border-input bg-background px-3 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: "",
						children: "Choose…"
					}), (directory.data?.results ?? []).map((org) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: org.id,
						children: org.name
					}, org.id))]
				})]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex items-end xl:col-span-5",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "submit",
					disabled: create.isPending || !email.trim() || !roleCode || needsOrganisation && !organisationId,
					children: create.isPending ? "Sending…" : "Request role"
				})
			})
		]
	})] });
}
var SplitComponent = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UsersPage, {}) });
//#endregion
export { SplitComponent as component };
