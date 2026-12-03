import { i as apiFetch } from "./client-CU6z9Orn.mjs";
import { a as useQueryClient, n as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { J as useHasTokens } from "./queries-DekPZGz_.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/logistics-operations-CgJ9tQ3o.js
var BASE = "/logistics";
var MOVEMENT_STATUS_LABEL = {
	scheduled: "Scheduled",
	assigned: "Assigned",
	loading: "Loading",
	in_transit: "In transit",
	delayed: "Delayed",
	arrived: "Arrived",
	delivered: "Delivered",
	cancelled: "Cancelled"
};
/** The order a trip moves through, for the progress strip. Delayed and cancelled sit outside it. */
var MOVEMENT_STAGES = [
	"scheduled",
	"assigned",
	"loading",
	"in_transit",
	"arrived",
	"delivered"
];
function listMovements(query = {}) {
	return apiFetch(`${BASE}/movements/`, { query });
}
function getMovement(id) {
	return apiFetch(`${BASE}/movements/${id}/`);
}
var DELIVERY_STATUS_LABEL = {
	pending: "Pending",
	in_transit: "In transit",
	arrived: "Arrived",
	completed: "Completed",
	variance_flagged: "Variance flagged",
	cancelled: "Cancelled"
};
function listDeliveries(query = {}) {
	return apiFetch(`${BASE}/deliveries/`, { query });
}
var INCIDENT_STATUS_LABEL = {
	open: "Open",
	under_investigation: "Under investigation",
	resolved: "Resolved",
	closed: "Closed"
};
function listIncidents(query = {}) {
	return apiFetch(`${BASE}/incidents/`, { query });
}
var ASSET_REVIEW_LABEL = {
	draft: "Draft",
	submitted: "Submitted",
	under_review: "Under review",
	info_requested: "Information requested",
	eligible: "Eligible",
	restricted: "Restricted"
};
function reviewAsset(kind, id, input) {
	return apiFetch(`${BASE}/${kind}/${id}/review/`, {
		method: "POST",
		body: input
	});
}
/** True once the backend serves per-asset review on these rows. */
function hasAssetReview(rows) {
	return rows.some((r) => r.review_status !== void 0);
}
var FULL_PAGE = { page_size: 100 };
var STALE = 3e4;
var operationsKeys = {
	movements: (q) => [
		"logistics",
		"movements",
		q
	],
	movement: (id) => [
		"logistics",
		"movement",
		id
	],
	deliveries: (q) => [
		"logistics",
		"deliveries",
		q
	],
	incidents: (q) => [
		"logistics",
		"incidents",
		q
	]
};
function useMovements(query = FULL_PAGE) {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: operationsKeys.movements(query),
		queryFn: () => listMovements(query),
		enabled: hasTokens,
		staleTime: STALE
	});
}
function useMovement(id) {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: operationsKeys.movement(id ?? ""),
		queryFn: () => getMovement(id),
		enabled: hasTokens && Boolean(id)
	});
}
function useDeliveries(query = FULL_PAGE) {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: operationsKeys.deliveries(query),
		queryFn: () => listDeliveries(query),
		enabled: hasTokens,
		staleTime: STALE
	});
}
function useIncidents(query = FULL_PAGE) {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: operationsKeys.incidents(query),
		queryFn: () => listIncidents(query),
		enabled: hasTokens,
		staleTime: STALE
	});
}
function useReviewAsset() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => reviewAsset(input.kind, input.id, {
			decision: input.decision,
			reason: input.reason
		}),
		onSuccess: () => void queryClient.invalidateQueries({ queryKey: ["logistics"] })
	});
}
//#endregion
export { MOVEMENT_STATUS_LABEL as a, useIncidents as c, useReviewAsset as d, MOVEMENT_STAGES as i, useMovement as l, DELIVERY_STATUS_LABEL as n, hasAssetReview as o, INCIDENT_STATUS_LABEL as r, useDeliveries as s, ASSET_REVIEW_LABEL as t, useMovements as u };
