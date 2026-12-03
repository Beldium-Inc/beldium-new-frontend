import "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as ApiError } from "./client-CU6z9Orn.mjs";
import { a as useQueryClient, n as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { A as listGovernancePolicies, B as updateGovernanceMilestone, C as getGovernancePolicy, D as listGovernanceInvitations, E as listGovernanceFindings, F as requestGovernanceAccess, G as verifyGovernanceFinding, H as updateGovernanceRisk, I as resendGovernanceInvitation, L as revokeGovernanceInvitation, M as listGovernanceRisks, N as listGovernanceStakeholders, O as listGovernanceMembers, P as lookupGovernanceInvitation, R as setGovernanceRiskStatus, S as fetchGovernancePeople, T as listGovernanceDocuments, U as updateGovernanceStakeholder, V as updateGovernancePolicy, W as uploadGovernanceDocument, _ as escalateGovernanceRisk, a as createGovernanceAssessment, b as fetchGovernanceDashboard, c as createGovernanceMilestone, d as createGovernanceScenario, f as createGovernanceStakeholder, g as escalateGovernanceFinding, i as closeGovernanceFinding, j as listGovernanceReports, k as listGovernanceMilestones, l as createGovernancePolicy, n as acceptGovernanceInvitation, o as createGovernanceFinding, p as decideGovernanceMember, r as askGovernanceCopilot, s as createGovernanceInvitation, u as createGovernanceRisk, v as fetchGovernanceAudit, w as listGovernanceAssessments, x as fetchGovernanceMe, y as fetchGovernanceCompliance, z as transitionGovernancePolicy } from "./governance-dZkCN9Oi.mjs";
require_react();
var import_jsx_runtime = require_jsx_runtime();
var governanceKeys = {
	all: ["governance"],
	me: ["governance", "me"],
	people: ["governance", "people"],
	dashboard: (sector) => [
		"governance",
		"dashboard",
		sector
	],
	compliance: ["governance", "compliance"],
	audit: ["governance", "audit"],
	reports: ["governance", "reports"],
	policies: ["governance", "policies"],
	policy: (id) => [
		"governance",
		"policies",
		id
	],
	risks: ["governance", "risks"],
	findings: ["governance", "findings"],
	stakeholders: ["governance", "stakeholders"],
	milestones: ["governance", "milestones"],
	assessments: ["governance", "assessments"],
	documents: ["governance", "documents"],
	members: ["governance", "members"],
	invitations: ["governance", "invitations"],
	invitation: (token) => ["governance-invitation", token]
};
function useGovernanceMe(enabled = true) {
	return useQuery({
		queryKey: governanceKeys.me,
		queryFn: ({ signal }) => fetchGovernanceMe(signal),
		enabled
	});
}
/** True when the signed-in member's role holds the capability. False while loading. */
function useGovernanceCan(capability) {
	const { data } = useGovernanceMe();
	return Boolean(data?.capabilities[capability]);
}
var useGovernancePeople = () => useQuery({
	queryKey: governanceKeys.people,
	queryFn: ({ signal }) => fetchGovernancePeople(signal)
});
var useGovernanceDashboard = (sector) => useQuery({
	queryKey: governanceKeys.dashboard(sector),
	queryFn: ({ signal }) => fetchGovernanceDashboard(sector, signal)
});
var useGovernanceCompliance = () => useQuery({
	queryKey: governanceKeys.compliance,
	queryFn: ({ signal }) => fetchGovernanceCompliance(signal)
});
var useGovernanceAudit = (enabled) => useQuery({
	queryKey: governanceKeys.audit,
	queryFn: ({ signal }) => fetchGovernanceAudit(signal),
	enabled
});
var useGovernanceReports = () => useQuery({
	queryKey: governanceKeys.reports,
	queryFn: ({ signal }) => listGovernanceReports(signal)
});
var useGovernancePolicies = () => useQuery({
	queryKey: governanceKeys.policies,
	queryFn: ({ signal }) => listGovernancePolicies(signal)
});
var useGovernancePolicy = (id) => useQuery({
	queryKey: governanceKeys.policy(id ?? ""),
	queryFn: ({ signal }) => getGovernancePolicy(id, signal),
	enabled: Boolean(id)
});
var useGovernanceRisks = () => useQuery({
	queryKey: governanceKeys.risks,
	queryFn: ({ signal }) => listGovernanceRisks(signal)
});
var useGovernanceFindings = () => useQuery({
	queryKey: governanceKeys.findings,
	queryFn: ({ signal }) => listGovernanceFindings(signal)
});
var useGovernanceStakeholders = () => useQuery({
	queryKey: governanceKeys.stakeholders,
	queryFn: ({ signal }) => listGovernanceStakeholders(signal)
});
var useGovernanceMilestones = () => useQuery({
	queryKey: governanceKeys.milestones,
	queryFn: ({ signal }) => listGovernanceMilestones(signal)
});
var useGovernanceAssessments = () => useQuery({
	queryKey: governanceKeys.assessments,
	queryFn: ({ signal }) => listGovernanceAssessments(signal)
});
var useGovernanceDocuments = () => useQuery({
	queryKey: governanceKeys.documents,
	queryFn: ({ signal }) => listGovernanceDocuments(signal)
});
var useGovernanceMembers = (enabled) => useQuery({
	queryKey: governanceKeys.members,
	queryFn: ({ signal }) => listGovernanceMembers(signal),
	enabled
});
var useGovernanceInvitations = (enabled) => useQuery({
	queryKey: governanceKeys.invitations,
	queryFn: ({ signal }) => listGovernanceInvitations(signal),
	enabled
});
var useGovernanceInvitationPreview = (token) => useQuery({
	queryKey: governanceKeys.invitation(token),
	queryFn: () => lookupGovernanceInvitation(token),
	enabled: Boolean(token),
	retry: false
});
function useGovernanceWrite(fn) {
	const client = useQueryClient();
	return useMutation({
		mutationFn: fn,
		onSuccess: () => client.invalidateQueries({ queryKey: governanceKeys.all })
	});
}
var useCreateGovernancePolicy = () => useGovernanceWrite(createGovernancePolicy);
var useUpdateGovernancePolicy = () => useGovernanceWrite(({ id, body }) => updateGovernancePolicy(id, body));
var useTransitionGovernancePolicy = () => useGovernanceWrite(({ id, action, comment }) => transitionGovernancePolicy(id, action, comment));
var useCreateGovernanceRisk = () => useGovernanceWrite(createGovernanceRisk);
var useUpdateGovernanceRisk = () => useGovernanceWrite(({ id, body }) => updateGovernanceRisk(id, body));
var useEscalateGovernanceRisk = () => useGovernanceWrite(({ id, comment }) => escalateGovernanceRisk(id, comment));
var useSetGovernanceRiskStatus = () => useGovernanceWrite(({ id, status, comment }) => setGovernanceRiskStatus(id, status, comment));
var useCreateGovernanceFinding = () => useGovernanceWrite(createGovernanceFinding);
var useVerifyGovernanceFinding = () => useGovernanceWrite(({ id, comment }) => verifyGovernanceFinding(id, comment));
var useEscalateGovernanceFinding = () => useGovernanceWrite(({ id, comment }) => escalateGovernanceFinding(id, comment));
var useCloseGovernanceFinding = () => useGovernanceWrite(({ id, resolution }) => closeGovernanceFinding(id, resolution));
var useCreateGovernanceStakeholder = () => useGovernanceWrite(createGovernanceStakeholder);
var useUpdateGovernanceStakeholder = () => useGovernanceWrite(({ id, body }) => updateGovernanceStakeholder(id, body));
var useCreateGovernanceMilestone = () => useGovernanceWrite(createGovernanceMilestone);
var useUpdateGovernanceMilestone = () => useGovernanceWrite(({ id, body }) => updateGovernanceMilestone(id, body));
var useCreateGovernanceAssessment = () => useGovernanceWrite(createGovernanceAssessment);
var useCreateGovernanceScenario = () => useGovernanceWrite(createGovernanceScenario);
var useUploadGovernanceDocument = () => useGovernanceWrite(uploadGovernanceDocument);
var useAskGovernanceCopilot = () => useMutation({ mutationFn: askGovernanceCopilot });
var useDecideGovernanceMember = () => useGovernanceWrite(({ id, ...body }) => decideGovernanceMember(id, body));
var useCreateGovernanceInvitation = () => useGovernanceWrite(createGovernanceInvitation);
var useResendGovernanceInvitation = () => useGovernanceWrite(resendGovernanceInvitation);
var useRevokeGovernanceInvitation = () => useGovernanceWrite(revokeGovernanceInvitation);
var useAcceptGovernanceInvitation = () => useGovernanceWrite(acceptGovernanceInvitation);
var useRequestGovernanceAccess = () => useGovernanceWrite(requestGovernanceAccess);
var badgeVariants = cva("inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2", {
	variants: { variant: {
		default: "border-transparent bg-primary text-primary-foreground shadow hover:bg-primary/80",
		secondary: "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
		destructive: "border-transparent bg-destructive text-destructive-foreground shadow hover:bg-destructive/80",
		outline: "text-foreground"
	} },
	defaultVariants: { variant: "default" }
});
function Badge({ className, variant, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: cn(badgeVariants({ variant }), className),
		...props
	});
}
function PageHeader({ title, desc, actions }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mb-6 flex flex-wrap items-end justify-between gap-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-w-0",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-2xl font-semibold text-foreground sm:text-3xl",
				children: title
			}), desc && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 max-w-2xl text-sm text-muted-foreground",
				children: desc
			})]
		}), actions && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex flex-wrap gap-2",
			children: actions
		})]
	});
}
function Panel({ title, children, className, action }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: cn("min-w-0 rounded-xl border bg-card p-5 shadow-card", className),
		children: [title && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-4 flex flex-wrap items-center justify-between gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-lg font-semibold",
				children: title
			}), action]
		}), children]
	});
}
var tone = {
	good: "bg-success/15 text-success border-success/30",
	warn: "bg-warning/20 text-foreground border-warning/40",
	bad: "bg-destructive/12 text-destructive border-destructive/30",
	info: "bg-accent text-accent-foreground border-primary/20",
	muted: "bg-muted text-muted-foreground border-border"
};
var toneFor = {
	approved: "good",
	published: "good",
	verified: "good",
	active: "good",
	complete: "good",
	effective: "good",
	on_track: "good",
	accepted: "good",
	closed: "muted",
	archived: "muted",
	draft: "muted",
	not_started: "muted",
	internal: "muted",
	none: "muted",
	expired: "muted",
	submitted: "info",
	under_review: "info",
	recommended: "info",
	monitoring: "info",
	pending: "warn",
	revision_requested: "warn",
	pending_verification: "warn",
	partial: "warn",
	open: "warn",
	delayed: "warn",
	restricted: "warn",
	escalated: "bad",
	rejected: "bad",
	weak: "bad",
	suspended: "bad",
	declined: "bad",
	revoked: "bad",
	confidential: "bad"
};
function StatusBadge({ value, label }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
		variant: "outline",
		className: cn("font-medium whitespace-nowrap", tone[toneFor[value] ?? "muted"]),
		children: label ?? humanise(value)
	});
}
function humanise(value) {
	const text = value.replace(/_/g, " ");
	return text.charAt(0).toUpperCase() + text.slice(1);
}
function Stat({ label, value, hint, to }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
		to,
		className: "group rounded-xl border bg-card p-4 shadow-card transition hover:border-primary/40 hover:shadow-md",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "text-xs font-medium tracking-wide text-muted-foreground uppercase",
				children: label
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-2 font-display text-3xl font-semibold",
				children: value
			}),
			hint && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-1 text-xs text-muted-foreground group-hover:text-link",
				children: [hint, " →"]
			})
		]
	});
}
function DataTable({ cols, rows, empty }) {
	if (rows.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "py-6 text-center text-sm text-muted-foreground",
		children: empty ?? "No records yet."
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "overflow-x-auto",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
			className: "w-full text-sm",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", {
				className: "border-b text-left text-xs tracking-wide text-muted-foreground uppercase",
				children: cols.map((c, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
					className: "px-3 py-2 font-medium whitespace-nowrap",
					children: c
				}, `${c}-${i}`))
			}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: rows.map((r, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", {
				className: "border-b last:border-0 hover:bg-muted/50",
				children: r.map((c, j) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
					className: "px-3 py-2.5 align-middle",
					children: c
				}, j))
			}, i)) })]
		})
	});
}
var riskTone = (score) => score >= 15 ? "bg-destructive text-destructive-foreground" : score >= 9 ? "bg-warning text-foreground" : score >= 5 ? "bg-chart-2 text-primary-foreground" : "bg-success text-primary-foreground";
function Loading({ label = "Loading…" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "py-10 text-center text-sm text-muted-foreground",
		children: label
	});
}
function LoadError({ error }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		role: "alert",
		className: "rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive",
		children: errorMessage(error)
	});
}
function errorMessage(error) {
	if (error instanceof ApiError) {
		const fields = error.fieldErrors();
		const first = Object.values(fields)[0];
		return first ? `${error.message} ${first}` : error.message;
	}
	return error instanceof Error ? error.message : "Something went wrong.";
}
function formatDate(value) {
	if (!value) return "";
	return new Date(value.length === 10 ? `${value}T00:00:00` : value).toLocaleDateString("en-GB", {
		day: "2-digit",
		month: "short",
		year: "numeric"
	});
}
function formatDateTime(value) {
	return new Date(value).toLocaleString("en-GB", {
		day: "2-digit",
		month: "short",
		year: "numeric",
		hour: "2-digit",
		minute: "2-digit"
	});
}
var selectClass = "h-9 w-full rounded-md border border-input bg-background px-3 text-sm shadow-xs focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none";
function Field({ label, htmlFor, children, hint }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-1.5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
				htmlFor,
				className: "text-sm font-medium",
				children: label
			}),
			children,
			hint && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-muted-foreground",
				children: hint
			})
		]
	});
}
//#endregion
export { useUpdateGovernancePolicy as $, useGovernanceAudit as A, useGovernanceMilestones as B, useCreateGovernanceRisk as C, useEscalateGovernanceFinding as D, useDecideGovernanceMember as E, useGovernanceFindings as F, useGovernanceRisks as G, useGovernancePolicies as H, useGovernanceInvitationPreview as I, useResendGovernanceInvitation as J, useGovernanceStakeholders as K, useGovernanceInvitations as L, useGovernanceCompliance as M, useGovernanceDashboard as N, useEscalateGovernanceRisk as O, useGovernanceDocuments as P, useUpdateGovernanceMilestone as Q, useGovernanceMe as R, useCreateGovernancePolicy as S, useCreateGovernanceStakeholder as T, useGovernancePolicy as U, useGovernancePeople as V, useGovernanceReports as W, useSetGovernanceRiskStatus as X, useRevokeGovernanceInvitation as Y, useTransitionGovernancePolicy as Z, useCloseGovernanceFinding as _, PageHeader as a, useCreateGovernanceInvitation as b, StatusBadge as c, formatDateTime as d, useUpdateGovernanceRisk as et, humanise as f, useAskGovernanceCopilot as g, useAcceptGovernanceInvitation as h, Loading as i, useGovernanceCan as j, useGovernanceAssessments as k, errorMessage as l, selectClass as m, Field as n, useUploadGovernanceDocument as nt, Panel as o, riskTone as p, useRequestGovernanceAccess as q, LoadError as r, useVerifyGovernanceFinding as rt, Stat as s, DataTable as t, useUpdateGovernanceStakeholder as tt, formatDate as u, useCreateGovernanceAssessment as v, useCreateGovernanceScenario as w, useCreateGovernanceMilestone as x, useCreateGovernanceFinding as y, useGovernanceMembers as z };
