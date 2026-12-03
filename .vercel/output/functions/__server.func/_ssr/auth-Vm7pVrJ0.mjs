import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { a as useQueryClient } from "../_libs/tanstack__react-query.mjs";
import { C as resendVerification, J as useHasTokens, U as useCurrentUser, d as isMfaChallenge, g as logout, h as login, mt as verifyMfa, o as fetchCurrentUser, pt as verifyEmail, x as register, y as queryKeys } from "./queries-DekPZGz_.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/auth-Vm7pVrJ0.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var AuthContext = import_react.createContext(null);
function AuthProvider({ children }) {
	const queryClient = useQueryClient();
	const hasTokens = useHasTokens();
	const query = useCurrentUser();
	const loadUser = import_react.useCallback(() => queryClient.fetchQuery({
		queryKey: queryKeys.currentUser,
		queryFn: ({ signal }) => fetchCurrentUser(signal)
	}), [queryClient]);
	const value = import_react.useMemo(() => {
		const user = query.data ?? null;
		const status = !hasTokens ? "unauthenticated" : user ? "authenticated" : query.isError ? "unauthenticated" : "loading";
		return {
			user,
			status,
			isAuthenticated: status === "authenticated",
			error: query.error ?? null,
			signIn: async (input) => {
				const result = await login(input);
				if (isMfaChallenge(result)) return {
					kind: "mfa_required",
					mfaToken: result.mfa_token
				};
				return {
					kind: "signed_in",
					user: await loadUser()
				};
			},
			completeMfa: async ({ mfaToken, code }) => {
				await verifyMfa({
					mfa_token: mfaToken,
					code
				});
				return loadUser();
			},
			signUp: (input) => register(input),
			confirmEmail: async (input) => {
				await verifyEmail(input);
				return loadUser();
			},
			resendCode: (email) => resendVerification(email),
			signOut: async () => {
				await logout();
				queryClient.clear();
			},
			refetchUser: async () => {
				if (!hasTokens) return null;
				return (await query.refetch()).data ?? null;
			}
		};
	}, [
		hasTokens,
		query,
		loadUser,
		queryClient
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthContext.Provider, {
		value,
		children
	});
}
function useAuth() {
	const context = import_react.useContext(AuthContext);
	if (!context) throw new Error("useAuth must be used within an AuthProvider");
	return context;
}
//#endregion
export { useAuth as n, AuthProvider as t };
