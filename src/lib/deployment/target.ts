import type { DeployEnv, DeployTarget } from "./map";

// Written into the build by vite.config.ts from DEPLOY_TARGET and DEPLOY_ENV,
// so a running server cannot be switched to another group by its environment.
// The names are not secret: they only say which pages this build contains.
export const DEPLOY_TARGET: DeployTarget = __DEPLOY_TARGET__;
export const DEPLOY_ENV: DeployEnv = __DEPLOY_ENV__;

// Off by default. Both wait on docs/backend-changes-for-leke.md.
/** The browser calls its own address, and the server passes the call to the API. */
export const API_FORWARDER: boolean = __API_FORWARDER__;
/** Ask for an authenticator code when the API answers `step_up_required`. */
export const STAFF_STEP_UP: boolean = __STAFF_STEP_UP__;
