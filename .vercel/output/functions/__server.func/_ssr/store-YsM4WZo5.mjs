import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { i as apiFetch, t as ApiError } from "./client-CU6z9Orn.mjs";
import { a as useQueryClient, n as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { J as useHasTokens, U as useCurrentUser } from "./queries-DekPZGz_.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/store-YsM4WZo5.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var BASE = "/marketplace";
function listMarketplaceApplications(query = {}) {
	return apiFetch(`${BASE}/applications/`, { query });
}
/** One desk verdict. The backend derives `status` and the audit line from `action`. */
function decideMarketplaceApplication(id, input) {
	return apiFetch(`${BASE}/applications/${id}/decide/`, {
		method: "POST",
		body: input
	});
}
function updateApplicationLimits(id, input) {
	return apiFetch(`${BASE}/applications/${id}/limits/`, {
		method: "POST",
		body: input
	});
}
function addNonConformity(id, input) {
	return apiFetch(`${BASE}/applications/${id}/non-conformities/`, {
		method: "POST",
		body: input
	});
}
/** Steps a finding forward one stage: open -> remediation -> closed. */
function advanceNonConformity(id, ncId) {
	return apiFetch(`${BASE}/applications/${id}/non-conformities/${ncId}/advance/`, { method: "POST" });
}
function listMiners(query = {}) {
	return apiFetch(`${BASE}/miners/`, { query });
}
function listRfqs(query = {}) {
	return apiFetch(`${BASE}/rfqs/`, { query });
}
function createRfq(input) {
	return apiFetch(`${BASE}/rfqs/`, {
		method: "POST",
		body: input
	});
}
/**
* Roll verified miner capacity up to the requested volume, worst-fit
* excluded. The allocation logic (which miners, at what price) lives
* server-side so it always runs against the live miner directory.
*/
function autoAggregateRfq(id) {
	return apiFetch(`${BASE}/rfqs/${id}/auto-aggregate/`, { method: "POST" });
}
function setRfqAllocation(id, input) {
	return apiFetch(`${BASE}/rfqs/${id}/allocations/`, {
		method: "PATCH",
		body: input
	});
}
/** Sends the invitation to every allocated (or, unallocated, every verified) miner on its preferred channels. */
function dispatchRfqNotifications(id) {
	return apiFetch(`${BASE}/rfqs/${id}/dispatch/`, { method: "POST" });
}
function acceptRfqAggregation(id) {
	return apiFetch(`${BASE}/rfqs/${id}/accept/`, { method: "POST" });
}
function saveRfqServices(id, services) {
	return apiFetch(`${BASE}/rfqs/${id}/services/`, {
		method: "POST",
		body: services
	});
}
function submitRfqFinance(id, pkg) {
	return apiFetch(`${BASE}/rfqs/${id}/finance/`, {
		method: "POST",
		body: pkg
	});
}
function listOrders(query = {}) {
	return apiFetch(`${BASE}/orders/`, { query });
}
function listMarketplaceNotifications(query = {}) {
	return apiFetch(`${BASE}/notifications/`, { query });
}
function markMarketplaceNotificationRead(id) {
	return apiFetch(`${BASE}/notifications/${id}/mark-read/`, { method: "POST" });
}
/**
* Cache keys for the marketplace register. Everything hangs off one
* "marketplace" root so a write can invalidate the whole vertical when its
* ripple is wide: an application decision, for instance, moves the
* application, the dashboard totals and the notification feed at once.
*/
var marketplaceKeys = {
	root: ["marketplace"],
	capabilities: ["marketplace", "capabilities"],
	applications: (query = {}) => [
		"marketplace",
		"applications",
		query
	],
	application: (id) => [
		"marketplace",
		"application",
		id
	],
	miners: (query = {}) => [
		"marketplace",
		"miners",
		query
	],
	rfqs: (query = {}) => [
		"marketplace",
		"rfqs",
		query
	],
	rfq: (id) => [
		"marketplace",
		"rfq",
		id
	],
	orders: (query = {}) => [
		"marketplace",
		"orders",
		query
	],
	notifications: (query = {}) => [
		"marketplace",
		"notifications",
		query
	]
};
/** Lists are large and change slowly; a dashboard remount shouldn't refetch all of them. */
var LIST_STALE_TIME = 3e4;
var FULL_PAGE = { page_size: 100 };
function invalidateMarketplace(queryClient) {
	queryClient.invalidateQueries({ queryKey: marketplaceKeys.root });
}
function useMarketplaceApplications(query = FULL_PAGE) {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: marketplaceKeys.applications(query),
		queryFn: () => listMarketplaceApplications(query),
		enabled: hasTokens,
		staleTime: LIST_STALE_TIME
	});
}
function useMiners(query = FULL_PAGE) {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: marketplaceKeys.miners(query),
		queryFn: () => listMiners(query),
		enabled: hasTokens,
		staleTime: LIST_STALE_TIME
	});
}
function useRfqs(query = FULL_PAGE) {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: marketplaceKeys.rfqs(query),
		queryFn: () => listRfqs(query),
		enabled: hasTokens,
		staleTime: LIST_STALE_TIME
	});
}
function useMarketplaceOrders(query = FULL_PAGE) {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: marketplaceKeys.orders(query),
		queryFn: () => listOrders(query),
		enabled: hasTokens,
		staleTime: LIST_STALE_TIME
	});
}
function useMarketplaceNotifications(query = FULL_PAGE) {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: marketplaceKeys.notifications(query),
		queryFn: () => listMarketplaceNotifications(query),
		enabled: hasTokens,
		staleTime: LIST_STALE_TIME
	});
}
function useDecideMarketplaceApplication() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => decideMarketplaceApplication(input.id, {
			action: input.action,
			note: input.note
		}),
		onSuccess: () => invalidateMarketplace(queryClient)
	});
}
function useUpdateApplicationLimits() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => updateApplicationLimits(input.id, {
			approved_single_txn_usd: input.single,
			approved_monthly_usd: input.monthly
		}),
		onSuccess: () => invalidateMarketplace(queryClient)
	});
}
function useAddNonConformity() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => addNonConformity(input.id, {
			title: input.title,
			severity: input.severity,
			note: input.note
		}),
		onSuccess: () => invalidateMarketplace(queryClient)
	});
}
function useAdvanceNonConformity() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => advanceNonConformity(input.id, input.ncId),
		onSuccess: () => invalidateMarketplace(queryClient)
	});
}
function useCreateRfq() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => createRfq(input),
		onSuccess: () => invalidateMarketplace(queryClient)
	});
}
function useAutoAggregateRfq() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (id) => autoAggregateRfq(id),
		onSuccess: () => invalidateMarketplace(queryClient)
	});
}
function useSetRfqAllocation() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => setRfqAllocation(input.id, {
			miner: input.miner,
			tonnes: input.tonnes,
			state: input.state
		}),
		onSuccess: () => invalidateMarketplace(queryClient)
	});
}
function useDispatchRfqNotifications() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (id) => dispatchRfqNotifications(id),
		onSuccess: () => invalidateMarketplace(queryClient)
	});
}
function useAcceptRfqAggregation() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (id) => acceptRfqAggregation(id),
		onSuccess: () => invalidateMarketplace(queryClient)
	});
}
function useSaveRfqServices() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => saveRfqServices(input.id, input.services),
		onSuccess: () => invalidateMarketplace(queryClient)
	});
}
function useSubmitRfqFinance() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (input) => submitRfqFinance(input.id, input.pkg),
		onSuccess: () => invalidateMarketplace(queryClient)
	});
}
function useMarkMarketplaceNotificationRead() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (id) => markMarketplaceNotificationRead(id),
		onSuccess: () => invalidateMarketplace(queryClient)
	});
}
var ROLE_LABEL = {
	operator: "Compliance Operator",
	buyer: "Buyer",
	offtaker: "Offtaker",
	oem: "OEM"
};
var ROLE_PERSONA = {
	operator: {
		name: "A. Mensah",
		org: "Beldium Compliance Desk"
	},
	buyer: {
		name: "M. Chandra",
		org: "Coastal Bulk Buyers Pte Ltd"
	},
	offtaker: {
		name: "C. Béraud",
		org: "Meridian Offtake Partners SA"
	},
	oem: {
		name: "E. Sandberg",
		org: "Nordvolt Energy AB"
	}
};
var DemoContext = (0, import_react.createContext)(null);
var EMPTY_LIST = { results: [] };
var APPLICANT_TYPE = {
	buyer: "Buyer",
	offtaker: "Offtaker",
	oem: "OEM"
};
var RISK_BAND = {
	low: "Low",
	medium: "Medium",
	high: "High"
};
var NC_SEVERITY = {
	minor: "Minor",
	major: "Major",
	critical: "Critical"
};
function toDocItem(row) {
	return {
		id: row.id,
		name: row.name,
		kind: row.kind,
		uploadedAt: row.uploaded_at,
		status: row.status,
		...row.expires_on ? { expires: row.expires_on } : {}
	};
}
function toNonConformity(row) {
	return {
		id: row.id,
		title: row.title,
		severity: NC_SEVERITY[row.severity],
		raisedAt: row.raised_at,
		status: row.status,
		note: row.note
	};
}
function toApplication(row) {
	return {
		id: row.id,
		entityName: row.entity_name,
		type: APPLICANT_TYPE[row.applicant_type],
		country: row.country,
		jurisdiction: row.jurisdiction,
		registrationNo: row.registration_no,
		vatNo: row.vat_no,
		incorporated: row.incorporated_on ?? "",
		website: row.website,
		submittedAt: row.submitted_at ?? "",
		status: row.status,
		riskScore: row.risk_score,
		riskBand: RISK_BAND[row.risk_band],
		riskFactors: row.risk_factors,
		sanctionsScreen: row.sanctions_screen,
		pepScreen: row.pep_screen,
		ownership: row.ownership.map((o) => ({
			name: o.name,
			pct: o.pct,
			type: o.type,
			country: o.country,
			pep: o.pep
		})),
		reps: row.representatives.map((r) => ({
			name: r.name,
			role: r.role,
			email: r.email,
			phone: r.phone,
			idVerified: r.id_verified
		})),
		profile: {
			headline: row.profile.headline,
			commodities: row.profile.commodities,
			...row.profile.annual_demand_tonnes !== void 0 ? { annualDemandTonnes: row.profile.annual_demand_tonnes } : {},
			...row.profile.annual_supply_tonnes !== void 0 ? { annualSupplyTonnes: row.profile.annual_supply_tonnes } : {},
			markets: row.profile.markets,
			yearsTrading: row.profile.years_trading,
			turnoverUsd: row.profile.turnover_usd,
			banking: row.profile.banking,
			logistics: row.profile.logistics
		},
		documents: row.documents.map(toDocItem),
		limits: {
			proposedSingleTxnUsd: row.limits.proposed_single_txn_usd,
			proposedMonthlyUsd: row.limits.proposed_monthly_usd,
			approvedSingleTxnUsd: row.limits.approved_single_txn_usd,
			approvedMonthlyUsd: row.limits.approved_monthly_usd,
			tenorDays: row.limits.tenor_days
		},
		nonConformities: row.non_conformities.map(toNonConformity),
		audit: row.audit.map((a) => ({
			id: a.id,
			at: a.at,
			actor: a.actor,
			action: a.action,
			detail: a.detail
		})),
		notes: row.notes
	};
}
function toMiner(row) {
	return {
		id: row.id,
		name: row.name,
		country: row.country,
		region: row.region,
		commodity: row.commodity,
		capacityTpa: row.capacity_tpa,
		availableTonnes: row.available_tonnes,
		grade: row.grade,
		compliance: row.compliance,
		esgScore: row.esg_score,
		logistics: row.logistics,
		channels: row.channels,
		phone: row.phone,
		email: row.email
	};
}
function toRfq(row) {
	return {
		id: row.id,
		reference: row.reference,
		commodity: row.commodity,
		grade: row.grade,
		volumeTonnes: row.volume_tonnes,
		incoterm: row.incoterm,
		destination: row.destination,
		deliveryWindow: row.delivery_window,
		targetPriceUsd: row.target_price_usd,
		createdBy: row.created_by,
		createdByName: row.created_by_name,
		createdAt: row.created_at,
		status: row.status,
		allocations: row.allocations.map((a) => ({
			minerId: a.miner,
			tonnes: a.tonnes,
			state: a.state,
			priceUsdPerTonne: a.price_usd_per_tonne
		})),
		notifications: row.notifications.map((n) => ({
			id: n.id,
			minerId: n.miner,
			minerName: "",
			channel: n.channel,
			status: n.status,
			at: n.at,
			preview: n.preview
		})),
		...row.services ? { services: row.services } : {},
		...row.finance ? { finance: {
			totalCommitmentUsd: row.finance.total_commitment_usd,
			buyerContributionUsd: row.finance.buyer_contribution_usd,
			requiredUsd: row.finance.required_usd,
			instrument: row.finance.instrument,
			tenorMonths: row.finance.tenor_months,
			status: row.finance.status,
			readiness: row.finance.readiness
		} } : {}
	};
}
function toOrderRow(row) {
	const stage = row.stage === "contract_drafting" ? "contract drafting" : row.stage === "in_transit" ? "in transit" : row.stage;
	return {
		id: row.id,
		reference: row.reference,
		counterparty: row.counterparty,
		commodity: row.commodity,
		tonnes: row.tonnes,
		valueUsd: row.value_usd,
		stage,
		updatedAt: row.updated_at
	};
}
function toNotification(row) {
	return {
		id: row.id,
		audience: row.audience,
		title: row.title,
		body: row.body,
		channel: row.channel,
		at: row.at,
		read: Boolean(row.read_at)
	};
}
function DemoProvider({ children, role, onSignOut }) {
	const currentUser = useCurrentUser();
	const applicationsQuery = useMarketplaceApplications();
	const minersQuery = useMiners();
	const rfqsQuery = useRfqs();
	const ordersQuery = useMarketplaceOrders();
	const notificationsQuery = useMarketplaceNotifications();
	const decideFor = useDecideMarketplaceApplication();
	const updateLimitsFor = useUpdateApplicationLimits();
	const addNonConformityFor = useAddNonConformity();
	const advanceNonConformityFor = useAdvanceNonConformity();
	const createRfqFor = useCreateRfq();
	const autoAggregateFor = useAutoAggregateRfq();
	const setAllocationFor = useSetRfqAllocation();
	const dispatchFor = useDispatchRfqNotifications();
	const acceptAggregationFor = useAcceptRfqAggregation();
	const saveServicesFor = useSaveRfqServices();
	const submitFinanceFor = useSubmitRfqFinance();
	const markReadFor = useMarkMarketplaceNotificationRead();
	const applicationsRaw = (applicationsQuery.data ?? EMPTY_LIST).results;
	const minersRaw = (minersQuery.data ?? EMPTY_LIST).results;
	const rfqsRaw = (rfqsQuery.data ?? EMPTY_LIST).results;
	const ordersRaw = (ordersQuery.data ?? EMPTY_LIST).results;
	const notificationsRaw = (notificationsQuery.data ?? EMPTY_LIST).results;
	const applications = (0, import_react.useMemo)(() => applicationsRaw.map(toApplication), [applicationsRaw]);
	const miners = (0, import_react.useMemo)(() => minersRaw.map(toMiner), [minersRaw]);
	const rfqs = (0, import_react.useMemo)(() => rfqsRaw.map(toRfq), [rfqsRaw]);
	const orders = (0, import_react.useMemo)(() => ordersRaw.map(toOrderRow), [ordersRaw]);
	const notifications = (0, import_react.useMemo)(() => notificationsRaw.map(toNotification), [notificationsRaw]);
	const queries = [
		currentUser,
		applicationsQuery,
		minersQuery,
		rfqsQuery,
		ordersQuery,
		notificationsQuery
	];
	const isLoading = queries.some((q) => q.isPending);
	const firstError = queries.map((q) => q.error).find(Boolean) ?? null;
	const value = {
		state: {
			role,
			applications,
			miners,
			rfqs,
			orders,
			notifications
		},
		hydrated: !isLoading,
		logout: onSignOut,
		applyOperatorAction: (id, action, note) => {
			decideFor.mutateAsync({
				id,
				action,
				note
			});
		},
		updateLimits: (id, single, monthly) => {
			updateLimitsFor.mutateAsync({
				id,
				single,
				monthly
			});
		},
		addNonConformity: (id, title, severity, note) => {
			const apiSeverity = severity === "Minor" ? "minor" : severity === "Major" ? "major" : "critical";
			addNonConformityFor.mutateAsync({
				id,
				title,
				severity: apiSeverity,
				note
			});
		},
		advanceNonConformity: (appId, ncId) => {
			advanceNonConformityFor.mutateAsync({
				id: appId,
				ncId
			});
		},
		createRfq: async (input) => {
			return (await createRfqFor.mutateAsync({
				commodity: input.commodity,
				grade: input.grade,
				volume_tonnes: input.volumeTonnes,
				incoterm: input.incoterm,
				destination: input.destination,
				delivery_window: input.deliveryWindow,
				target_price_usd: input.targetPriceUsd
			})).id;
		},
		autoAggregate: (rfqId) => {
			autoAggregateFor.mutateAsync(rfqId);
		},
		toggleAllocation: (rfqId, minerId) => {
			const nextState = (rfqsRaw.find((r) => r.id === rfqId)?.allocations.find((a) => a.miner === minerId))?.state === "accepted" ? "offered" : "accepted";
			setAllocationFor.mutateAsync({
				id: rfqId,
				miner: minerId,
				state: nextState
			});
		},
		setAllocationTonnes: (rfqId, minerId, tonnes) => {
			setAllocationFor.mutateAsync({
				id: rfqId,
				miner: minerId,
				tonnes
			});
		},
		dispatchNotifications: (rfqId) => {
			dispatchFor.mutateAsync(rfqId);
		},
		acceptAggregation: (rfqId) => {
			acceptAggregationFor.mutateAsync(rfqId);
		},
		saveServices: (rfqId, services) => {
			saveServicesFor.mutateAsync({
				id: rfqId,
				services
			});
		},
		submitFinance: (rfqId, pkg) => {
			submitFinanceFor.mutateAsync({
				id: rfqId,
				pkg: {
					total_commitment_usd: pkg.totalCommitmentUsd,
					buyer_contribution_usd: pkg.buyerContributionUsd,
					required_usd: pkg.requiredUsd,
					instrument: pkg.instrument,
					tenor_months: pkg.tenorMonths,
					status: pkg.status,
					readiness: pkg.readiness
				}
			});
		},
		markAllRead: () => {
			for (const row of notificationsRaw) if (!row.read_at) markReadFor.mutateAsync(row.id);
		},
		error: firstError instanceof ApiError ? firstError : null
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DemoContext.Provider, {
		value,
		children
	});
}
function useDemo() {
	const ctx = (0, import_react.useContext)(DemoContext);
	if (!ctx) throw new Error("useDemo must be used inside DemoProvider");
	return ctx;
}
var fmtUsd = (n) => n >= 1e9 ? `$${(n / 1e9).toFixed(n % 1e9 === 0 ? 0 : 1)}bn` : n >= 1e6 ? `$${(n / 1e6).toFixed(n % 1e6 === 0 ? 0 : 1)}m` : n >= 1e3 ? `$${(n / 1e3).toFixed(0)}k` : `$${n}`;
var fmtTonnes = (n) => `${n.toLocaleString("en-US")} t`;
var fmtDate = (iso) => new Date(iso).toLocaleDateString("en-GB", {
	day: "2-digit",
	month: "short",
	year: "numeric"
});
var fmtDateTime = (iso) => new Date(iso).toLocaleString("en-GB", {
	day: "2-digit",
	month: "short",
	hour: "2-digit",
	minute: "2-digit"
});
//#endregion
export { fmtDateTime as a, useDemo as c, fmtDate as i, ROLE_LABEL as n, fmtTonnes as o, ROLE_PERSONA as r, fmtUsd as s, DemoProvider as t };
