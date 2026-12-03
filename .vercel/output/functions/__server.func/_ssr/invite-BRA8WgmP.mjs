//#region ../../../node_modules/.nitro/vite/services/ssr/assets/invite-BRA8WgmP.js
var KEY = "beldium.pendingInvitation.v1";
function rememberInvitation(token) {
	try {
		localStorage.setItem(KEY, token);
	} catch {}
}
function pendingInvitation() {
	try {
		return localStorage.getItem(KEY);
	} catch {
		return null;
	}
}
function clearInvitation() {
	try {
		localStorage.removeItem(KEY);
	} catch {}
}
//#endregion
export { pendingInvitation as n, rememberInvitation as r, clearInvitation as t };
