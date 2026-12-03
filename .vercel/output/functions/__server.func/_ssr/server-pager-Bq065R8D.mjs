import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { i as apiFetch } from "./client-CU6z9Orn.mjs";
import { s as keepPreviousData } from "../_libs/tanstack__query-core.mjs";
import { a as useQueryClient, n as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { J as useHasTokens } from "./queries-DekPZGz_.mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { ln as ChevronRight, un as ChevronLeft } from "../_libs/lucide-react.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/server-pager-Bq065R8D.js
var import_jsx_runtime = require_jsx_runtime();
var BASE = "/quality";
function listQualityRoles(signal) {
	return apiFetch(`${BASE}/roles/`, { signal });
}
function listRoleAssignments(query = {}, signal) {
	return apiFetch(`${BASE}/role-assignments/`, {
		query,
		signal
	});
}
function createRoleAssignment(input) {
	return apiFetch(`${BASE}/role-assignments/`, {
		method: "POST",
		body: input
	});
}
function decideRoleAssignment(id, input) {
	return apiFetch(`${BASE}/role-assignments/${id}/approve/`, {
		method: "POST",
		body: input
	});
}
function endRoleAssignment(id, reason) {
	return apiFetch(`${BASE}/role-assignments/${id}/end/`, {
		method: "POST",
		body: { reason }
	});
}
function listAuditLog(query = {}, signal) {
	return apiFetch(`${BASE}/audit-log/`, {
		query,
		signal
	});
}
function listQualitySettings(signal) {
	return apiFetch(`${BASE}/settings/`, { signal });
}
function listSettingChanges(key, page = 1, signal) {
	return apiFetch(`${BASE}/settings/${key}/changes/`, {
		query: { page },
		signal
	});
}
function changeSetting(key, input) {
	return apiFetch(`${BASE}/settings/${key}/changes/`, {
		method: "POST",
		body: input
	});
}
var qualityAdminKeys = {
	roles: ["quality", "roles"],
	assignments: (query) => [
		"quality",
		"role-assignments",
		query
	],
	auditLog: (query) => [
		"quality",
		"audit-log",
		query
	],
	settings: ["quality", "settings"],
	settingChanges: (key, page) => [
		"quality",
		"settings",
		key,
		"changes",
		page
	]
};
function useQualityRoles(enabled = true) {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: qualityAdminKeys.roles,
		queryFn: ({ signal }) => listQualityRoles(signal),
		enabled: enabled && hasTokens,
		staleTime: 6e5
	});
}
function useRoleAssignments(query, enabled = true) {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: qualityAdminKeys.assignments(query),
		queryFn: ({ signal }) => listRoleAssignments(query, signal),
		enabled: enabled && hasTokens,
		placeholderData: keepPreviousData
	});
}
function useInvalidateAssignments() {
	const queryClient = useQueryClient();
	return () => queryClient.invalidateQueries({ queryKey: ["quality", "role-assignments"] });
}
function useCreateRoleAssignment() {
	const invalidate = useInvalidateAssignments();
	return useMutation({
		mutationFn: (input) => createRoleAssignment(input),
		onSuccess: invalidate
	});
}
function useDecideRoleAssignment() {
	const invalidate = useInvalidateAssignments();
	return useMutation({
		mutationFn: (input) => decideRoleAssignment(input.id, {
			decision: input.decision,
			...input.reason ? { reason: input.reason } : {}
		}),
		onSuccess: invalidate
	});
}
function useEndRoleAssignment() {
	const invalidate = useInvalidateAssignments();
	return useMutation({
		mutationFn: (input) => endRoleAssignment(input.id, input.reason),
		onSuccess: invalidate
	});
}
function useAuditLog(query, enabled = true) {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: qualityAdminKeys.auditLog(query),
		queryFn: ({ signal }) => listAuditLog(query, signal),
		enabled: enabled && hasTokens,
		placeholderData: keepPreviousData,
		retry: false
	});
}
function useQualitySettings(enabled = true) {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: qualityAdminKeys.settings,
		queryFn: ({ signal }) => listQualitySettings(signal),
		enabled: enabled && hasTokens,
		retry: false
	});
}
function useSettingChanges(key, page = 1) {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: qualityAdminKeys.settingChanges(key ?? "", page),
		queryFn: ({ signal }) => listSettingChanges(key, page, signal),
		enabled: hasTokens && Boolean(key)
	});
}
function useChangeSetting() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => changeSetting(input.key, {
			value: input.value,
			effective_from: input.effective_from,
			reason: input.reason
		}),
		onSuccess: () => queryClient.invalidateQueries({ queryKey: qualityAdminKeys.settings })
	});
}
/**
* Previous and next for a list the server pages. The page number lives in
* the caller's query, so filters and paging go to the server together and the
* browser never filters a partial list.
*/
function ServerPager({ page, count, pageSize = 20, hasNext, busy, onPage }) {
	if (count <= pageSize && page === 1) return null;
	const first = (page - 1) * pageSize + 1;
	const last = Math.min(page * pageSize, count);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center justify-between gap-3 border-t border-border px-6 py-3 text-xs text-muted-foreground",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
			first,
			" to ",
			last,
			" of ",
			count
		] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				variant: "outline",
				size: "sm",
				disabled: page <= 1 || busy,
				onClick: () => onPage(page - 1),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "size-4" }), " Previous"]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				variant: "outline",
				size: "sm",
				disabled: !hasNext || busy,
				onClick: () => onPage(page + 1),
				children: ["Next ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "size-4" })]
			})]
		})]
	});
}
//#endregion
export { useDecideRoleAssignment as a, useQualitySettings as c, useCreateRoleAssignment as i, useRoleAssignments as l, useAuditLog as n, useEndRoleAssignment as o, useChangeSetting as r, useQualityRoles as s, ServerPager as t, useSettingChanges as u };
