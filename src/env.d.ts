/// <reference types="vite/client" />

interface ImportMetaEnv {
  /**
   * Origin of the Beldium Django API, e.g. `http://localhost:8000`.
   * Set in `.env`; see `.env.example`.
   */
  readonly VITE_API_URL?: string;
  /**
   * Minutes of inactivity before a signed-in user is signed out (default 15,
   * capped at 25 to stay inside the API's 30-minute access-token lifetime).
   */
  readonly VITE_SESSION_IDLE_MINUTES?: string;
  /** Where "Get help" points: an https:// or mailto: link. See src/lib/support.ts. */
  readonly VITE_SUPPORT_URL?: string;
}

/** Set at build time by vite.config.ts. Read them through src/lib/deployment/target.ts. */
declare const __DEPLOY_TARGET__: import("./lib/deployment/map").DeployTarget;
declare const __DEPLOY_ENV__: import("./lib/deployment/map").DeployEnv;
declare const __API_FORWARDER__: boolean;
declare const __STAFF_STEP_UP__: boolean;
