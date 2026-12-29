import type { DeployEnv, DeployTarget } from "./map";

// Written into the build by vite.config.ts from DEPLOY_TARGET and DEPLOY_ENV,
// so a running server cannot be switched to another group by its environment.
// The names are not secret: they only say which pages this build contains.
export const DEPLOY_TARGET: DeployTarget = __DEPLOY_TARGET__;
export const DEPLOY_ENV: DeployEnv = __DEPLOY_ENV__;
