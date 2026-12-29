import { apiFetch } from "./client";
import { clearTokens, hasSession, writeTokens, type TokenPair } from "./tokens";
import type { User } from "./types";

export interface RegisterInput {
  email: string;
  password: string;
  /** Must equal `password`; the API rejects the pair otherwise. */
  confirm_password: string;
  /** Must be true. The API refuses registration without an accepted terms flag. */
  agreed_terms: boolean;
  first_name?: string;
  last_name?: string;
  phone_number?: string;
  country?: string;
  onboarding_role?: string;
  /** The sector chosen on the role screen, so emails name the right workspace and link to it. */
  registration_sector?: string;
}

export interface RegisterResponse {
  message: string;
  user: User;
}

export interface VerifyEmailResponse extends Partial<TokenPair> {
  message: string;
}

/**
 * Create an account. The backend emails a six-digit code; the account cannot
 * sign in until `verifyEmail` consumes it.
 */
export function register(input: RegisterInput): Promise<RegisterResponse> {
  return apiFetch<RegisterResponse>("/auth/register/", {
    method: "POST",
    body: input,
    auth: false,
  });
}

/**
 * Consume the signup code. This returns a token pair, so a verified account is
 * signed in immediately without a second round-trip through the login form.
 */
export async function verifyEmail(input: {
  email: string;
  code: string;
}): Promise<VerifyEmailResponse> {
  const response = await apiFetch<VerifyEmailResponse>("/auth/verify-email/", {
    method: "POST",
    body: input,
    auth: false,
  });
  if (typeof response.access === "string") writeTokens({ access: response.access });
  return response;
}

/**
 * Ask for another signup code. The reply is deliberately the same whether or
 * not the address has an unverified account, so don't infer existence from it.
 */
export function resendVerification(email: string): Promise<{ message: string }> {
  return apiFetch<{ message: string }>("/auth/resend-verification/", {
    method: "POST",
    body: { email },
    auth: false,
  });
}

/**
 * Ask for a password reset code. The reply is the same whether or not an
 * account exists for the address, so never tell the person which it was.
 */
export function requestPasswordReset(email: string): Promise<{ message: string }> {
  return apiFetch<{ message: string }>("/auth/password-reset/request/", {
    method: "POST",
    body: { email },
    auth: false,
  });
}

/**
 * Set a new password with the six-digit code from the reset email. The server
 * signs the account out everywhere, so the person signs in again afterwards.
 */
export function confirmPasswordReset(input: {
  email: string;
  code: string;
  new_password: string;
  confirm_password: string;
}): Promise<{ message: string }> {
  return apiFetch<{ message: string }>("/auth/password-reset/confirm/", {
    method: "POST",
    body: input,
    auth: false,
  });
}

/** A correct password on an account with two-step sign-in: the tokens wait for a code. */
export interface MfaChallenge {
  mfa_required: true;
  mfa_token: string;
}

export type LoginResult = TokenPair | MfaChallenge;

export function isMfaChallenge(result: LoginResult): result is MfaChallenge {
  return "mfa_required" in result && result.mfa_required === true;
}

/**
 * Exchange credentials for a token pair, or for a two-step challenge when the
 * account has an authenticator app. Throws `email_not_verified` (403) on an
 * unverified account.
 */
export async function login(input: { email: string; password: string }): Promise<LoginResult> {
  const result = await apiFetch<LoginResult>("/auth/token/", {
    method: "POST",
    body: input,
    auth: false,
  });
  if (!isMfaChallenge(result)) writeTokens(result);
  return result;
}

/** Second sign-in step: the challenge plus an authenticator or backup code. */
export async function verifyMfa(input: { mfa_token: string; code: string }): Promise<TokenPair> {
  const tokens = await apiFetch<TokenPair>("/auth/mfa/verify/", {
    method: "POST",
    body: input,
    auth: false,
  });
  writeTokens(tokens);
  return tokens;
}

/** A fresh code before approving, rejecting or releasing. Good for a few minutes on this session. */
export function stepUp(code: string): Promise<{ valid_until: string }> {
  return apiFetch("/auth/step-up/", { method: "POST", body: { code } });
}

// --- managing the authenticator app (signed in) ---

export interface MfaStatus {
  enabled: boolean;
  confirmed_at: string | null;
  backup_codes_remaining: number;
}

export function fetchMfaStatus(): Promise<MfaStatus> {
  return apiFetch<MfaStatus>("/auth/mfa/");
}

/** Starts (or restarts) pairing. Returns the secret and the otpauth:// link for the QR code. */
export function startMfaSetup(): Promise<{ secret: string; otpauth_url: string }> {
  return apiFetch("/auth/mfa/setup/", { method: "POST" });
}

/** Finishes pairing. The backup codes come back once and are never shown again. */
export function confirmMfaSetup(code: string): Promise<{ enabled: true; backup_codes: string[] }> {
  return apiFetch("/auth/mfa/confirm/", { method: "POST", body: { code } });
}

export function disableMfa(input: { password: string; code: string }): Promise<{ enabled: false }> {
  return apiFetch("/auth/mfa/disable/", { method: "POST", body: input });
}

export function regenerateBackupCodes(code: string): Promise<{ backup_codes: string[] }> {
  return apiFetch("/auth/mfa/backup-codes/", { method: "POST", body: { code } });
}

export function fetchCurrentUser(signal?: AbortSignal): Promise<User> {
  return apiFetch<User>("/auth/me/", { signal });
}

export type CurrentUserPatch = Partial<Pick<User, "first_name" | "last_name" | "phone_number">>;

export function updateCurrentUser(patch: CurrentUserPatch): Promise<User> {
  return apiFetch<User>("/auth/me/", { method: "PATCH", body: patch });
}

/**
 * Verify the account's phone number. Both calls need a signed-in account, so
 * this is only reachable after the email code has been consumed, since that is what
 * issues the token pair.
 */
export function requestPhoneVerification(phoneNumber: string): Promise<{ message: string }> {
  return apiFetch<{ message: string }>("/auth/verify-phone/request/", {
    method: "POST",
    body: { phone_number: phoneNumber },
  });
}

export function confirmPhoneVerification(input: {
  phone_number: string;
  code: string;
}): Promise<{ message: string; phone_number: string }> {
  return apiFetch<{ message: string; phone_number: string }>("/auth/verify-phone/confirm/", {
    method: "POST",
    body: input,
  });
}

/**
 * End the session. The refresh token is blacklisted server-side so it cannot be
 * replayed. The local pair is cleared either way: a
 * failed call must not strand someone signed in.
 */
export async function logout(): Promise<void> {
  try {
    if (hasSession()) {
      // The API reads the refresh token from the HttpOnly cookie, revokes it
      // and clears the cookie.
      await apiFetch<void>("/auth/logout/", { method: "POST", body: {} });
    }
  } catch {
    // Already expired, already blacklisted, or the API is unreachable. None of
    // those should keep the user signed in on this device.
  } finally {
    clearTokens();
  }
}
