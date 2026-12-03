//#region ../../../node_modules/.nitro/vite/services/ssr/assets/access-Bxzy_Xir.js
/** The sign-in seat (see lib/verticals.ts) for a server-side governance role. */
function governanceSeat(role) {
	return role === "reviewer" || role === "viewer" ? "external" : "internal";
}
var KEY = "beldium.governanceInvitation.v1";
function rememberGovernanceInvitation(token) {
	try {
		localStorage.setItem(KEY, token);
	} catch {}
}
function pendingGovernanceInvitation() {
	try {
		return localStorage.getItem(KEY);
	} catch {
		return null;
	}
}
function clearGovernanceInvitation() {
	try {
		localStorage.removeItem(KEY);
	} catch {}
}
//#endregion
export { rememberGovernanceInvitation as i, governanceSeat as n, pendingGovernanceInvitation as r, clearGovernanceInvitation as t };
