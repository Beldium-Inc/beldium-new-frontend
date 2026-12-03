//#region ../../../node_modules/.nitro/vite/services/ssr/assets/client-CU6z9Orn.js
var DEV_ORIGIN = "http://localhost:8000";
var configured = "https://api.beldium.com";
var hasConfigured = configured.trim() !== "";
if (!hasConfigured && true) throw new Error("VITE_API_URL is not set. Set it to the API origin before building.");
var API_ORIGIN = (hasConfigured ? configured.trim() : DEV_ORIGIN).replace(/\/+$/, "");
var API_PREFIX = "/api/v1";
/** Absolute URL for an API path. Accepts "/auth/me/" or "auth/me/". */
function apiUrl(path) {
	return `${API_ORIGIN}${API_PREFIX}/${path.replace(/^\/+/, "")}`;
}
var ApiError = class extends Error {
	code;
	status;
	details;
	constructor(message, options) {
		super(message);
		this.name = "ApiError";
		this.code = options.code;
		this.status = options.status;
		this.details = options.details ?? null;
	}
	/** True when the request never reached the API (server down, CORS, offline). */
	get isNetworkError() {
		return this.code === "network_error";
	}
	/**
	* Validation details flattened to one message per field, ready to drop into
	* a form's error state. Nested structures keep their dotted path.
	*/
	fieldErrors() {
		const flat = {};
		collect(this.details, "", flat);
		return flat;
	}
};
function collect(value, path, out) {
	if (value === null || value === void 0) return;
	if (typeof value === "string") {
		if (path) out[path] = value;
		return;
	}
	if (Array.isArray(value)) {
		const first = value.find((item) => item !== null && item !== void 0);
		if (first !== void 0) collect(first, path, out);
		return;
	}
	if (typeof value === "object") for (const [key, item] of Object.entries(value)) collect(item, path ? `${path}.${key}` : key, out);
}
function asString(value, fallback) {
	return typeof value === "string" && value.trim() ? value : fallback;
}
/** Build an ApiError from a parsed response body, tolerating non-envelope shapes. */
function apiErrorFromBody(body, status) {
	const envelope = body ?? {};
	const error = envelope.error ?? {};
	const details = error.details !== null && typeof error.details === "object" ? error.details : null;
	return new ApiError(asString(envelope.message, asString(envelope.detail, `Request failed with status ${status}.`)), {
		code: asString(error.code, `http_${status}`),
		status,
		details
	});
}
function networkError(cause) {
	const error = new ApiError("Cannot reach the Beldium API. Check that the server is running and try again.", {
		code: "network_error",
		status: 0
	});
	error.cause = cause;
	return error;
}
var SIGNED_IN_KEY = "beldium.auth.signed-in.v2";
var LEGACY_KEY = "beldium.auth.v1";
var access = null;
var signedInFlag = null;
var listeners = /* @__PURE__ */ new Set();
function isBrowser() {
	return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}
function readFlag() {
	if (!isBrowser()) return false;
	if (signedInFlag === null) try {
		window.localStorage.removeItem(LEGACY_KEY);
		signedInFlag = window.localStorage.getItem(SIGNED_IN_KEY) === "1";
	} catch {
		signedInFlag = false;
	}
	return signedInFlag;
}
function writeFlag(value) {
	signedInFlag = value;
	if (!isBrowser()) return;
	try {
		if (value) window.localStorage.setItem(SIGNED_IN_KEY, "1");
		else window.localStorage.removeItem(SIGNED_IN_KEY);
	} catch {}
}
function notify() {
	for (const listener of listeners) listener();
}
/** The access token in memory, if this tab has one. */
function readTokens() {
	if (!isBrowser() || !access) return null;
	return {
		access,
		refresh: ""
	};
}
/**
* True when this browser signed in, even if this tab has not yet swapped the
* cookie for an access token (a reload). Requests made in that state go out
* without a bearer, get a 401, and the client restores the session first.
*/
function hasSession() {
	return Boolean(access) || readFlag();
}
/** Keep the access token from a token answer. Any refresh token in the body is ignored. */
function writeTokens(tokens) {
	access = tokens.access;
	writeFlag(true);
	notify();
}
function clearTokens() {
	access = null;
	writeFlag(false);
	notify();
}
/** Notified whenever the session changes here or in another tab. */
function subscribeTokens(listener) {
	listeners.add(listener);
	return () => {
		listeners.delete(listener);
	};
}
var crossTabBound = false;
/** Follow sign in and sign out that happened in another tab. */
function bindCrossTabSync() {
	if (crossTabBound || !isBrowser()) return;
	crossTabBound = true;
	window.addEventListener("storage", (event) => {
		if (event.key !== null && event.key !== SIGNED_IN_KEY) return;
		signedInFlag = null;
		if (!readFlag()) access = null;
		notify();
	});
}
/**
* When the access token stops being accepted, in epoch ms, read from its `exp`
* claim. Null if the token can't be decoded; callers treat that as "unknown"
* and fall back to the 401 path. No signature check: this only schedules work.
*/
function accessExpiresAt(token) {
	const segment = token.split(".")[1];
	if (!segment) return null;
	try {
		const base64 = segment.replace(/-/g, "+").replace(/_/g, "/");
		const padded = base64 + "=".repeat((4 - base64.length % 4) % 4);
		const claims = JSON.parse(atob(padded));
		return typeof claims.exp === "number" ? claims.exp * 1e3 : null;
	} catch {
		return null;
	}
}
var expiryListeners = /* @__PURE__ */ new Set();
/**
* The server refused to extend the session (idle too long, or the cookie was
* revoked). Clears the session and tells the UI, which signs the person out
* rather than leaving a half-dead session.
*/
function expireSession() {
	clearTokens();
	for (const listener of expiryListeners) listener();
}
function subscribeSessionExpired(listener) {
	expiryListeners.add(listener);
	return () => {
		expiryListeners.delete(listener);
	};
}
var refreshInFlight = null;
var wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
async function callRefresh(bearer) {
	const headers = {
		"Content-Type": "application/json",
		Accept: "application/json"
	};
	if (bearer) headers["Authorization"] = `Bearer ${bearer}`;
	return fetch(apiUrl("/auth/token/refresh/"), {
		method: "POST",
		headers,
		body: "{}",
		credentials: "include"
	});
}
/**
* Swap the refresh cookie for a new access token. Concurrent callers share one
* call. The API rotates the cookie on every refresh.
*
* With a live access token in memory it rides along as the bearer. Without
* one (a reloaded tab) the API still accepts a cookie issued within the access
* token lifetime, so an idle session still ends after the same time as before.
*/
function refreshAccessToken() {
	if (!hasSession()) return Promise.resolve({ status: "expired" });
	return refreshInFlight ??= (async () => {
		const current = readTokens();
		const live = current && (accessExpiresAt(current.access) ?? Number.POSITIVE_INFINITY) > Date.now() ? current.access : null;
		let response;
		try {
			response = await callRefresh(live);
			if (response.status === 401) {
				await wait(400);
				response = await callRefresh(live);
			}
		} catch {
			return { status: "unavailable" };
		}
		if (response.status === 429 || response.status >= 500) return { status: "unavailable" };
		if (!response.ok) {
			expireSession();
			return { status: "expired" };
		}
		const payload = await readBody(response);
		if (!payload || typeof payload.access !== "string") {
			expireSession();
			return { status: "expired" };
		}
		const tokens = {
			access: payload.access,
			refresh: ""
		};
		writeTokens(tokens);
		return {
			status: "refreshed",
			tokens
		};
	})().finally(() => {
		refreshInFlight = null;
	});
}
async function readBody(response) {
	let text;
	try {
		text = await response.text();
	} catch (cause) {
		throw networkError(cause);
	}
	if (!text) return null;
	if (!(response.headers.get("content-type") ?? "").includes("json")) return null;
	try {
		return JSON.parse(text);
	} catch {
		return null;
	}
}
/**
* One request against the Beldium API: attaches the bearer token, refreshes it
* once on a 401 and retries, and turns every failure into an `ApiError`.
*/
async function apiFetch(path, options = {}) {
	const { method = "GET", body, query, auth = true, signal } = options;
	const url = new URL(apiUrl(path));
	if (query) for (const [key, value] of Object.entries(query)) {
		if (value === void 0 || value === null || value === "") continue;
		url.searchParams.set(key, String(value));
	}
	const isMultipart = typeof FormData !== "undefined" && body instanceof FormData;
	const serialised = body === void 0 || isMultipart ? void 0 : JSON.stringify(body);
	const send = async (accessToken) => {
		const headers = { Accept: "application/json" };
		if (serialised !== void 0) headers["Content-Type"] = "application/json";
		if (accessToken) headers["Authorization"] = `Bearer ${accessToken}`;
		const init = {
			method,
			headers
		};
		if (path.replace(/^\/+/, "").startsWith("auth/")) init.credentials = "include";
		if (isMultipart) init.body = body;
		else if (serialised !== void 0) init.body = serialised;
		if (signal) init.signal = signal;
		try {
			return await fetch(url.toString(), init);
		} catch (cause) {
			if (signal?.aborted) throw cause;
			throw networkError(cause);
		}
	};
	let response = await send(auth ? readTokens()?.access ?? null : null);
	if (response.status === 401 && auth && hasSession()) {
		const outcome = await refreshAccessToken();
		if (outcome.status === "refreshed") response = await send(outcome.tokens.access);
	}
	if (response.status === 204 || response.status === 205) return void 0;
	const payload = await readBody(response);
	if (!response.ok) throw apiErrorFromBody(payload, response.status);
	return payload;
}
/**
* Fetch a protected file (a compliance document, a CV) as a Blob. The download
* endpoints sit behind the bearer token, so a plain link or <iframe src> would
* arrive unauthenticated; this sends the token, retries once after a refresh,
* and hands back something the caller can turn into an object URL.
*/
async function apiFetchBlob(url, signal) {
	const send = async (accessToken) => {
		const headers = {};
		if (accessToken) headers["Authorization"] = `Bearer ${accessToken}`;
		const init = { headers };
		if (signal) init.signal = signal;
		try {
			return await fetch(url, init);
		} catch (cause) {
			if (signal?.aborted) throw cause;
			throw networkError(cause);
		}
	};
	let response = await send(readTokens()?.access ?? null);
	if (response.status === 401 && hasSession()) {
		const outcome = await refreshAccessToken();
		if (outcome.status === "refreshed") response = await send(outcome.tokens.access);
	}
	if (!response.ok) throw apiErrorFromBody(await readBody(response), response.status);
	return response.blob();
}
/**
* Pull the filename out of a `Content-Disposition` header. Handles the RFC 5987
* `filename*=UTF-8''...` form as well as the plain quoted one.
*/
function filenameFromDisposition(header) {
	if (!header) return null;
	const encoded = /filename\*\s*=\s*(?:UTF-8|utf-8)?''([^;]+)/.exec(header);
	if (encoded?.[1]) try {
		return decodeURIComponent(encoded[1].trim().replace(/^"|"$/g, ""));
	} catch {}
	const plain = /filename\s*=\s*("([^"]*)"|[^;]+)/.exec(header);
	return (plain?.[2] ?? plain?.[1] ?? "").trim() || null;
}
/**
* GET an API endpoint that answers with a file (an evidence export, a report)
* and return it as a Blob with its filename. Sends the bearer token and
* refreshes once on a 401, like `apiFetch`, and turns a refusal into an
* `ApiError` carrying the server's message. A plain link can't do this: it
* would arrive without the token.
*/
async function apiDownload(path, options) {
	const url = new URL(apiUrl(path));
	for (const [key, value] of Object.entries(options.query ?? {})) {
		if (value === void 0 || value === null || value === "") continue;
		url.searchParams.set(key, String(value));
	}
	const send = async (accessToken) => {
		const headers = { Accept: "application/json, text/csv;q=0.9, */*;q=0.8" };
		if (accessToken) headers["Authorization"] = `Bearer ${accessToken}`;
		const init = { headers };
		if (options.signal) init.signal = options.signal;
		try {
			return await fetch(url.toString(), init);
		} catch (cause) {
			if (options.signal?.aborted) throw cause;
			throw networkError(cause);
		}
	};
	let response = await send(readTokens()?.access ?? null);
	if (response.status === 401 && hasSession()) {
		const outcome = await refreshAccessToken();
		if (outcome.status === "refreshed") response = await send(outcome.tokens.access);
	}
	if (!response.ok) throw apiErrorFromBody(await readBody(response), response.status);
	let blob;
	try {
		blob = await response.blob();
	} catch (cause) {
		throw networkError(cause);
	}
	return {
		blob,
		filename: filenameFromDisposition(response.headers.get("content-disposition")) ?? options.fallbackName
	};
}
/** Hand a downloaded file to the browser's save flow. */
function saveDownload({ blob, filename }) {
	const href = URL.createObjectURL(blob);
	const link = document.createElement("a");
	link.href = href;
	link.download = filename;
	link.rel = "noopener";
	document.body.appendChild(link);
	link.click();
	link.remove();
	setTimeout(() => URL.revokeObjectURL(href), 1e3);
}
//#endregion
export { apiFetchBlob as a, clearTokens as c, refreshAccessToken as d, saveDownload as f, writeTokens as h, apiFetch as i, hasSession as l, subscribeTokens as m, accessExpiresAt as n, apiUrl as o, subscribeSessionExpired as p, apiDownload as r, bindCrossTabSync as s, ApiError as t, readTokens as u };
