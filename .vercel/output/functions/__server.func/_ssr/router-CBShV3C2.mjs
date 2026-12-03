import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime, a as Overlay2, c as Title2, i as Description2, n as Cancel, o as Portal2, r as Content2, s as Root2, t as Action } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { n as readStoredSession, r as useSession, t as SessionProvider } from "./session-kMVJ3CWi.mjs";
import { d as refreshAccessToken, n as accessExpiresAt, p as subscribeSessionExpired, u as readTokens } from "./client-CU6z9Orn.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { i as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
import { J as useHasTokens } from "./queries-DekPZGz_.mjs";
import { n as useAuth, t as AuthProvider } from "./auth-Vm7pVrJ0.mjs";
import { J as redirect, S as useNavigate, _ as lazyRouteComponent, b as Link, d as Scripts, f as HeadContent, g as Outlet, h as createRouter, v as createFileRoute, w as useRouter, y as createRootRouteWithContext } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { n as buttonVariants } from "./button-BkEeRci-.mjs";
import { t as Route } from "./export.exporters._id-BUP1l10o.mjs";
import { n as toast, t as Toaster } from "../_libs/sonner.mjs";
import { t as Route$168 } from "./export.shipments._id-Q934PjV9.mjs";
import { s as isQcHost } from "./hosts-Drzi0nGq.mjs";
import { t as siteTitle } from "./site-title-CC8ITFAK.mjs";
import { t as Route$169 } from "./forgot-password-7lcCJZgx.mjs";
import { t as Route$170 } from "./governance.invitation-DUMEodxN.mjs";
import { t as Route$171 } from "./governance.policies-BxupdFaz.mjs";
import { r as Route$1$172 } from "./logistics.operator.applications._companyId-DWugV0W3.mjs";
import { t as Route$173 } from "./logistics.operator.transport._movementId-3HRmNGga.mjs";
import { t as Route$172 } from "./logistics.regulator.transport._movementId-Bq9exY2j.mjs";
import { t as Route$174 } from "./marketplace.compliance._id-CuRxFxvw.mjs";
import { t as Route$175 } from "./marketplace.rfqs._id-CnADPgqu.mjs";
import { t as Route$176 } from "./mining.applications._applicationId-CKuk8r-e.mjs";
import { t as Route$177 } from "./mining.sites._siteId-B8iGXPOb.mjs";
import { t as Route$178 } from "./onboarding.application-CEz-ZrMB.mjs";
import { t as Route$179 } from "./onboarding.invite-DfhClUHg.mjs";
import { t as Route$180 } from "./onboarding.join-BDN2kK4h.mjs";
import { t as Route$181 } from "./onboarding.role-DycFGEZJ.mjs";
import { t as Route$182 } from "./onboarding.submitted-5uAPbkss.mjs";
import { t as Route$183 } from "./onboarding.verify-DQWuLdXC.mjs";
import { t as Route$184 } from "./processing.environmental-Cmb6C6U3.mjs";
import { t as Route$185 } from "./processing.inspections-CpNzLMGi.mjs";
import { t as Route$186 } from "./processing.nonconformities-DDFBKIoq.mjs";
import { t as Route$187 } from "./transactions._transactionId-D59md4Ib.mjs";
import { t as Route$188 } from "./warehousing.partner.applications._id-BB_ECKyW.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/router-CBShV3C2.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var styles_default = "/assets/styles-EsXuk2Te.css";
var AlertDialog = Root2;
var AlertDialogPortal = Portal2;
var AlertDialogOverlay = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Overlay2, {
	className: cn("fixed inset-0 z-50 bg-black/80 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0", className),
	...props,
	ref
}));
AlertDialogOverlay.displayName = Overlay2.displayName;
var AlertDialogContent = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogOverlay, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Content2, {
	ref,
	className: cn("fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 sm:rounded-lg", className),
	...props
})] }));
AlertDialogContent.displayName = Content2.displayName;
var AlertDialogHeader = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col space-y-2 text-center sm:text-left", className),
	...props
});
AlertDialogHeader.displayName = "AlertDialogHeader";
var AlertDialogFooter = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", className),
	...props
});
AlertDialogFooter.displayName = "AlertDialogFooter";
var AlertDialogTitle = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Title2, {
	ref,
	className: cn("text-lg font-semibold", className),
	...props
}));
AlertDialogTitle.displayName = Title2.displayName;
var AlertDialogDescription = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Description2, {
	ref,
	className: cn("text-sm text-muted-foreground", className),
	...props
}));
AlertDialogDescription.displayName = Description2.displayName;
var AlertDialogAction = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Action, {
	ref,
	className: cn(buttonVariants(), className),
	...props
}));
AlertDialogAction.displayName = Action.displayName;
var AlertDialogCancel = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cancel, {
	ref,
	className: cn(buttonVariants({ variant: "outline" }), "mt-2 sm:mt-0", className),
	...props
}));
AlertDialogCancel.displayName = Cancel.displayName;
var DEFAULT_IDLE_MINUTES = 15;
var MAX_IDLE_MINUTES = 25;
function idleMinutes() {
	const configured = NaN;
	if (!Number.isFinite(configured) || false) return DEFAULT_IDLE_MINUTES;
	return Math.min(configured, MAX_IDLE_MINUTES);
}
var IDLE_MS = idleMinutes() * 6e4;
/** How long the "are you still there?" dialog shows before sign-out. */
var WARNING_MS = Math.min(6e4, IDLE_MS / 2);
/** Refresh the access token once it is this close to expiring. */
var REFRESH_MARGIN_MS = 12e4;
/** Back-off between refresh attempts that came back "unavailable". */
var REFRESH_RETRY_MS = 15e3;
/** mousemove fires constantly; only persist activity this often. */
var ACTIVITY_WRITE_MS = 5e3;
var TICK_MS = 1e3;
var ACTIVITY_KEY = "beldium.activity.v1";
var ACTIVITY_EVENTS = [
	"pointerdown",
	"pointermove",
	"keydown",
	"wheel",
	"scroll",
	"touchstart"
];
var memoryActivity = null;
function readActivity() {
	let stored = null;
	try {
		const raw = window.localStorage.getItem(ACTIVITY_KEY);
		const parsed = raw ? Number(raw) : NaN;
		stored = Number.isFinite(parsed) ? parsed : null;
	} catch {}
	if (stored === null) return memoryActivity;
	if (memoryActivity === null) return stored;
	return Math.max(stored, memoryActivity);
}
function writeActivity(at) {
	memoryActivity = at;
	try {
		window.localStorage.setItem(ACTIVITY_KEY, String(at));
	} catch {}
}
function clearActivity() {
	memoryActivity = null;
	try {
		window.localStorage.removeItem(ACTIVITY_KEY);
	} catch {}
}
function SessionTimeout() {
	const hasTokens = useHasTokens();
	const auth = useAuth();
	const session = useSession();
	const navigate = useNavigate();
	/** Milliseconds left before sign-out while the warning is up, else null. */
	const [remaining, setRemaining] = import_react.useState(null);
	const warningRef = import_react.useRef(false);
	warningRef.current = remaining !== null;
	const latest = import_react.useRef({
		auth,
		session,
		navigate
	});
	latest.current = {
		auth,
		session,
		navigate
	};
	const endingRef = import_react.useRef(false);
	const end = import_react.useCallback(async (reason) => {
		if (endingRef.current) return;
		endingRef.current = true;
		setRemaining(null);
		clearActivity();
		const { auth, session, navigate } = latest.current;
		try {
			await auth.signOut();
		} finally {
			session.signOut();
			endingRef.current = false;
		}
		toast.info(reason === "idle" ? "You were signed out after a period of inactivity." : "Your session has expired. Please sign in again.");
		navigate({ to: "/signin" });
	}, []);
	import_react.useEffect(() => subscribeSessionExpired(() => void end("expired")), [end]);
	import_react.useEffect(() => {
		if (!hasTokens) {
			setRemaining(null);
			return;
		}
		if (readActivity() === null) writeActivity(Date.now());
		let lastWrite = 0;
		const onActivity = () => {
			if (warningRef.current) return;
			const now = Date.now();
			memoryActivity = now;
			if (now - lastWrite >= ACTIVITY_WRITE_MS) {
				lastWrite = now;
				writeActivity(now);
			}
		};
		let lastRefreshAttempt = 0;
		const tick = () => {
			if (endingRef.current) return;
			const now = Date.now();
			const idle = now - (readActivity() ?? now);
			if (idle >= IDLE_MS) {
				end("idle");
				return;
			}
			setRemaining(idle >= IDLE_MS - WARNING_MS ? IDLE_MS - idle : null);
			const tokens = readTokens();
			const expiresAt = tokens ? accessExpiresAt(tokens.access) : null;
			if (expiresAt !== null && expiresAt - now <= REFRESH_MARGIN_MS && idle < IDLE_MS - WARNING_MS && now - lastRefreshAttempt >= REFRESH_RETRY_MS) {
				lastRefreshAttempt = now;
				refreshAccessToken();
			}
		};
		const onVisible = () => {
			if (document.visibilityState === "visible") tick();
		};
		for (const name of ACTIVITY_EVENTS) window.addEventListener(name, onActivity, {
			passive: true,
			capture: true
		});
		document.addEventListener("visibilitychange", onVisible);
		const timer = window.setInterval(tick, TICK_MS);
		tick();
		return () => {
			for (const name of ACTIVITY_EVENTS) window.removeEventListener(name, onActivity, { capture: true });
			document.removeEventListener("visibilitychange", onVisible);
			window.clearInterval(timer);
		};
	}, [hasTokens, end]);
	const staySignedIn = () => {
		writeActivity(Date.now());
		setRemaining(null);
		const tokens = readTokens();
		const expiresAt = tokens ? accessExpiresAt(tokens.access) : null;
		if (expiresAt !== null && expiresAt - Date.now() <= REFRESH_MARGIN_MS) refreshAccessToken();
	};
	const seconds = remaining === null ? 0 : Math.max(0, Math.ceil(remaining / 1e3));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialog, {
		open: remaining !== null,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogTitle, { children: "Are you still there?" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogDescription, { children: [
			"For your security you'll be signed out in",
			" ",
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "font-semibold tabular-nums text-foreground",
				children: [seconds, "s"]
			}),
			" because of inactivity."
		] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, {
			onClick: () => void end("idle"),
			children: "Sign out now"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogAction, {
			onClick: staySignedIn,
			children: "Stay signed in"
		})] })] })
	});
}
var Toaster$1 = ({ ...props }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, {
		className: "toaster group",
		toastOptions: { classNames: {
			toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
			description: "group-[.toast]:text-muted-foreground",
			actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
			cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
		} },
		...props
	});
};
function reportLovableError(error, context = {}) {
	if (typeof window === "undefined") return;
	window.__lovableEvents?.captureException?.(error, {
		source: "react_error_boundary",
		route: window.location.pathname,
		...context
	}, {
		mechanism: "react_error_boundary",
		handled: false,
		severity: "error"
	});
	const message = error instanceof Response ? `Response ${error.status}${error.url ? ` at ${error.url}` : ""}` : error instanceof Error ? error.message : String(error);
	const stack = error instanceof Error ? error.stack : void 0;
	window.__lovableReportRuntimeError?.({
		message,
		...stack !== void 0 && { stack },
		filename: window.location.pathname
	});
}
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-7xl font-bold text-foreground",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-xl font-semibold text-foreground",
					children: "Page not found"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "The page you're looking for doesn't exist or has been moved."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Go home"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		reportLovableError(error, { boundary: "tanstack_root_error_component" });
	}, [error]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-semibold tracking-tight text-foreground",
					children: "This page didn't load"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Something went wrong on our end. You can try refreshing or head back home."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Try again"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
						children: "Go home"
					})]
				})
			]
		})
	});
}
var Route$167 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: siteTitle("Beldium Compliance") },
			{
				name: "description",
				content: "Independent compliance verification across the Nigerian minerals value chain, mining, processing, quality, warehousing, logistics, export and marketplace."
			},
			{
				name: "author",
				content: "Beldium"
			},
			{
				property: "og:title",
				content: siteTitle("Beldium Compliance")
			},
			{
				property: "og:description",
				content: "Independent compliance verification across the Nigerian minerals value chain."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "icon",
				href: "/favicon.ico",
				type: "image/x-icon"
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@500;600;700&display=swap"
			}
		]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$167.useRouteContext();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryClientProvider, {
		client: queryClient,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SessionProvider, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster$1, { position: "top-right" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SessionTimeout, {})
		] }) })
	});
}
var $$splitComponentImporter$159 = () => import("./routes-bcJHv9-N.mjs");
var Route$166 = createFileRoute("/")({
	ssr: false,
	beforeLoad: () => {
		if (!isQcHost()) return;
		const session = readStoredSession();
		throw redirect({
			to: session?.vertical === "quality" ? "/quality/dashboard" : "/signin",
			replace: true
		});
	},
	head: () => ({ meta: [
		{ title: siteTitle("Beldium Compliance Platform") },
		{
			name: "description",
			content: "Independent compliance verification across the Nigerian minerals value chain: mining, processing, quality, warehousing, logistics, export and marketplace."
		},
		{
			property: "og:title",
			content: siteTitle("Beldium Compliance Platform")
		},
		{
			property: "og:description",
			content: "Register or sign in to the Beldium compliance platform."
		},
		{
			property: "og:type",
			content: "website"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$159, "component")
});
var $$splitComponentImporter$158 = () => import("./export-DtGGHeWM.mjs");
var Route$165 = createFileRoute("/export")({
	head: () => ({ meta: [{ title: "Beldium Export Compliance" }, {
		name: "description",
		content: "Consignment verification, evidence review and export compliance records for Nigerian mineral exports."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$158, "component")
});
var $$splitComponentImporter$157 = () => import("./governance-BiWAU-CJ.mjs");
var Route$164 = createFileRoute("/governance")({
	head: () => ({ meta: [{ title: "Beldium Governance & Risk" }, {
		name: "description",
		content: "Governance, risk and policy intelligence across Beldium's mineral supply chain: policy, enterprise risk, regulatory analysis and cross sector oversight."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$157, "component")
});
var $$splitComponentImporter$156 = () => import("./logistics-Dza1cFbl.mjs");
var Route$163 = createFileRoute("/logistics")({
	head: () => ({ meta: [{ title: "Beldium Logistics Compliance" }, {
		name: "description",
		content: "Carrier accreditation, fleet and driver compliance, and movement audit for Nigerian mineral logistics."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$156, "component")
});
/** Every partner page reads the signed-in company, so it has to be there first. */
var $$splitComponentImporter$155 = () => import("./marketplace-CItakIiL.mjs");
var Route$162 = createFileRoute("/marketplace")({
	head: () => ({ meta: [{ title: "Beldium Marketplace Compliance" }, {
		name: "description",
		content: "Verified offtake for Nigerian minerals: RFQs, offers, orders and settlement against compliance records."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$155, "component")
});
var $$splitComponentImporter$154 = () => import("./mining-SlJKQn9t.mjs");
var Route$161 = createFileRoute("/mining")({
	ssr: false,
	head: () => ({ meta: [{ title: "Beldium Mining Compliance" }, {
		name: "description",
		content: "Site licensing, production, sampling and environmental oversight for Nigerian mining operations."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$154, "component")
});
var $$splitComponentImporter$153 = () => import("./onboarding-CJVMiCUO.mjs");
var Route$160 = createFileRoute("/onboarding")({
	ssr: false,
	head: () => ({ meta: [
		{ title: siteTitle("Create your account | Beldium Compliance") },
		{
			name: "description",
			content: "Register your organisation, inspection body, practice or oversight account across any of the seven Beldium compliance sectors."
		},
		{
			property: "og:title",
			content: siteTitle("Create your account | Beldium Compliance")
		},
		{
			property: "og:description",
			content: "Sector-based onboarding for the Beldium compliance platform."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$153, "component")
});
var $$splitComponentImporter$152 = () => import("./processing-CAkjI2IO.mjs");
var Route$159 = createFileRoute("/processing")({
	head: () => ({ meta: [{ title: "Beldium Processing Compliance" }, {
		name: "description",
		content: "Processor onboarding, traceability, incidents and environmental monitoring for Nigerian mineral processing facilities."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$152, "component")
});
var $$splitComponentImporter$151 = () => import("./quality-DsvFnIVK.mjs");
var Route$158 = createFileRoute("/quality")({
	head: () => ({ meta: [{ title: "Beldium Quality & Control" }, {
		name: "description",
		content: "Sample custody, laboratory testing and material certificates for Nigerian mineral supply chains."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$151, "component")
});
var $$splitComponentImporter$150 = () => import("./signin-Bn192g-v.mjs");
var Route$157 = createFileRoute("/signin")({
	ssr: false,
	head: () => ({ meta: [
		{ title: siteTitle("Sign in | Beldium Compliance") },
		{
			name: "description",
			content: "Sign in to Beldium Compliance. Choose your sector, mining, processing, quality, warehousing, logistics, export or marketplace, and the role you hold within it."
		},
		{
			property: "og:title",
			content: siteTitle("Sign in | Beldium Compliance")
		},
		{
			property: "og:description",
			content: "One sign-in across the Beldium compliance sectors."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$150, "component")
});
/** The roles this site signs people in to for a sector. */
var $$splitComponentImporter$149 = () => import("./warehousing-BZY5xCwo.mjs");
var Route$156 = createFileRoute("/warehousing")({
	head: () => ({ meta: [{ title: "Beldium Warehousing Compliance" }, {
		name: "description",
		content: "Facility accreditation, inventory custody and release control for Nigerian mineral warehousing."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$149, "component")
});
var $$splitComponentImporter$148 = () => import("./export.index-BR4-ZvSP.mjs");
var Route$155 = createFileRoute("/export/")({ component: lazyRouteComponent($$splitComponentImporter$148, "component") });
var $$splitComponentImporter$147 = () => import("./export.dashboard-BVIYUlFx.mjs");
var Route$154 = createFileRoute("/export/dashboard")({
	head: () => ({ meta: [{ title: "Exporter Dashboard | Beldium Export Compliance" }, {
		name: "description",
		content: "Exporter view of compliance status, score, live consignments and expiring documents."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$147, "component")
});
var $$splitComponentImporter$146 = () => import("./export.documents-w6gzpJ3_.mjs");
var Route$153 = createFileRoute("/export/documents")({
	head: () => ({ meta: [{ title: "Document Register | Beldium Export Compliance" }, {
		name: "description",
		content: "Every application document with issuer, reference, expiry and verification status."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$146, "component")
});
var $$splitComponentImporter$145 = () => import("./export.monitoring-Du14Aldc.mjs");
var Route$152 = createFileRoute("/export/monitoring")({
	head: () => ({ meta: [{ title: "Monitoring | Beldium Export Compliance" }, {
		name: "description",
		content: "Notifications on submissions, decisions, information requests and expiring evidence."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$145, "component")
});
var $$splitComponentImporter$144 = () => import("./export.oversight-B9-pW_f4.mjs");
var Route$151 = createFileRoute("/export/oversight")({
	head: () => ({ meta: [{ title: "Regulatory Oversight | Beldium Export Compliance" }, {
		name: "description",
		content: "Read-only oversight of exporter admission applications and compliance activity."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$144, "component")
});
var $$splitComponentImporter$143 = () => import("./export.queue-BSZCTqtM.mjs");
var Route$150 = createFileRoute("/export/queue")({
	head: () => ({ meta: [{ title: "Review Queue | Beldium Export Compliance" }, {
		name: "description",
		content: "Compliance operator work queue: triage exporter admission applications by risk and status."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$143, "component")
});
var $$splitComponentImporter$142 = () => import("./export.security-CG8hIEJS.mjs");
var Route$149 = createFileRoute("/export/security")({ component: lazyRouteComponent($$splitComponentImporter$142, "component") });
var $$splitComponentImporter$141 = () => import("./export.team-B-puanBW.mjs");
var Route$148 = createFileRoute("/export/team")({ component: lazyRouteComponent($$splitComponentImporter$141, "component") });
var Route$147 = createFileRoute("/governance/")({ beforeLoad: () => {
	throw redirect({ to: "/governance/dashboard" });
} });
var $$splitComponentImporter$140 = () => import("./governance.admin-B5TseZgl.mjs");
var Route$146 = createFileRoute("/governance/admin")({ component: lazyRouteComponent($$splitComponentImporter$140, "component") });
var $$splitComponentImporter$139 = () => import("./governance.compliance-BhVlBgQv.mjs");
var Route$145 = createFileRoute("/governance/compliance")({ component: lazyRouteComponent($$splitComponentImporter$139, "component") });
var $$splitComponentImporter$138 = () => import("./governance.copilot-CJoBkZ4h.mjs");
var Route$144 = createFileRoute("/governance/copilot")({ component: lazyRouteComponent($$splitComponentImporter$138, "component") });
var $$splitComponentImporter$137 = () => import("./governance.dashboard-Cx4ElT2b.mjs");
var Route$143 = createFileRoute("/governance/dashboard")({ component: lazyRouteComponent($$splitComponentImporter$137, "component") });
var $$splitComponentImporter$136 = () => import("./governance.documents-D3Pom464.mjs");
var Route$142 = createFileRoute("/governance/documents")({ component: lazyRouteComponent($$splitComponentImporter$136, "component") });
var $$splitComponentImporter$135 = () => import("./governance.impact-ChtoTbrI.mjs");
var Route$141 = createFileRoute("/governance/impact")({ component: lazyRouteComponent($$splitComponentImporter$135, "component") });
var $$splitComponentImporter$134 = () => import("./governance.regulatory-BOhOi64x.mjs");
var Route$140 = createFileRoute("/governance/regulatory")({ component: lazyRouteComponent($$splitComponentImporter$134, "component") });
var $$splitComponentImporter$133 = () => import("./governance.request-access-RjAjFsNu.mjs");
var Route$139 = createFileRoute("/governance/request-access")({
	ssr: false,
	head: () => ({ meta: [{ title: "Request access | Beldium Governance" }] }),
	component: lazyRouteComponent($$splitComponentImporter$133, "component")
});
var $$splitComponentImporter$132 = () => import("./governance.risks-BwtibBIM.mjs");
var Route$138 = createFileRoute("/governance/risks")({ component: lazyRouteComponent($$splitComponentImporter$132, "component") });
var $$splitComponentImporter$131 = () => import("./governance.roadmap-C8VVG5kw.mjs");
var Route$137 = createFileRoute("/governance/roadmap")({ component: lazyRouteComponent($$splitComponentImporter$131, "component") });
var $$splitComponentImporter$130 = () => import("./governance.security-DJld3rE_.mjs");
var Route$136 = createFileRoute("/governance/security")({ component: lazyRouteComponent($$splitComponentImporter$130, "component") });
var $$splitComponentImporter$129 = () => import("./governance.stakeholders-DIvMwhrf.mjs");
var Route$135 = createFileRoute("/governance/stakeholders")({ component: lazyRouteComponent($$splitComponentImporter$129, "component") });
var $$splitComponentImporter$128 = () => import("./logistics.index-DAbaX8vM.mjs");
var Route$134 = createFileRoute("/logistics/")({ component: lazyRouteComponent($$splitComponentImporter$128, "component") });
var $$splitComponentImporter$127 = () => import("./logistics.security--bu6cN2o.mjs");
var Route$133 = createFileRoute("/logistics/security")({ component: lazyRouteComponent($$splitComponentImporter$127, "component") });
var $$splitComponentImporter$126 = () => import("./logistics.team-DL_LblBJ.mjs");
var Route$132 = createFileRoute("/logistics/team")({ component: lazyRouteComponent($$splitComponentImporter$126, "component") });
var Route$131 = createFileRoute("/marketplace/")({ beforeLoad: () => {
	throw redirect({ to: "/marketplace/dashboard" });
} });
var $$splitComponentImporter$125 = () => import("./marketplace.dashboard-TKf6GmVP.mjs");
var Route$130 = createFileRoute("/marketplace/dashboard")({
	head: () => ({ meta: [
		{ title: "Dashboard | Beldium Marketplace Compliance" },
		{
			name: "description",
			content: "Role-aware operating picture for compliance, offtake, purchasing and OEM demand."
		},
		{
			property: "og:title",
			content: "Dashboard | Beldium Marketplace Compliance"
		},
		{
			property: "og:description",
			content: "Queues, contracted cover, RFQ progress and financing status at a glance."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$125, "component")
});
var $$splitComponentImporter$124 = () => import("./marketplace.documents-COJZQT_N.mjs");
var Route$129 = createFileRoute("/marketplace/documents")({
	head: () => ({ meta: [
		{ title: "Documents | Beldium Marketplace Compliance" },
		{
			name: "description",
			content: "KYC, traceability and trade documents with verification and expiry status."
		},
		{
			property: "og:title",
			content: "Documents | Beldium Marketplace Compliance"
		},
		{
			property: "og:description",
			content: "Central document register across onboarding and trade files."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$124, "component")
});
var $$splitComponentImporter$123 = () => import("./marketplace.finance-EXig1eqb.mjs");
var Route$128 = createFileRoute("/marketplace/finance")({
	head: () => ({ meta: [
		{ title: "Trade & supply-chain finance | Beldium" },
		{
			name: "description",
			content: "Structure the $500m financing requirement on a $600m offtake commitment with a $100m buyer contribution."
		},
		{
			property: "og:title",
			content: "Trade & supply-chain finance | Beldium"
		},
		{
			property: "og:description",
			content: "Financing gap, instrument selection and readiness checks for aggregated offtake."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$123, "component")
});
var $$splitComponentImporter$122 = () => import("./marketplace.marketplace-Ds9gvY4l.mjs");
var Route$127 = createFileRoute("/marketplace/marketplace")({
	head: () => ({ meta: [
		{ title: "Find supply | Beldium Marketplace" },
		{
			name: "description",
			content: "Search verified mine supply by commodity, grade, origin and available capacity."
		},
		{
			property: "og:title",
			content: "Find supply | Beldium Marketplace"
		},
		{
			property: "og:description",
			content: "Verified producer capacity indexed for aggregation into offtake RFQs."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$122, "component")
});
var $$splitComponentImporter$121 = () => import("./marketplace.notifications-B-vtkqKE.mjs");
var Route$126 = createFileRoute("/marketplace/notifications")({
	head: () => ({ meta: [
		{ title: "Notifications | Beldium Marketplace" },
		{
			name: "description",
			content: "In-app, email and SMS notifications across compliance decisions, RFQ aggregation and shipments."
		},
		{
			property: "og:title",
			content: "Notifications | Beldium Marketplace"
		},
		{
			property: "og:description",
			content: "Multi-channel notification log for your role."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$121, "component")
});
var $$splitComponentImporter$120 = () => import("./marketplace.offers-DuEC0D9K.mjs");
var Route$125 = createFileRoute("/marketplace/offers")({
	head: () => ({ meta: [
		{ title: "Offers | Beldium Marketplace" },
		{
			name: "description",
			content: "Indicative miner offers against your open RFQs, with price, volume and compliance state."
		},
		{
			property: "og:title",
			content: "Offers | Beldium Marketplace"
		},
		{
			property: "og:description",
			content: "Compare indicative allocations from verified producers."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$120, "component")
});
var $$splitComponentImporter$119 = () => import("./marketplace.orders-NS25MYEu.mjs");
var Route$124 = createFileRoute("/marketplace/orders")({
	head: () => ({ meta: [
		{ title: "Orders, contracts & transaction services | Beldium" },
		{
			name: "description",
			content: "Track contracted volume and configure logistics, insurance, quality and finance services."
		},
		{
			property: "og:title",
			content: "Orders, contracts & transaction services | Beldium"
		},
		{
			property: "og:description",
			content: "Set up transaction services for accepted aggregated supply."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$119, "component")
});
var $$splitComponentImporter$118 = () => import("./marketplace.security-Csuvfthg.mjs");
var Route$123 = createFileRoute("/marketplace/security")({ component: lazyRouteComponent($$splitComponentImporter$118, "component") });
var $$splitComponentImporter$117 = () => import("./marketplace.team-BBcz32vu.mjs");
var Route$122 = createFileRoute("/marketplace/team")({ component: lazyRouteComponent($$splitComponentImporter$117, "component") });
var Route$121 = createFileRoute("/mining/")({ beforeLoad: () => {
	throw redirect({ to: "/mining/dashboard" });
} });
var $$splitComponentImporter$116 = () => import("./mining.actions-5RWxf1xr.mjs");
var Route$120 = createFileRoute("/mining/actions")({ component: lazyRouteComponent($$splitComponentImporter$116, "component") });
/**
* One to-do list for the miner, built from three registers the store already
* loads: open information requests, findings that need corrective action, and
* licences inside the 90-day window. Soonest due first.
*/
var $$splitComponentImporter$115 = () => import("./mining.audit-DmP7ewET.mjs");
var Route$119 = createFileRoute("/mining/audit")({ component: lazyRouteComponent($$splitComponentImporter$115, "component") });
/** "production_record_created" -> "Production record created". */
var $$splitComponentImporter$114 = () => import("./mining.compliance-BTFz3IRM.mjs");
var Route$118 = createFileRoute("/mining/compliance")({ component: lazyRouteComponent($$splitComponentImporter$114, "component") });
var $$splitComponentImporter$113 = () => import("./mining.dashboard-DSj8lyNr.mjs");
var Route$117 = createFileRoute("/mining/dashboard")({ component: lazyRouteComponent($$splitComponentImporter$113, "component") });
var $$splitComponentImporter$112 = () => import("./mining.documents-BUmLPIo9.mjs");
var Route$116 = createFileRoute("/mining/documents")({ component: lazyRouteComponent($$splitComponentImporter$112, "component") });
var $$splitComponentImporter$111 = () => import("./mining.environmental-D9VVqDHQ.mjs");
var Route$115 = createFileRoute("/mining/environmental")({ component: lazyRouteComponent($$splitComponentImporter$111, "component") });
var $$splitComponentImporter$110 = () => import("./mining.inspections-CTw2In5p.mjs");
var Route$114 = createFileRoute("/mining/inspections")({ component: lazyRouteComponent($$splitComponentImporter$110, "component") });
/** Old rows may hold something other than a list; treat that as no findings. */
var $$splitComponentImporter$109 = () => import("./mining.inventory-gPZEpxep.mjs");
var Route$113 = createFileRoute("/mining/inventory")({ component: lazyRouteComponent($$splitComponentImporter$109, "component") });
var $$splitComponentImporter$108 = () => import("./mining.nonconformities-BAgbCOjv.mjs");
var Route$112 = createFileRoute("/mining/nonconformities")({ component: lazyRouteComponent($$splitComponentImporter$108, "component") });
var $$splitComponentImporter$107 = () => import("./mining.organisations-Z9mhGfAT.mjs");
var Route$111 = createFileRoute("/mining/organisations")({ component: lazyRouteComponent($$splitComponentImporter$107, "component") });
/**
* Your own register of mining organisations. Nothing is decided here: the
* verification happens on the claimed application's review screen. In progress
* takes you back to verifications you have started; History lists the
* organisations you have decided.
*/
var $$splitComponentImporter$106 = () => import("./mining.production-BTfVf9r8.mjs");
var Route$110 = createFileRoute("/mining/production")({ component: lazyRouteComponent($$splitComponentImporter$106, "component") });
var $$splitComponentImporter$105 = () => import("./mining.reports-BgBSq012.mjs");
var Route$109 = createFileRoute("/mining/reports")({ component: lazyRouteComponent($$splitComponentImporter$105, "component") });
/** Must match `mining.reports.ALL_REGIONS` on the server. */
var $$splitComponentImporter$104 = () => import("./mining.reviews-DvhkfXvI.mjs");
var Route$108 = createFileRoute("/mining/reviews")({ component: lazyRouteComponent($$splitComponentImporter$104, "component") });
var $$splitComponentImporter$103 = () => import("./mining.risk-LmUpy1gg.mjs");
var Route$107 = createFileRoute("/mining/risk")({ component: lazyRouteComponent($$splitComponentImporter$103, "component") });
/** The three weakest scoring factors, worst first. */
var $$splitComponentImporter$102 = () => import("./mining.sampling-CUZPqC9V.mjs");
var Route$106 = createFileRoute("/mining/sampling")({ component: lazyRouteComponent($$splitComponentImporter$102, "component") });
var $$splitComponentImporter$101 = () => import("./mining.security-BOZQ-FCh.mjs");
var Route$105 = createFileRoute("/mining/security")({ component: lazyRouteComponent($$splitComponentImporter$101, "component") });
var $$splitComponentImporter$100 = () => import("./mining.team-BJC8Sx1K.mjs");
var Route$104 = createFileRoute("/mining/team")({ component: lazyRouteComponent($$splitComponentImporter$100, "component") });
var $$splitComponentImporter$99 = () => import("./mining.transactions-_Q9qyY-_.mjs");
var Route$103 = createFileRoute("/mining/transactions")({ component: lazyRouteComponent($$splitComponentImporter$99, "component") });
/**
* Sales and offtake of the miner's material. Today these come from each
* site's own `transactions` record. When the backend exposes a transactions
* endpoint fed by marketplace orders and logistics movements (task BE-M3,
* decision D1), swap the source here; the table stays the same.
*/
var Route$102 = createFileRoute("/onboarding/")({
	validateSearch: (search) => typeof search["invitation"] === "string" ? { invitation: search["invitation"] } : {},
	beforeLoad: ({ search }) => {
		if (search.invitation) throw redirect({
			to: "/onboarding/invite",
			search: { token: search.invitation }
		});
		throw redirect({ to: "/onboarding/sector" });
	}
});
var $$splitComponentImporter$98 = () => import("./onboarding.account-BDftsVaP.mjs");
var Route$101 = createFileRoute("/onboarding/account")({ component: lazyRouteComponent($$splitComponentImporter$98, "component") });
var $$splitComponentImporter$97 = () => import("./onboarding.admin-Cuk2t97p.mjs");
var Route$100 = createFileRoute("/onboarding/admin")({ component: lazyRouteComponent($$splitComponentImporter$97, "component") });
var $$splitComponentImporter$96 = () => import("./onboarding.dashboard-GoVPc3rU.mjs");
var Route$99 = createFileRoute("/onboarding/dashboard")({ component: lazyRouteComponent($$splitComponentImporter$96, "component") });
/** Backend `progress.sections` keys, in the order the flow presents them. */
var $$splitComponentImporter$95 = () => import("./onboarding.path-Dn9Sw2tT.mjs");
var Route$98 = createFileRoute("/onboarding/path")({ component: lazyRouteComponent($$splitComponentImporter$95, "component") });
var $$splitComponentImporter$94 = () => import("./onboarding.pending-CIfHgq3t.mjs");
var Route$97 = createFileRoute("/onboarding/pending")({
	head: () => ({ meta: [{ title: siteTitle("Waiting for approval | Beldium Compliance") }] }),
	component: lazyRouteComponent($$splitComponentImporter$94, "component")
});
/**
* The one screen a pending member sees (backend plan section 2): their
* request to join a company is waiting for the company administrator. No
* company data is shown until it is approved.
*/
var $$splitComponentImporter$93 = () => import("./onboarding.sector-DxU2AZ7k.mjs");
var Route$96 = createFileRoute("/onboarding/sector")({ component: lazyRouteComponent($$splitComponentImporter$93, "component") });
var $$splitComponentImporter$92 = () => import("./onboarding.welcome-VLOfyMLn.mjs");
var Route$95 = createFileRoute("/onboarding/welcome")({ component: lazyRouteComponent($$splitComponentImporter$92, "component") });
var Route$94 = createFileRoute("/processing/")({ beforeLoad: () => {
	throw redirect({ to: "/processing/dashboard" });
} });
var $$splitComponentImporter$91 = () => import("./processing.application-ayNFoLRe.mjs");
var Route$93 = createFileRoute("/processing/application")({
	head: () => ({ meta: [{ title: "My application · Beldium Processing Compliance" }, {
		name: "description",
		content: "Complete your processing compliance application section by section: answer the required questions, upload supporting evidence and submit for review."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$91, "component")
});
/**
* One section's questions. The prompts come from the server's checklist, so a
* change to the compliance requirements shows up here without a frontend
* release; answers already on record are matched to them by label.
*/
var $$splitComponentImporter$90 = () => import("./processing.applications-uJulusHd.mjs");
var Route$92 = createFileRoute("/processing/applications")({
	head: () => ({ meta: [
		{ title: "Applications · Beldium Processing Compliance" },
		{
			name: "description",
			content: "Processor application review queue with completeness, risk band and stage for each submission."
		},
		{
			property: "og:title",
			content: "Applications · Beldium Processing Compliance"
		},
		{
			property: "og:description",
			content: "Processor application review queue for the Beldium compliance desk."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$90, "component")
});
var $$splitComponentImporter$89 = () => import("./processing.audit-CT1IKGla.mjs");
var Route$91 = createFileRoute("/processing/audit")({
	head: () => ({ meta: [
		{ title: "Audit trail · Beldium Processing Compliance" },
		{
			name: "description",
			content: "Chronological record of review actions, decisions, inspections and platform events across the compliance system."
		},
		{
			property: "og:title",
			content: "Audit trail · Beldium Processing Compliance"
		},
		{
			property: "og:description",
			content: "Chronological compliance audit history with actor, action and target."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$89, "component")
});
var $$splitComponentImporter$88 = () => import("./processing.dashboard-DmdLT3Zg.mjs");
var Route$90 = createFileRoute("/processing/dashboard")({
	head: () => ({ meta: [
		{ title: "Dashboard · Beldium Processing Compliance" },
		{
			name: "description",
			content: "Role-specific compliance dashboard covering applications, risk, non-conformities, inspections and environmental signals."
		},
		{
			property: "og:title",
			content: "Dashboard · Beldium Processing Compliance"
		},
		{
			property: "og:description",
			content: "Role-specific compliance and oversight dashboard for mineral processing facilities."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$88, "component")
});
/**
* The applicant's own position: how far their submission has got, what is
* still outstanding, and what the desk has asked of them.
*/
var $$splitComponentImporter$87 = () => import("./processing.incidents-CX5loK3Y.mjs");
var Route$89 = createFileRoute("/processing/incidents")({
	head: () => ({ meta: [
		{ title: "Incidents · Beldium Processing Compliance" },
		{
			name: "description",
			content: "Reported health, safety and environmental incidents at licensed processing facilities with investigation status."
		},
		{
			property: "og:title",
			content: "Incidents · Beldium Processing Compliance"
		},
		{
			property: "og:description",
			content: "HSE incident register for licensed processing facilities."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$87, "component")
});
var $$splitComponentImporter$86 = () => import("./processing.monitoring-F25YNIFI.mjs");
var Route$88 = createFileRoute("/processing/monitoring")({
	head: () => ({ meta: [
		{ title: "Compliance monitoring · Beldium Processing Compliance" },
		{
			name: "description",
			content: "Continuous compliance monitoring by region, processing type and score band across registered processors."
		},
		{
			property: "og:title",
			content: "Compliance monitoring · Beldium Processing Compliance"
		},
		{
			property: "og:description",
			content: "Continuous compliance monitoring across regions and processing types."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$86, "component")
});
var $$splitComponentImporter$85 = () => import("./processing.onboarding-BICuRqiH.mjs");
var Route$87 = createFileRoute("/processing/onboarding")({
	head: () => ({ meta: [
		{ title: "New application · Beldium Processing Compliance" },
		{
			name: "description",
			content: "Processor onboarding: select a processing type and see the conditional evidence requirements it triggers."
		},
		{
			property: "og:title",
			content: "New application · Beldium Processing Compliance"
		},
		{
			property: "og:description",
			content: "Processor onboarding with conditional requirement surfacing by processing type."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$85, "component")
});
var $$splitComponentImporter$84 = () => import("./processing.processors-pGHTgT5N.mjs");
var Route$86 = createFileRoute("/processing/processors")({
	head: () => ({ meta: [
		{ title: "Processors & facilities · Beldium Processing Compliance" },
		{
			name: "description",
			content: "Register of licensed mineral processors and facilities with compliance score, standing and inspection history."
		},
		{
			property: "og:title",
			content: "Processors & facilities · Beldium Processing Compliance"
		},
		{
			property: "og:description",
			content: "Register of licensed mineral processors and their facilities."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$84, "component")
});
var $$splitComponentImporter$83 = () => import("./processing.reports-Dv4DYF9Q.mjs");
var Route$85 = createFileRoute("/processing/reports")({
	head: () => ({ meta: [
		{ title: "Reports · Beldium Processing Compliance" },
		{
			name: "description",
			content: "Generate and browse national, regional and thematic processing-compliance reports for oversight review."
		},
		{
			property: "og:title",
			content: "Reports · Beldium Processing Compliance"
		},
		{
			property: "og:description",
			content: "Compliance report library and generation for oversight users."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$83, "component")
});
var $$splitComponentImporter$82 = () => import("./processing.security-R6NwSxOU.mjs");
var Route$84 = createFileRoute("/processing/security")({ component: lazyRouteComponent($$splitComponentImporter$82, "component") });
var $$splitComponentImporter$81 = () => import("./processing.team-Cs_ZA2ND.mjs");
var Route$83 = createFileRoute("/processing/team")({ component: lazyRouteComponent($$splitComponentImporter$81, "component") });
var $$splitComponentImporter$80 = () => import("./processing.traceability-DD4He1tu.mjs");
var Route$82 = createFileRoute("/processing/traceability")({
	head: () => ({ meta: [
		{ title: "Operational traceability · Beldium Processing Compliance" },
		{
			name: "description",
			content: "Input batch to production run to output batch to post-process quality, anchored to Beldium Batch IDs."
		},
		{
			property: "og:title",
			content: "Operational traceability · Beldium Processing Compliance"
		},
		{
			property: "og:description",
			content: "Beldium Batch ID traceability across production runs and post-process quality."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$80, "component")
});
var Route$81 = createFileRoute("/quality/")({ beforeLoad: () => {
	throw redirect({ to: "/quality/dashboard" });
} });
var $$splitComponentImporter$79 = () => import("./quality.audit-kcGcebM0.mjs");
var Route$80 = createFileRoute("/quality/audit")({
	head: () => ({ meta: [{ title: "Audit trail | Beldium Quality & Control" }, {
		name: "description",
		content: "Append only record of every Q&C action, refused attempts included."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$79, "component")
});
var $$splitComponentImporter$78 = () => import("./quality.dashboard-xEQwZf_L.mjs");
var Route$79 = createFileRoute("/quality/dashboard")({
	head: () => ({ meta: [
		{ title: "Role dashboard | Beldium Quality & Control" },
		{
			name: "description",
			content: "Role-specific compliance dashboard: verification queue, custody status, testing throughput and certificate trust signals."
		},
		{
			property: "og:title",
			content: "Role dashboard | Beldium Quality & Control"
		},
		{
			property: "og:description",
			content: "Verification queue, custody status, testing throughput and certificate trust."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$78, "component")
});
var $$splitComponentImporter$77 = () => import("./quality.nonconformities-CBqg4x0r.mjs");
var Route$78 = createFileRoute("/quality/nonconformities")({
	head: () => ({ meta: [
		{ title: "Non-conformities & corrective actions | Beldium" },
		{
			name: "description",
			content: "Raise non-conformities against partners, track corrective and preventive actions to closure, and keep the material trust chain intact."
		},
		{
			property: "og:title",
			content: "Non-conformities & corrective actions | Beldium"
		},
		{
			property: "og:description",
			content: "CAPA supervision from finding to verified closure."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$77, "component")
});
var $$splitComponentImporter$76 = () => import("./quality.security-ClATdmgS.mjs");
var Route$77 = createFileRoute("/quality/security")({ component: lazyRouteComponent($$splitComponentImporter$76, "component") });
var $$splitComponentImporter$75 = () => import("./quality.settings-Dx35x-wV.mjs");
var Route$76 = createFileRoute("/quality/settings")({
	head: () => ({ meta: [{ title: "Rule settings | Beldium Quality & Control" }] }),
	component: lazyRouteComponent($$splitComponentImporter$75, "component")
});
/** Turn the typed text into the value the API expects for this setting, or undefined. */
var $$splitComponentImporter$74 = () => import("./quality.team-BhJ4dC_M.mjs");
var Route$75 = createFileRoute("/quality/team")({ component: lazyRouteComponent($$splitComponentImporter$74, "component") });
var $$splitComponentImporter$73 = () => import("./quality.users-Cm4GDeQ1.mjs");
var Route$74 = createFileRoute("/quality/users")({
	head: () => ({ meta: [{ title: "Users and roles | Beldium Quality & Control" }] }),
	component: lazyRouteComponent($$splitComponentImporter$73, "component")
});
var $$splitComponentImporter$72 = () => import("./quality.vault-3AP9GJU-.mjs");
var Route$73 = createFileRoute("/quality/vault")({
	head: () => ({ meta: [{ title: "Document vault | Beldium Quality & Control" }, {
		name: "description",
		content: "Back up quality records with version history, integrity checks and second approval."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$72, "component")
});
var $$splitComponentImporter$71 = () => import("./staff.compliance-vetting-BnDRrVcm.mjs");
var Route$72 = createFileRoute("/staff/compliance-vetting")({
	ssr: false,
	component: lazyRouteComponent($$splitComponentImporter$71, "component")
});
/**
* Haulage companies applying for logistics compliance. These are not partner
* applications: they live in the logistics API and are reviewed on the logistics
* desk, so each row hands over to that desk rather than deciding here.
*/
var $$splitComponentImporter$70 = () => import("./transactions.index-6PHfYBcs.mjs");
var Route$71 = createFileRoute("/transactions/")({
	ssr: false,
	component: lazyRouteComponent($$splitComponentImporter$70, "component")
});
var $$splitComponentImporter$69 = () => import("./verify._hash-CHCBm00E.mjs");
var Route$70 = createFileRoute("/verify/$hash")({
	ssr: false,
	head: () => ({ meta: [{ title: "Verify a certificate | Beldium Quality & Control" }, {
		name: "description",
		content: "Check that a Beldium material certificate is genuine and still valid."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$69, "component")
});
var $$splitComponentImporter$68 = () => import("./warehousing.index-DR1UL4Yw.mjs");
var Route$69 = createFileRoute("/warehousing/")({ component: lazyRouteComponent($$splitComponentImporter$68, "component") });
var $$splitComponentImporter$67 = () => import("./warehousing.security-CzsFc6Z_.mjs");
var Route$68 = createFileRoute("/warehousing/security")({ component: lazyRouteComponent($$splitComponentImporter$67, "component") });
var $$splitComponentImporter$66 = () => import("./warehousing.team-C4dWSF8g.mjs");
var Route$67 = createFileRoute("/warehousing/team")({ component: lazyRouteComponent($$splitComponentImporter$66, "component") });
var $$splitComponentImporter$65 = () => import("./export.exporters.index-D6uIAu3F.mjs");
var Route$66 = createFileRoute("/export/exporters/")({
	head: () => ({ meta: [{ title: "Exporters | Beldium Export Compliance" }, {
		name: "description",
		content: "Exporter register with application state and compliance scoring."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$65, "component")
});
var $$splitComponentImporter$64 = () => import("./export.shipments.index-pkI7v3Z7.mjs");
var Route$65 = createFileRoute("/export/shipments/")({
	head: () => ({ meta: [{ title: "Shipments | Beldium Export Compliance" }, {
		name: "description",
		content: "Browse export shipments across the register."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$64, "component")
});
var $$splitComponentImporter$63 = () => import("./export.shipments.new-D5KpZRq8.mjs");
var Route$64 = createFileRoute("/export/shipments/new")({
	head: () => ({ meta: [{ title: "New Shipment | Beldium Export Compliance" }, {
		name: "description",
		content: "Submit a new export shipment for compliance verification."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$63, "component")
});
var $$splitComponentImporter$62 = () => import("./logistics.admin.index-uFZEjZFH.mjs");
var Route$63 = createFileRoute("/logistics/admin/")({
	head: () => ({ meta: [
		{ title: "Admin overview | Beldium Platform Administration" },
		{
			name: "description",
			content: "Platform-level view of Beldium roles, tenants and compliance configuration."
		},
		{
			property: "og:title",
			content: "Admin overview | Beldium Platform Administration"
		},
		{
			property: "og:description",
			content: "Role separation and platform configuration for Beldium."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$62, "component")
});
var $$splitComponentImporter$61 = () => import("./logistics.operator.index-DXGYcCay.mjs");
var Route$62 = createFileRoute("/logistics/operator/")({
	head: () => ({ meta: [
		{ title: "Compliance dashboard | Beldium Operations" },
		{
			name: "description",
			content: "Attention queue, compliance trend and risk distribution for Beldium compliance operators."
		},
		{
			property: "og:title",
			content: "Compliance dashboard | Beldium Operations"
		},
		{
			property: "og:description",
			content: "Live attention cards, review queue and risk visualisation."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$61, "component")
});
var $$splitComponentImporter$60 = () => import("./logistics.operator.applications-Ba8MXP1B.mjs");
var Route$61 = createFileRoute("/logistics/operator/applications")({
	head: () => ({ meta: [
		{ title: "Applications | Beldium Compliance Operations" },
		{
			name: "description",
			content: "Review, assign and action logistics operator compliance applications."
		},
		{
			property: "og:title",
			content: "Applications | Beldium Compliance Operations"
		},
		{
			property: "og:description",
			content: "Filterable register of operator applications with risk and reviewer state."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$60, "component")
});
var $$splitComponentImporter$59 = () => import("./logistics.operator.audit-BJM-Tzux.mjs");
var Route$60 = createFileRoute("/logistics/operator/audit")({
	head: () => ({ meta: [
		{ title: "Audit history | Beldium Compliance Operations" },
		{
			name: "description",
			content: "Immutable audit trail of every compliance action across the Beldium platform."
		},
		{
			property: "og:title",
			content: "Audit history | Beldium Compliance Operations"
		},
		{
			property: "og:description",
			content: "Who did what, when, and with what outcome."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$59, "component")
});
var $$splitComponentImporter$58 = () => import("./logistics.operator.documents-RB4olcwk.mjs");
var Route$59 = createFileRoute("/logistics/operator/documents")({
	head: () => ({ meta: [
		{ title: "Expiring documents | Beldium Compliance Operations" },
		{
			name: "description",
			content: "Continuous monitoring of expiring licences, insurance and roadworthiness certificates."
		},
		{
			property: "og:title",
			content: "Expiring documents | Beldium Compliance Operations"
		},
		{
			property: "og:description",
			content: "Track credentials approaching expiry across the operator register."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$58, "component")
});
var $$splitComponentImporter$57 = () => import("./logistics.operator.notifications-xUdgw9lo.mjs");
var Route$58 = createFileRoute("/logistics/operator/notifications")({
	head: () => ({ meta: [
		{ title: "Notifications | Beldium Compliance Operations" },
		{
			name: "description",
			content: "Platform alerts for compliance operators: new applications, expiries and SLA risks."
		},
		{
			property: "og:title",
			content: "Notifications | Beldium Compliance Operations"
		},
		{
			property: "og:description",
			content: "Compliance alerts and monitoring notices."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$57, "component")
});
var $$splitComponentImporter$56 = () => import("./logistics.operator.profile-BkNGYTIu.mjs");
var Route$57 = createFileRoute("/logistics/operator/profile")({
	head: () => ({ meta: [
		{ title: "My profile | Beldium Compliance Operations" },
		{
			name: "description",
			content: "Reviewer profile, permissions and personal compliance workload."
		},
		{
			property: "og:title",
			content: "My profile | Beldium Compliance Operations"
		},
		{
			property: "og:description",
			content: "Reviewer permissions and workload for Beldium compliance operators."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$56, "component")
});
var $$splitComponentImporter$55 = () => import("./logistics.operator.readiness-DdR3zZAe.mjs");
var Route$56 = createFileRoute("/logistics/operator/readiness")({
	head: () => ({ meta: [{ title: "Fleet & driver readiness | Beldium Compliance Operations" }, {
		name: "description",
		content: "Review each vehicle and driver on its own before it can be assigned to a trip."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$55, "component")
});
var $$splitComponentImporter$54 = () => import("./logistics.operator.reports-C9AU4pM_.mjs");
var Route$55 = createFileRoute("/logistics/operator/reports")({
	head: () => ({ meta: [{ title: "Reports | Beldium Compliance Operations" }, {
		name: "description",
		content: "Compliance throughput, decision mix and risk reporting for logistics operators."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$54, "component")
});
var $$splitComponentImporter$53 = () => import("./logistics.operator.requests-DKtP__bx.mjs");
var Route$54 = createFileRoute("/logistics/operator/requests")({
	head: () => ({ meta: [
		{ title: "Information requests | Beldium Compliance Operations" },
		{
			name: "description",
			content: "Track outstanding information requests raised against logistics partners."
		},
		{
			property: "og:title",
			content: "Information requests | Beldium Compliance Operations"
		},
		{
			property: "og:description",
			content: "Open, responded and closed compliance information requests."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$53, "component")
});
var $$splitComponentImporter$52 = () => import("./logistics.operator.risk-Cbe_Vg51.mjs");
var Route$53 = createFileRoute("/logistics/operator/risk")({
	head: () => ({ meta: [
		{ title: "Risk assessment | Beldium Compliance Operations" },
		{
			name: "description",
			content: "Portfolio risk scoring across registered logistics operators."
		},
		{
			property: "og:title",
			content: "Risk assessment | Beldium Compliance Operations"
		},
		{
			property: "og:description",
			content: "Compare operator risk bands, domain scores and mitigations."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$52, "component")
});
var $$splitComponentImporter$51 = () => import("./logistics.partner.index-CiGDbbwz.mjs");
var Route$52 = createFileRoute("/logistics/partner/")({
	head: () => ({ meta: [
		{ title: "Partner dashboard | Beldium Logistics Partner Portal" },
		{
			name: "description",
			content: "Verification status, outstanding information requests and compliance health for your logistics company."
		},
		{
			property: "og:title",
			content: "Partner dashboard | Beldium Logistics Partner Portal"
		},
		{
			property: "og:description",
			content: "Track your Beldium verification and respond to compliance requests."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$51, "component")
});
var $$splitComponentImporter$50 = () => import("./logistics.partner.activity-wo32JaMo.mjs");
var Route$51 = createFileRoute("/logistics/partner/activity")({
	head: () => ({ meta: [
		{ title: "Notifications | Beldium Logistics Partner Portal" },
		{
			name: "description",
			content: "Messages from Beldium compliance about your company's application."
		},
		{
			property: "og:title",
			content: "Notifications | Beldium Logistics Partner Portal"
		},
		{
			property: "og:description",
			content: "Information requests, document reviews and decisions."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$50, "component")
});
var $$splitComponentImporter$49 = () => import("./logistics.partner.application-CzzTio6A.mjs");
var Route$50 = createFileRoute("/logistics/partner/application")({
	head: () => ({ meta: [
		{ title: "Application progress | Beldium Logistics Partner Portal" },
		{
			name: "description",
			content: "Track each stage of your Beldium onboarding and verification application."
		},
		{
			property: "og:title",
			content: "Application progress | Beldium Logistics Partner Portal"
		},
		{
			property: "og:description",
			content: "Onboarding stages, current step and what happens next."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$49, "component")
});
var $$splitComponentImporter$48 = () => import("./logistics.partner.company-C8mNFL3-.mjs");
var Route$49 = createFileRoute("/logistics/partner/company")({
	head: () => ({ meta: [
		{ title: "Company information | Beldium Logistics Partner Portal" },
		{
			name: "description",
			content: "Registered company details, operating locations and service scope held by Beldium."
		},
		{
			property: "og:title",
			content: "Company information | Beldium Logistics Partner Portal"
		},
		{
			property: "og:description",
			content: "Your registered corporate profile on Beldium."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$48, "component")
});
var $$splitComponentImporter$47 = () => import("./logistics.partner.documents-BNvQJABw.mjs");
var Route$48 = createFileRoute("/logistics/partner/documents")({
	head: () => ({ meta: [
		{ title: "Documents | Beldium Logistics Partner Portal" },
		{
			name: "description",
			content: "All compliance documents submitted to Beldium, with verification status and expiry dates."
		},
		{
			property: "og:title",
			content: "Documents | Beldium Logistics Partner Portal"
		},
		{
			property: "og:description",
			content: "Submitted compliance documents and their review status."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$47, "component")
});
var $$splitComponentImporter$46 = () => import("./logistics.partner.drivers-n_i1YXC-.mjs");
var Route$47 = createFileRoute("/logistics/partner/drivers")({
	head: () => ({ meta: [
		{ title: "Drivers | Beldium Logistics Partner Portal" },
		{
			name: "description",
			content: "Driver licences, medicals, training records and vehicle assignments for your haulage operation."
		},
		{
			property: "og:title",
			content: "Drivers | Beldium Logistics Partner Portal"
		},
		{
			property: "og:description",
			content: "Track driver credentials and training compliance."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$46, "component")
});
var $$splitComponentImporter$45 = () => import("./logistics.partner.fleet-B-RRmewC.mjs");
var Route$46 = createFileRoute("/logistics/partner/fleet")({
	head: () => ({ meta: [
		{ title: "Fleet compliance | Beldium Logistics Partner Portal" },
		{
			name: "description",
			content: "Per-vehicle compliance records: registration, VIN, insurance, roadworthiness and GPS status."
		},
		{
			property: "og:title",
			content: "Fleet compliance | Beldium Logistics Partner Portal"
		},
		{
			property: "og:description",
			content: "Manage vehicle-level compliance across your haulage fleet."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$45, "component")
});
var $$splitComponentImporter$44 = () => import("./logistics.partner.requests-BqEOy4dZ.mjs");
var Route$45 = createFileRoute("/logistics/partner/requests")({
	head: () => ({ meta: [
		{ title: "Information requests | Beldium Logistics Partner Portal" },
		{
			name: "description",
			content: "Respond to Beldium compliance information requests and upload the exact missing documents."
		},
		{
			property: "og:title",
			content: "Information requests | Beldium Logistics Partner Portal"
		},
		{
			property: "og:description",
			content: "Upload missing compliance documents and reply to reviewers."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$44, "component")
});
var $$splitComponentImporter$43 = () => import("./logistics.regulator.index-DE2HZhty.mjs");
var Route$44 = createFileRoute("/logistics/regulator/")({
	head: () => ({ meta: [
		{ title: "Oversight overview | Beldium Regulatory Portal" },
		{
			name: "description",
			content: "Read-only regulatory view of registered logistics operators and their compliance standing."
		},
		{
			property: "og:title",
			content: "Oversight overview | Beldium Regulatory Portal"
		},
		{
			property: "og:description",
			content: "Regulatory oversight of Nigerian logistics operators on Beldium."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$43, "component")
});
var $$splitComponentImporter$42 = () => import("./logistics.regulator.alerts-Bti8c00I.mjs");
var Route$43 = createFileRoute("/logistics/regulator/alerts")({
	head: () => ({ meta: [
		{ title: "Regulatory alerts | Beldium Regulatory Portal" },
		{
			name: "description",
			content: "Restrictions, high-risk findings and enforcement-relevant alerts across registered operators."
		},
		{
			property: "og:title",
			content: "Regulatory alerts | Beldium Regulatory Portal"
		},
		{
			property: "og:description",
			content: "Enforcement-relevant compliance alerts."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$42, "component")
});
var $$splitComponentImporter$41 = () => import("./logistics.regulator.compliance-DGuXBmnM.mjs");
var Route$42 = createFileRoute("/logistics/regulator/compliance")({
	head: () => ({ meta: [
		{ title: "Compliance status | Beldium Regulatory Portal" },
		{
			name: "description",
			content: "Sector-wide compliance scores across fleet, drivers, insurance and safety domains."
		},
		{
			property: "og:title",
			content: "Compliance status | Beldium Regulatory Portal"
		},
		{
			property: "og:description",
			content: "Aggregate compliance performance of registered operators."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$41, "component")
});
var $$splitComponentImporter$40 = () => import("./logistics.regulator.expiring-DXFkl5Lr.mjs");
var Route$41 = createFileRoute("/logistics/regulator/expiring")({
	head: () => ({ meta: [
		{ title: "Expiring credentials | Beldium Regulatory Portal" },
		{
			name: "description",
			content: "Licences, permits and insurance approaching expiry across registered logistics operators."
		},
		{
			property: "og:title",
			content: "Expiring credentials | Beldium Regulatory Portal"
		},
		{
			property: "og:description",
			content: "Monitor credentials nearing expiry across the sector."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$40, "component")
});
var $$splitComponentImporter$39 = () => import("./logistics.regulator.notifications-CkeGi8PR.mjs");
var Route$40 = createFileRoute("/logistics/regulator/notifications")({
	head: () => ({ meta: [
		{ title: "Notifications | Beldium Regulatory Portal" },
		{
			name: "description",
			content: "Regulatory notices published by Beldium continuous compliance monitoring."
		},
		{
			property: "og:title",
			content: "Notifications | Beldium Regulatory Portal"
		},
		{
			property: "og:description",
			content: "Compliance notices for regulatory oversight."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$39, "component")
});
var $$splitComponentImporter$38 = () => import("./logistics.regulator.operators-DJ1anOdC.mjs");
var Route$39 = createFileRoute("/logistics/regulator/operators")({
	head: () => ({ meta: [
		{ title: "Registered operators | Beldium Regulatory Portal" },
		{
			name: "description",
			content: "Register of logistics operators verified through Beldium, with fleet size and risk band."
		},
		{
			property: "og:title",
			content: "Registered operators | Beldium Regulatory Portal"
		},
		{
			property: "og:description",
			content: "Read-only register of Nigerian logistics operators."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$38, "component")
});
var $$splitComponentImporter$37 = () => import("./logistics.regulator.reports-3BeWetOi.mjs");
var Route$38 = createFileRoute("/logistics/regulator/reports")({
	head: () => ({ meta: [
		{ title: "Reports | Beldium Regulatory Portal" },
		{
			name: "description",
			content: "Downloadable oversight reports on operator compliance, restrictions and expiries."
		},
		{
			property: "og:title",
			content: "Reports | Beldium Regulatory Portal"
		},
		{
			property: "og:description",
			content: "Oversight reports for regulatory review."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$37, "component")
});
var $$splitComponentImporter$36 = () => import("./logistics.regulator.verifications-p40XG3o9.mjs");
var Route$37 = createFileRoute("/logistics/regulator/verifications")({
	head: () => ({ meta: [
		{ title: "Verification records | Beldium Regulatory Portal" },
		{
			name: "description",
			content: "How Beldium compliance officers verified logistics operators' evidence: source, method, findings, decision and next review."
		},
		{
			property: "og:title",
			content: "Verification records | Beldium Regulatory Portal"
		},
		{
			property: "og:description",
			content: "Officer verification records for logistics operator evidence."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$36, "component")
});
var $$splitComponentImporter$35 = () => import("./marketplace.compliance.index-crf8rZaD.mjs");
var Route$36 = createFileRoute("/marketplace/compliance/")({
	head: () => ({ meta: [
		{ title: "Compliance queue | Beldium" },
		{
			name: "description",
			content: "Searchable partner application queue with pending, under review, verified and restricted states."
		},
		{
			property: "og:title",
			content: "Compliance queue | Beldium"
		},
		{
			property: "og:description",
			content: "Triage Buyer, Offtaker and OEM onboarding applications with risk and document status."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$35, "component")
});
var $$splitComponentImporter$34 = () => import("./marketplace.rfqs.index-fUzvVC5o.mjs");
var Route$35 = createFileRoute("/marketplace/rfqs/")({
	head: () => ({ meta: [
		{ title: "RFQs | Beldium Marketplace" },
		{
			name: "description",
			content: "Create offtake RFQs and track aggregation of verified mine capacity against target volume."
		},
		{
			property: "og:title",
			content: "RFQs | Beldium Marketplace"
		},
		{
			property: "og:description",
			content: "Publish a million-tonne offtake request and aggregate verified supply to fill it."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$34, "component")
});
var $$splitComponentImporter$33 = () => import("./mining.applications.index-COCGpJaH.mjs");
var Route$34 = createFileRoute("/mining/applications/")({ component: lazyRouteComponent($$splitComponentImporter$33, "component") });
var $$splitComponentImporter$32 = () => import("./mining.sites.index-3sc2lqb8.mjs");
var Route$33 = createFileRoute("/mining/sites/")({ component: lazyRouteComponent($$splitComponentImporter$32, "component") });
/**
* Sites of verified organisations only. In progress: sites still awaiting their own verification. History:
* sites whose review is finished, either verified (operational) or whose
* admission application was decided.
*/
var $$splitComponentImporter$31 = () => import("./processing.applications._id-CYKEtUkD.mjs");
var Route$32 = createFileRoute("/processing/applications/$id")({
	head: () => ({ meta: [
		{ title: "Application review · Beldium Processing Compliance" },
		{
			name: "description",
			content: "Section-by-section applicant review: verify evidence, request information, raise non-conformities, flag inspection and issue a decision."
		},
		{
			property: "og:title",
			content: "Application review · Beldium Processing Compliance"
		},
		{
			property: "og:description",
			content: "Section-by-section processor application review workflow."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$31, "component")
});
/**
* Adding a weighted cause to an application's risk score. The score is the sum
* of its causes, so the desk can always see what a number is made of rather
* than being handed an opaque total.
*/
var $$splitComponentImporter$30 = () => import("./processing.processors._id-BWM5-N0j.mjs");
var Route$31 = createFileRoute("/processing/processors/$id")({
	head: () => ({ meta: [
		{ title: "Processor detail · Beldium Processing Compliance" },
		{
			name: "description",
			content: "Processor and facility detail: compliance score, licences, inspection history, alerts and incidents."
		},
		{
			property: "og:title",
			content: "Processor detail · Beldium Processing Compliance"
		},
		{
			property: "og:description",
			content: "Processor and facility oversight detail view."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$30, "component")
});
var $$splitComponentImporter$29 = () => import("./quality.applications.index-Qn0zriqQ.mjs");
var Route$30 = createFileRoute("/quality/applications/")({
	head: () => ({ meta: [
		{ title: "Partner application queue | Beldium" },
		{
			name: "description",
			content: "Queue of Quality & Control Partner applications with risk scoring, document completeness and decision status."
		},
		{
			property: "og:title",
			content: "Partner application queue | Beldium"
		},
		{
			property: "og:description",
			content: "Risk-scored verification queue for Quality & Control Partner applications."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$29, "component")
});
var $$splitComponentImporter$28 = () => import("./quality.applications._id-DiljZ131.mjs");
var Route$29 = createFileRoute("/quality/applications/$id")({
	head: () => ({ meta: [
		{ title: "Application verification | Beldium" },
		{
			name: "description",
			content: "Verify organisation profile, professional capability, laboratory accreditation and scope, conditional documents and risk flags before deciding on a partner application."
		},
		{
			property: "og:title",
			content: "Application verification | Beldium"
		},
		{
			property: "og:description",
			content: "Document-by-document verification with a complete decision audit trail."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$28, "component")
});
var $$splitComponentImporter$27 = () => import("./quality.certificates.index-CqjMNdl_.mjs");
var Route$28 = createFileRoute("/quality/certificates/")({
	head: () => ({ meta: [
		{ title: "Material certificates | Beldium" },
		{
			name: "description",
			content: "Issued material certificates with verification hashes, scan counts and revocation status for buyers and regulators."
		},
		{
			property: "og:title",
			content: "Material certificates | Beldium"
		},
		{
			property: "og:description",
			content: "Verifiable, revocable certificates bound to sealed samples and accredited results."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$27, "component")
});
var $$splitComponentImporter$26 = () => import("./quality.certificates._id-DO2_kSIY.mjs");
var Route$27 = createFileRoute("/quality/certificates/$id")({
	head: () => ({ meta: [
		{ title: "Certificate verification | Beldium" },
		{
			name: "description",
			content: "Full verification detail for a material certificate: issuing partner, sealed sample, analytical basis and revocation status."
		},
		{
			property: "og:title",
			content: "Certificate verification | Beldium"
		},
		{
			property: "og:description",
			content: "Trace a certificate back to its sealed sample and accredited analytical basis."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$26, "component")
});
var $$splitComponentImporter$25 = () => import("./quality.samples.index-CTisbLb8.mjs");
var Route$26 = createFileRoute("/quality/samples/")({
	head: () => ({ meta: [
		{ title: "Samples & chain of custody | Beldium" },
		{
			name: "description",
			content: "Register lot samples, follow sealed custody events from pit to accredited bench, and track testing status through certification."
		},
		{
			property: "og:title",
			content: "Samples & chain of custody | Beldium"
		},
		{
			property: "og:description",
			content: "Sealed custody events from pit face to accredited laboratory bench."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$25, "component")
});
var $$splitComponentImporter$24 = () => import("./quality.samples._id-BzfLvtNG.mjs");
var Route$25 = createFileRoute("/quality/samples/$id")({
	head: () => ({ meta: [
		{ title: "Sample dossier | Beldium" },
		{
			name: "description",
			content: "Custody timeline, test request, analytical results, buyer specification matching and quality review for a single sealed sample."
		},
		{
			property: "og:title",
			content: "Sample dossier | Beldium"
		},
		{
			property: "og:description",
			content: "Custody timeline, results, buyer-spec matching and quality review in one dossier."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$24, "component")
});
var $$splitComponentImporter$23 = () => import("./warehousing.operator.index-BnDtmYb9.mjs");
var Route$24 = createFileRoute("/warehousing/operator/")({
	head: () => ({ meta: [{ title: "Operations dashboard | Beldium Warehouse Operator" }, {
		name: "description",
		content: "Warehouse operator dashboard: capacity, inventory, admission status and expiring documents."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$23, "component")
});
var $$splitComponentImporter$22 = () => import("./warehousing.operator.documents-DhtP08Ka.mjs");
var Route$23 = createFileRoute("/warehousing/operator/documents")({
	head: () => ({ meta: [{ title: "Document library | Beldium Warehouse Operator" }, {
		name: "description",
		content: "Compliance documents submitted against your admission application."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$22, "component")
});
var $$splitComponentImporter$21 = () => import("./warehousing.operator.facility-B3tjzYoA.mjs");
var Route$22 = createFileRoute("/warehousing/operator/facility")({
	head: () => ({ meta: [{ title: "Facility profile | Beldium Warehouse Operator" }, {
		name: "description",
		content: "Facility and operating company profile submitted for warehouse compliance registration."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$21, "component")
});
var $$splitComponentImporter$20 = () => import("./warehousing.operator.incidents-CNV6jtQV.mjs");
var Route$21 = createFileRoute("/warehousing/operator/incidents")({
	head: () => ({ meta: [{ title: "Incidents | Beldium Warehouse Operator" }, {
		name: "description",
		content: "Report and track safety, environmental, security and stock-integrity incidents; respond to reviewer information requests."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$20, "component")
});
var $$splitComponentImporter$19 = () => import("./warehousing.operator.inventory-n2jjZbcl.mjs");
var Route$20 = createFileRoute("/warehousing/operator/inventory")({
	head: () => ({ meta: [{ title: "Inventory & lots | Beldium Warehouse Operator" }, {
		name: "description",
		content: "Lot-level mineral inventory with origin, storage location, ownership and status."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$19, "component")
});
var $$splitComponentImporter$18 = () => import("./warehousing.operator.locations-B9lZ-xF8.mjs");
var Route$19 = createFileRoute("/warehousing/operator/locations")({
	head: () => ({ meta: [{ title: "Storage locations | Beldium Warehouse Operator" }, {
		name: "description",
		content: "Storage zones by facility with capacity and restrictions."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$18, "component")
});
var $$splitComponentImporter$17 = () => import("./warehousing.operator.receive-BM_D3l8E.mjs");
var Route$18 = createFileRoute("/warehousing/operator/receive")({
	head: () => ({ meta: [{ title: "Receive shipment | Beldium Warehouse Operator" }, {
		name: "description",
		content: "Book an inbound mineral shipment into a storage zone as a new lot."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$17, "component")
});
var $$splitComponentImporter$16 = () => import("./warehousing.operator.releases-DIwIl5mZ.mjs");
var Route$17 = createFileRoute("/warehousing/operator/releases")({
	head: () => ({ meta: [{ title: "Release authorisation | Beldium Warehouse Operator" }, {
		name: "description",
		content: "Authorise stored lots for release and dispatch, reconciling declared and weighbridge-actual quantity."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$16, "component")
});
var $$splitComponentImporter$15 = () => import("./warehousing.partner.index-C14c4sar.mjs");
var Route$16 = createFileRoute("/warehousing/partner/")({
	head: () => ({ meta: [{ title: "Reviewer dashboard | Beldium Compliance Partner" }, {
		name: "description",
		content: "Compliance partner dashboard: applications, pending reviews, facilities, expiring documents and risk."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$15, "component")
});
var $$splitComponentImporter$14 = () => import("./warehousing.partner.alerts-CFXuiLPt.mjs");
var Route$15 = createFileRoute("/warehousing/partner/alerts")({
	head: () => ({ meta: [{ title: "Monitoring alerts | Beldium Compliance Partner" }, {
		name: "description",
		content: "Live monitoring alerts raised against supervised warehouses, plus notification acknowledgements."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$14, "component")
});
var $$splitComponentImporter$13 = () => import("./warehousing.partner.audit-Do37Q83Q.mjs");
var Route$14 = createFileRoute("/warehousing/partner/audit")({
	head: () => ({ meta: [{ title: "Audit history | Beldium Compliance Partner" }, {
		name: "description",
		content: "Audit trail of reviewer decisions across the warehousing register."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$13, "component")
});
var $$splitComponentImporter$12 = () => import("./warehousing.partner.facilities-Cn1fXEnR.mjs");
var Route$13 = createFileRoute("/warehousing/partner/facilities")({
	head: () => ({ meta: [{ title: "Warehouse register | Beldium Compliance Partner" }, {
		name: "description",
		content: "Register of supervised warehouses and their facilities."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$12, "component")
});
var $$splitComponentImporter$11 = () => import("./warehousing.partner.inspections-DQ-rDEG5.mjs");
var Route$12 = createFileRoute("/warehousing/partner/inspections")({
	head: () => ({ meta: [{ title: "Inspections | Beldium Compliance Partner" }, {
		name: "description",
		content: "Scheduled and completed warehouse inspections, and the inspector roster available to order them."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$11, "component")
});
var $$splitComponentImporter$10 = () => import("./warehousing.partner.non-conformities-9r1WmFAr.mjs");
var Route$11 = createFileRoute("/warehousing/partner/non-conformities")({
	head: () => ({ meta: [{ title: "Conditions | Beldium Compliance Partner" }, {
		name: "description",
		content: "Outstanding admission conditions raised against warehouse applications."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$10, "component")
});
var $$splitComponentImporter$9 = () => import("./warehousing.regulator.index-DghPot_j.mjs");
var Route$10 = createFileRoute("/warehousing/regulator/")({
	head: () => ({ meta: [{ title: "Oversight dashboard | Beldium Regulatory Portal" }, {
		name: "description",
		content: "Read-only regulatory oversight of registered mineral warehouses."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$9, "component")
});
var $$splitComponentImporter$8 = () => import("./warehousing.regulator.certificates-CSDs7jac.mjs");
var Route$9 = createFileRoute("/warehousing/regulator/certificates")({
	head: () => ({ meta: [{ title: "Certificates | Beldium Regulatory Portal" }, {
		name: "description",
		content: "Warehousing certificates issued to registered facilities and their current standing."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
var $$splitComponentImporter$7 = () => import("./warehousing.regulator.conditions-Cq2xr2_c.mjs");
var Route$8 = createFileRoute("/warehousing/regulator/conditions")({
	head: () => ({ meta: [{ title: "Conditions | Beldium Regulatory Portal" }, {
		name: "description",
		content: "Read-only oversight of admission conditions attached to warehouse compliance decisions."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
var $$splitComponentImporter$6 = () => import("./warehousing.regulator.facilities-14adaV_V.mjs");
var Route$7 = createFileRoute("/warehousing/regulator/facilities")({
	head: () => ({ meta: [{ title: "Facility register | Beldium Regulatory Portal" }, {
		name: "description",
		content: "Read-only register of licensed mineral warehouses."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
var $$splitComponentImporter$5 = () => import("./warehousing.regulator.incidents-GFf37vh8.mjs");
var Route$6 = createFileRoute("/warehousing/regulator/incidents")({
	head: () => ({ meta: [{ title: "Incidents | Beldium Regulatory Portal" }, {
		name: "description",
		content: "Safety, environmental, security and stock-integrity incidents across registered warehouses."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
var $$splitComponentImporter$4 = () => import("./warehousing.regulator.inspections-BTzyomke.mjs");
var Route$5 = createFileRoute("/warehousing/regulator/inspections")({
	head: () => ({ meta: [{ title: "Inspections | Beldium Regulatory Portal" }, {
		name: "description",
		content: "Inspection programme across registered mineral warehouses."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
var $$splitComponentImporter$3 = () => import("./warehousing.regulator.reports-BcdX-ox4.mjs");
var Route$4 = createFileRoute("/warehousing/regulator/reports")({
	head: () => ({ meta: [{ title: "Reports | Beldium Regulatory Portal" }, {
		name: "description",
		content: "Compiled compliance reports for the warehousing register."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("./logistics.operator.transport.index-Ch6FOwbT.mjs");
var Route$3 = createFileRoute("/logistics/operator/transport/")({
	head: () => ({ meta: [{ title: "Transport oversight | Beldium Logistics Compliance" }, {
		name: "description",
		content: "Mineral movements across logistics companies."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./logistics.regulator.transport.index-BL4mkzzx.mjs");
var Route$2 = createFileRoute("/logistics/regulator/transport/")({
	head: () => ({ meta: [{ title: "Transport oversight | Beldium Logistics Compliance" }, {
		name: "description",
		content: "Mineral movements across logistics companies."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("./warehousing.partner.applications.index-BK-gD3Yf.mjs");
var Route$1 = createFileRoute("/warehousing/partner/applications/")({
	head: () => ({ meta: [{ title: "Applications | Beldium Compliance Partner" }, {
		name: "description",
		content: "Warehouse registration applications queued for compliance partner review."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var IndexRoute = Route$166.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$167
});
var ExportRoute = Route$165.update({
	id: "/export",
	path: "/export",
	getParentRoute: () => Route$167
});
var ForgotPasswordRoute = Route$169.update({
	id: "/forgot-password",
	path: "/forgot-password",
	getParentRoute: () => Route$167
});
var GovernanceRoute = Route$164.update({
	id: "/governance",
	path: "/governance",
	getParentRoute: () => Route$167
});
var LogisticsRoute = Route$163.update({
	id: "/logistics",
	path: "/logistics",
	getParentRoute: () => Route$167
});
var MarketplaceRoute = Route$162.update({
	id: "/marketplace",
	path: "/marketplace",
	getParentRoute: () => Route$167
});
var MiningRoute = Route$161.update({
	id: "/mining",
	path: "/mining",
	getParentRoute: () => Route$167
});
var OnboardingRoute = Route$160.update({
	id: "/onboarding",
	path: "/onboarding",
	getParentRoute: () => Route$167
});
var ProcessingRoute = Route$159.update({
	id: "/processing",
	path: "/processing",
	getParentRoute: () => Route$167
});
var QualityRoute = Route$158.update({
	id: "/quality",
	path: "/quality",
	getParentRoute: () => Route$167
});
var SigninRoute = Route$157.update({
	id: "/signin",
	path: "/signin",
	getParentRoute: () => Route$167
});
var WarehousingRoute = Route$156.update({
	id: "/warehousing",
	path: "/warehousing",
	getParentRoute: () => Route$167
});
var ExportIndexRoute = Route$155.update({
	id: "/",
	path: "/",
	getParentRoute: () => ExportRoute
});
var ExportDashboardRoute = Route$154.update({
	id: "/dashboard",
	path: "/dashboard",
	getParentRoute: () => ExportRoute
});
var ExportDocumentsRoute = Route$153.update({
	id: "/documents",
	path: "/documents",
	getParentRoute: () => ExportRoute
});
var ExportMonitoringRoute = Route$152.update({
	id: "/monitoring",
	path: "/monitoring",
	getParentRoute: () => ExportRoute
});
var ExportOversightRoute = Route$151.update({
	id: "/oversight",
	path: "/oversight",
	getParentRoute: () => ExportRoute
});
var ExportQueueRoute = Route$150.update({
	id: "/queue",
	path: "/queue",
	getParentRoute: () => ExportRoute
});
var ExportSecurityRoute = Route$149.update({
	id: "/security",
	path: "/security",
	getParentRoute: () => ExportRoute
});
var ExportTeamRoute = Route$148.update({
	id: "/team",
	path: "/team",
	getParentRoute: () => ExportRoute
});
var GovernanceIndexRoute = Route$147.update({
	id: "/",
	path: "/",
	getParentRoute: () => GovernanceRoute
});
var GovernanceAdminRoute = Route$146.update({
	id: "/admin",
	path: "/admin",
	getParentRoute: () => GovernanceRoute
});
var GovernanceComplianceRoute = Route$145.update({
	id: "/compliance",
	path: "/compliance",
	getParentRoute: () => GovernanceRoute
});
var GovernanceCopilotRoute = Route$144.update({
	id: "/copilot",
	path: "/copilot",
	getParentRoute: () => GovernanceRoute
});
var GovernanceDashboardRoute = Route$143.update({
	id: "/dashboard",
	path: "/dashboard",
	getParentRoute: () => GovernanceRoute
});
var GovernanceDocumentsRoute = Route$142.update({
	id: "/documents",
	path: "/documents",
	getParentRoute: () => GovernanceRoute
});
var GovernanceImpactRoute = Route$141.update({
	id: "/impact",
	path: "/impact",
	getParentRoute: () => GovernanceRoute
});
var GovernanceInvitationRoute = Route$170.update({
	id: "/invitation",
	path: "/invitation",
	getParentRoute: () => GovernanceRoute
});
var GovernancePoliciesRoute = Route$171.update({
	id: "/policies",
	path: "/policies",
	getParentRoute: () => GovernanceRoute
});
var GovernanceRegulatoryRoute = Route$140.update({
	id: "/regulatory",
	path: "/regulatory",
	getParentRoute: () => GovernanceRoute
});
var GovernanceRequestAccessRoute = Route$139.update({
	id: "/request-access",
	path: "/request-access",
	getParentRoute: () => GovernanceRoute
});
var GovernanceRisksRoute = Route$138.update({
	id: "/risks",
	path: "/risks",
	getParentRoute: () => GovernanceRoute
});
var GovernanceRoadmapRoute = Route$137.update({
	id: "/roadmap",
	path: "/roadmap",
	getParentRoute: () => GovernanceRoute
});
var GovernanceSecurityRoute = Route$136.update({
	id: "/security",
	path: "/security",
	getParentRoute: () => GovernanceRoute
});
var GovernanceStakeholdersRoute = Route$135.update({
	id: "/stakeholders",
	path: "/stakeholders",
	getParentRoute: () => GovernanceRoute
});
var LogisticsIndexRoute = Route$134.update({
	id: "/",
	path: "/",
	getParentRoute: () => LogisticsRoute
});
var LogisticsSecurityRoute = Route$133.update({
	id: "/security",
	path: "/security",
	getParentRoute: () => LogisticsRoute
});
var LogisticsTeamRoute = Route$132.update({
	id: "/team",
	path: "/team",
	getParentRoute: () => LogisticsRoute
});
var MarketplaceIndexRoute = Route$131.update({
	id: "/",
	path: "/",
	getParentRoute: () => MarketplaceRoute
});
var MarketplaceDashboardRoute = Route$130.update({
	id: "/dashboard",
	path: "/dashboard",
	getParentRoute: () => MarketplaceRoute
});
var MarketplaceDocumentsRoute = Route$129.update({
	id: "/documents",
	path: "/documents",
	getParentRoute: () => MarketplaceRoute
});
var MarketplaceFinanceRoute = Route$128.update({
	id: "/finance",
	path: "/finance",
	getParentRoute: () => MarketplaceRoute
});
var MarketplaceMarketplaceRoute = Route$127.update({
	id: "/marketplace",
	path: "/marketplace",
	getParentRoute: () => MarketplaceRoute
});
var MarketplaceNotificationsRoute = Route$126.update({
	id: "/notifications",
	path: "/notifications",
	getParentRoute: () => MarketplaceRoute
});
var MarketplaceOffersRoute = Route$125.update({
	id: "/offers",
	path: "/offers",
	getParentRoute: () => MarketplaceRoute
});
var MarketplaceOrdersRoute = Route$124.update({
	id: "/orders",
	path: "/orders",
	getParentRoute: () => MarketplaceRoute
});
var MarketplaceSecurityRoute = Route$123.update({
	id: "/security",
	path: "/security",
	getParentRoute: () => MarketplaceRoute
});
var MarketplaceTeamRoute = Route$122.update({
	id: "/team",
	path: "/team",
	getParentRoute: () => MarketplaceRoute
});
var MiningIndexRoute = Route$121.update({
	id: "/",
	path: "/",
	getParentRoute: () => MiningRoute
});
var MiningActionsRoute = Route$120.update({
	id: "/actions",
	path: "/actions",
	getParentRoute: () => MiningRoute
});
var MiningAuditRoute = Route$119.update({
	id: "/audit",
	path: "/audit",
	getParentRoute: () => MiningRoute
});
var MiningComplianceRoute = Route$118.update({
	id: "/compliance",
	path: "/compliance",
	getParentRoute: () => MiningRoute
});
var MiningDashboardRoute = Route$117.update({
	id: "/dashboard",
	path: "/dashboard",
	getParentRoute: () => MiningRoute
});
var MiningDocumentsRoute = Route$116.update({
	id: "/documents",
	path: "/documents",
	getParentRoute: () => MiningRoute
});
var MiningEnvironmentalRoute = Route$115.update({
	id: "/environmental",
	path: "/environmental",
	getParentRoute: () => MiningRoute
});
var MiningInspectionsRoute = Route$114.update({
	id: "/inspections",
	path: "/inspections",
	getParentRoute: () => MiningRoute
});
var MiningInventoryRoute = Route$113.update({
	id: "/inventory",
	path: "/inventory",
	getParentRoute: () => MiningRoute
});
var MiningNonconformitiesRoute = Route$112.update({
	id: "/nonconformities",
	path: "/nonconformities",
	getParentRoute: () => MiningRoute
});
var MiningOrganisationsRoute = Route$111.update({
	id: "/organisations",
	path: "/organisations",
	getParentRoute: () => MiningRoute
});
var MiningProductionRoute = Route$110.update({
	id: "/production",
	path: "/production",
	getParentRoute: () => MiningRoute
});
var MiningReportsRoute = Route$109.update({
	id: "/reports",
	path: "/reports",
	getParentRoute: () => MiningRoute
});
var MiningReviewsRoute = Route$108.update({
	id: "/reviews",
	path: "/reviews",
	getParentRoute: () => MiningRoute
});
var MiningRiskRoute = Route$107.update({
	id: "/risk",
	path: "/risk",
	getParentRoute: () => MiningRoute
});
var MiningSamplingRoute = Route$106.update({
	id: "/sampling",
	path: "/sampling",
	getParentRoute: () => MiningRoute
});
var MiningSecurityRoute = Route$105.update({
	id: "/security",
	path: "/security",
	getParentRoute: () => MiningRoute
});
var MiningTeamRoute = Route$104.update({
	id: "/team",
	path: "/team",
	getParentRoute: () => MiningRoute
});
var MiningTransactionsRoute = Route$103.update({
	id: "/transactions",
	path: "/transactions",
	getParentRoute: () => MiningRoute
});
var OnboardingIndexRoute = Route$102.update({
	id: "/",
	path: "/",
	getParentRoute: () => OnboardingRoute
});
var OnboardingAccountRoute = Route$101.update({
	id: "/account",
	path: "/account",
	getParentRoute: () => OnboardingRoute
});
var OnboardingAdminRoute = Route$100.update({
	id: "/admin",
	path: "/admin",
	getParentRoute: () => OnboardingRoute
});
var OnboardingApplicationRoute = Route$178.update({
	id: "/application",
	path: "/application",
	getParentRoute: () => OnboardingRoute
});
var OnboardingDashboardRoute = Route$99.update({
	id: "/dashboard",
	path: "/dashboard",
	getParentRoute: () => OnboardingRoute
});
var OnboardingInviteRoute = Route$179.update({
	id: "/invite",
	path: "/invite",
	getParentRoute: () => OnboardingRoute
});
var OnboardingJoinRoute = Route$180.update({
	id: "/join",
	path: "/join",
	getParentRoute: () => OnboardingRoute
});
var OnboardingPathRoute = Route$98.update({
	id: "/path",
	path: "/path",
	getParentRoute: () => OnboardingRoute
});
var OnboardingPendingRoute = Route$97.update({
	id: "/pending",
	path: "/pending",
	getParentRoute: () => OnboardingRoute
});
var OnboardingRoleRoute = Route$181.update({
	id: "/role",
	path: "/role",
	getParentRoute: () => OnboardingRoute
});
var OnboardingSectorRoute = Route$96.update({
	id: "/sector",
	path: "/sector",
	getParentRoute: () => OnboardingRoute
});
var OnboardingSubmittedRoute = Route$182.update({
	id: "/submitted",
	path: "/submitted",
	getParentRoute: () => OnboardingRoute
});
var OnboardingVerifyRoute = Route$183.update({
	id: "/verify",
	path: "/verify",
	getParentRoute: () => OnboardingRoute
});
var OnboardingWelcomeRoute = Route$95.update({
	id: "/welcome",
	path: "/welcome",
	getParentRoute: () => OnboardingRoute
});
var ProcessingIndexRoute = Route$94.update({
	id: "/",
	path: "/",
	getParentRoute: () => ProcessingRoute
});
var ProcessingApplicationRoute = Route$93.update({
	id: "/application",
	path: "/application",
	getParentRoute: () => ProcessingRoute
});
var ProcessingApplicationsRoute = Route$92.update({
	id: "/applications",
	path: "/applications",
	getParentRoute: () => ProcessingRoute
});
var ProcessingAuditRoute = Route$91.update({
	id: "/audit",
	path: "/audit",
	getParentRoute: () => ProcessingRoute
});
var ProcessingDashboardRoute = Route$90.update({
	id: "/dashboard",
	path: "/dashboard",
	getParentRoute: () => ProcessingRoute
});
var ProcessingEnvironmentalRoute = Route$184.update({
	id: "/environmental",
	path: "/environmental",
	getParentRoute: () => ProcessingRoute
});
var ProcessingIncidentsRoute = Route$89.update({
	id: "/incidents",
	path: "/incidents",
	getParentRoute: () => ProcessingRoute
});
var ProcessingInspectionsRoute = Route$185.update({
	id: "/inspections",
	path: "/inspections",
	getParentRoute: () => ProcessingRoute
});
var ProcessingMonitoringRoute = Route$88.update({
	id: "/monitoring",
	path: "/monitoring",
	getParentRoute: () => ProcessingRoute
});
var ProcessingNonconformitiesRoute = Route$186.update({
	id: "/nonconformities",
	path: "/nonconformities",
	getParentRoute: () => ProcessingRoute
});
var ProcessingOnboardingRoute = Route$87.update({
	id: "/onboarding",
	path: "/onboarding",
	getParentRoute: () => ProcessingRoute
});
var ProcessingProcessorsRoute = Route$86.update({
	id: "/processors",
	path: "/processors",
	getParentRoute: () => ProcessingRoute
});
var ProcessingReportsRoute = Route$85.update({
	id: "/reports",
	path: "/reports",
	getParentRoute: () => ProcessingRoute
});
var ProcessingSecurityRoute = Route$84.update({
	id: "/security",
	path: "/security",
	getParentRoute: () => ProcessingRoute
});
var ProcessingTeamRoute = Route$83.update({
	id: "/team",
	path: "/team",
	getParentRoute: () => ProcessingRoute
});
var ProcessingTraceabilityRoute = Route$82.update({
	id: "/traceability",
	path: "/traceability",
	getParentRoute: () => ProcessingRoute
});
var QualityIndexRoute = Route$81.update({
	id: "/",
	path: "/",
	getParentRoute: () => QualityRoute
});
var QualityAuditRoute = Route$80.update({
	id: "/audit",
	path: "/audit",
	getParentRoute: () => QualityRoute
});
var QualityDashboardRoute = Route$79.update({
	id: "/dashboard",
	path: "/dashboard",
	getParentRoute: () => QualityRoute
});
var QualityNonconformitiesRoute = Route$78.update({
	id: "/nonconformities",
	path: "/nonconformities",
	getParentRoute: () => QualityRoute
});
var QualitySecurityRoute = Route$77.update({
	id: "/security",
	path: "/security",
	getParentRoute: () => QualityRoute
});
var QualitySettingsRoute = Route$76.update({
	id: "/settings",
	path: "/settings",
	getParentRoute: () => QualityRoute
});
var QualityTeamRoute = Route$75.update({
	id: "/team",
	path: "/team",
	getParentRoute: () => QualityRoute
});
var QualityUsersRoute = Route$74.update({
	id: "/users",
	path: "/users",
	getParentRoute: () => QualityRoute
});
var QualityVaultRoute = Route$73.update({
	id: "/vault",
	path: "/vault",
	getParentRoute: () => QualityRoute
});
var StaffComplianceVettingRoute = Route$72.update({
	id: "/staff/compliance-vetting",
	path: "/staff/compliance-vetting",
	getParentRoute: () => Route$167
});
var TransactionsIndexRoute = Route$71.update({
	id: "/transactions/",
	path: "/transactions/",
	getParentRoute: () => Route$167
});
var TransactionsTransactionIdRoute = Route$187.update({
	id: "/transactions/$transactionId",
	path: "/transactions/$transactionId",
	getParentRoute: () => Route$167
});
var VerifyHashRoute = Route$70.update({
	id: "/verify/$hash",
	path: "/verify/$hash",
	getParentRoute: () => Route$167
});
var WarehousingIndexRoute = Route$69.update({
	id: "/",
	path: "/",
	getParentRoute: () => WarehousingRoute
});
var WarehousingSecurityRoute = Route$68.update({
	id: "/security",
	path: "/security",
	getParentRoute: () => WarehousingRoute
});
var WarehousingTeamRoute = Route$67.update({
	id: "/team",
	path: "/team",
	getParentRoute: () => WarehousingRoute
});
var ExportExportersIndexRoute = Route$66.update({
	id: "/exporters/",
	path: "/exporters/",
	getParentRoute: () => ExportRoute
});
var ExportExportersIdRoute = Route.update({
	id: "/exporters/$id",
	path: "/exporters/$id",
	getParentRoute: () => ExportRoute
});
var ExportShipmentsIndexRoute = Route$65.update({
	id: "/shipments/",
	path: "/shipments/",
	getParentRoute: () => ExportRoute
});
var ExportShipmentsIdRoute = Route$168.update({
	id: "/shipments/$id",
	path: "/shipments/$id",
	getParentRoute: () => ExportRoute
});
var ExportShipmentsNewRoute = Route$64.update({
	id: "/shipments/new",
	path: "/shipments/new",
	getParentRoute: () => ExportRoute
});
var LogisticsAdminIndexRoute = Route$63.update({
	id: "/admin/",
	path: "/admin/",
	getParentRoute: () => LogisticsRoute
});
var LogisticsOperatorIndexRoute = Route$62.update({
	id: "/operator/",
	path: "/operator/",
	getParentRoute: () => LogisticsRoute
});
var LogisticsOperatorApplicationsRoute = Route$61.update({
	id: "/operator/applications",
	path: "/operator/applications",
	getParentRoute: () => LogisticsRoute
});
var LogisticsOperatorAuditRoute = Route$60.update({
	id: "/operator/audit",
	path: "/operator/audit",
	getParentRoute: () => LogisticsRoute
});
var LogisticsOperatorDocumentsRoute = Route$59.update({
	id: "/operator/documents",
	path: "/operator/documents",
	getParentRoute: () => LogisticsRoute
});
var LogisticsOperatorNotificationsRoute = Route$58.update({
	id: "/operator/notifications",
	path: "/operator/notifications",
	getParentRoute: () => LogisticsRoute
});
var LogisticsOperatorProfileRoute = Route$57.update({
	id: "/operator/profile",
	path: "/operator/profile",
	getParentRoute: () => LogisticsRoute
});
var LogisticsOperatorReadinessRoute = Route$56.update({
	id: "/operator/readiness",
	path: "/operator/readiness",
	getParentRoute: () => LogisticsRoute
});
var LogisticsOperatorReportsRoute = Route$55.update({
	id: "/operator/reports",
	path: "/operator/reports",
	getParentRoute: () => LogisticsRoute
});
var LogisticsOperatorRequestsRoute = Route$54.update({
	id: "/operator/requests",
	path: "/operator/requests",
	getParentRoute: () => LogisticsRoute
});
var LogisticsOperatorRiskRoute = Route$53.update({
	id: "/operator/risk",
	path: "/operator/risk",
	getParentRoute: () => LogisticsRoute
});
var LogisticsPartnerIndexRoute = Route$52.update({
	id: "/partner/",
	path: "/partner/",
	getParentRoute: () => LogisticsRoute
});
var LogisticsPartnerActivityRoute = Route$51.update({
	id: "/partner/activity",
	path: "/partner/activity",
	getParentRoute: () => LogisticsRoute
});
var LogisticsPartnerApplicationRoute = Route$50.update({
	id: "/partner/application",
	path: "/partner/application",
	getParentRoute: () => LogisticsRoute
});
var LogisticsPartnerCompanyRoute = Route$49.update({
	id: "/partner/company",
	path: "/partner/company",
	getParentRoute: () => LogisticsRoute
});
var LogisticsPartnerDocumentsRoute = Route$48.update({
	id: "/partner/documents",
	path: "/partner/documents",
	getParentRoute: () => LogisticsRoute
});
var LogisticsPartnerDriversRoute = Route$47.update({
	id: "/partner/drivers",
	path: "/partner/drivers",
	getParentRoute: () => LogisticsRoute
});
var LogisticsPartnerFleetRoute = Route$46.update({
	id: "/partner/fleet",
	path: "/partner/fleet",
	getParentRoute: () => LogisticsRoute
});
var LogisticsPartnerRequestsRoute = Route$45.update({
	id: "/partner/requests",
	path: "/partner/requests",
	getParentRoute: () => LogisticsRoute
});
var LogisticsRegulatorIndexRoute = Route$44.update({
	id: "/regulator/",
	path: "/regulator/",
	getParentRoute: () => LogisticsRoute
});
var LogisticsRegulatorAlertsRoute = Route$43.update({
	id: "/regulator/alerts",
	path: "/regulator/alerts",
	getParentRoute: () => LogisticsRoute
});
var LogisticsRegulatorComplianceRoute = Route$42.update({
	id: "/regulator/compliance",
	path: "/regulator/compliance",
	getParentRoute: () => LogisticsRoute
});
var LogisticsRegulatorExpiringRoute = Route$41.update({
	id: "/regulator/expiring",
	path: "/regulator/expiring",
	getParentRoute: () => LogisticsRoute
});
var LogisticsRegulatorNotificationsRoute = Route$40.update({
	id: "/regulator/notifications",
	path: "/regulator/notifications",
	getParentRoute: () => LogisticsRoute
});
var LogisticsRegulatorOperatorsRoute = Route$39.update({
	id: "/regulator/operators",
	path: "/regulator/operators",
	getParentRoute: () => LogisticsRoute
});
var LogisticsRegulatorReportsRoute = Route$38.update({
	id: "/regulator/reports",
	path: "/regulator/reports",
	getParentRoute: () => LogisticsRoute
});
var LogisticsRegulatorVerificationsRoute = Route$37.update({
	id: "/regulator/verifications",
	path: "/regulator/verifications",
	getParentRoute: () => LogisticsRoute
});
var MarketplaceComplianceIndexRoute = Route$36.update({
	id: "/compliance/",
	path: "/compliance/",
	getParentRoute: () => MarketplaceRoute
});
var MarketplaceComplianceIdRoute = Route$174.update({
	id: "/compliance/$id",
	path: "/compliance/$id",
	getParentRoute: () => MarketplaceRoute
});
var MarketplaceRfqsIndexRoute = Route$35.update({
	id: "/rfqs/",
	path: "/rfqs/",
	getParentRoute: () => MarketplaceRoute
});
var MarketplaceRfqsIdRoute = Route$175.update({
	id: "/rfqs/$id",
	path: "/rfqs/$id",
	getParentRoute: () => MarketplaceRoute
});
var MiningApplicationsIndexRoute = Route$34.update({
	id: "/applications/",
	path: "/applications/",
	getParentRoute: () => MiningRoute
});
var MiningApplicationsApplicationIdRoute = Route$176.update({
	id: "/applications/$applicationId",
	path: "/applications/$applicationId",
	getParentRoute: () => MiningRoute
});
var MiningSitesIndexRoute = Route$33.update({
	id: "/sites/",
	path: "/sites/",
	getParentRoute: () => MiningRoute
});
var MiningSitesSiteIdRoute = Route$177.update({
	id: "/sites/$siteId",
	path: "/sites/$siteId",
	getParentRoute: () => MiningRoute
});
var ProcessingApplicationsIdRoute = Route$32.update({
	id: "/$id",
	path: "/$id",
	getParentRoute: () => ProcessingApplicationsRoute
});
var ProcessingProcessorsIdRoute = Route$31.update({
	id: "/$id",
	path: "/$id",
	getParentRoute: () => ProcessingProcessorsRoute
});
var QualityApplicationsIndexRoute = Route$30.update({
	id: "/applications/",
	path: "/applications/",
	getParentRoute: () => QualityRoute
});
var QualityApplicationsIdRoute = Route$29.update({
	id: "/applications/$id",
	path: "/applications/$id",
	getParentRoute: () => QualityRoute
});
var QualityCertificatesIndexRoute = Route$28.update({
	id: "/certificates/",
	path: "/certificates/",
	getParentRoute: () => QualityRoute
});
var QualityCertificatesIdRoute = Route$27.update({
	id: "/certificates/$id",
	path: "/certificates/$id",
	getParentRoute: () => QualityRoute
});
var QualitySamplesIndexRoute = Route$26.update({
	id: "/samples/",
	path: "/samples/",
	getParentRoute: () => QualityRoute
});
var QualitySamplesIdRoute = Route$25.update({
	id: "/samples/$id",
	path: "/samples/$id",
	getParentRoute: () => QualityRoute
});
var WarehousingOperatorIndexRoute = Route$24.update({
	id: "/operator/",
	path: "/operator/",
	getParentRoute: () => WarehousingRoute
});
var WarehousingOperatorDocumentsRoute = Route$23.update({
	id: "/operator/documents",
	path: "/operator/documents",
	getParentRoute: () => WarehousingRoute
});
var WarehousingOperatorFacilityRoute = Route$22.update({
	id: "/operator/facility",
	path: "/operator/facility",
	getParentRoute: () => WarehousingRoute
});
var WarehousingOperatorIncidentsRoute = Route$21.update({
	id: "/operator/incidents",
	path: "/operator/incidents",
	getParentRoute: () => WarehousingRoute
});
var WarehousingOperatorInventoryRoute = Route$20.update({
	id: "/operator/inventory",
	path: "/operator/inventory",
	getParentRoute: () => WarehousingRoute
});
var WarehousingOperatorLocationsRoute = Route$19.update({
	id: "/operator/locations",
	path: "/operator/locations",
	getParentRoute: () => WarehousingRoute
});
var WarehousingOperatorReceiveRoute = Route$18.update({
	id: "/operator/receive",
	path: "/operator/receive",
	getParentRoute: () => WarehousingRoute
});
var WarehousingOperatorReleasesRoute = Route$17.update({
	id: "/operator/releases",
	path: "/operator/releases",
	getParentRoute: () => WarehousingRoute
});
var WarehousingPartnerIndexRoute = Route$16.update({
	id: "/partner/",
	path: "/partner/",
	getParentRoute: () => WarehousingRoute
});
var WarehousingPartnerAlertsRoute = Route$15.update({
	id: "/partner/alerts",
	path: "/partner/alerts",
	getParentRoute: () => WarehousingRoute
});
var WarehousingPartnerAuditRoute = Route$14.update({
	id: "/partner/audit",
	path: "/partner/audit",
	getParentRoute: () => WarehousingRoute
});
var WarehousingPartnerFacilitiesRoute = Route$13.update({
	id: "/partner/facilities",
	path: "/partner/facilities",
	getParentRoute: () => WarehousingRoute
});
var WarehousingPartnerInspectionsRoute = Route$12.update({
	id: "/partner/inspections",
	path: "/partner/inspections",
	getParentRoute: () => WarehousingRoute
});
var WarehousingPartnerNonConformitiesRoute = Route$11.update({
	id: "/partner/non-conformities",
	path: "/partner/non-conformities",
	getParentRoute: () => WarehousingRoute
});
var WarehousingRegulatorIndexRoute = Route$10.update({
	id: "/regulator/",
	path: "/regulator/",
	getParentRoute: () => WarehousingRoute
});
var WarehousingRegulatorCertificatesRoute = Route$9.update({
	id: "/regulator/certificates",
	path: "/regulator/certificates",
	getParentRoute: () => WarehousingRoute
});
var WarehousingRegulatorConditionsRoute = Route$8.update({
	id: "/regulator/conditions",
	path: "/regulator/conditions",
	getParentRoute: () => WarehousingRoute
});
var WarehousingRegulatorFacilitiesRoute = Route$7.update({
	id: "/regulator/facilities",
	path: "/regulator/facilities",
	getParentRoute: () => WarehousingRoute
});
var WarehousingRegulatorIncidentsRoute = Route$6.update({
	id: "/regulator/incidents",
	path: "/regulator/incidents",
	getParentRoute: () => WarehousingRoute
});
var WarehousingRegulatorInspectionsRoute = Route$5.update({
	id: "/regulator/inspections",
	path: "/regulator/inspections",
	getParentRoute: () => WarehousingRoute
});
var WarehousingRegulatorReportsRoute = Route$4.update({
	id: "/regulator/reports",
	path: "/regulator/reports",
	getParentRoute: () => WarehousingRoute
});
var LogisticsOperatorApplicationsCompanyIdRoute = Route$1$172.update({
	id: "/$companyId",
	path: "/$companyId",
	getParentRoute: () => LogisticsOperatorApplicationsRoute
});
var LogisticsOperatorTransportIndexRoute = Route$3.update({
	id: "/operator/transport/",
	path: "/operator/transport/",
	getParentRoute: () => LogisticsRoute
});
var LogisticsOperatorTransportMovementIdRoute = Route$173.update({
	id: "/operator/transport/$movementId",
	path: "/operator/transport/$movementId",
	getParentRoute: () => LogisticsRoute
});
var LogisticsRegulatorTransportIndexRoute = Route$2.update({
	id: "/regulator/transport/",
	path: "/regulator/transport/",
	getParentRoute: () => LogisticsRoute
});
var LogisticsRegulatorTransportMovementIdRoute = Route$172.update({
	id: "/regulator/transport/$movementId",
	path: "/regulator/transport/$movementId",
	getParentRoute: () => LogisticsRoute
});
var WarehousingPartnerApplicationsIndexRoute = Route$1.update({
	id: "/partner/applications/",
	path: "/partner/applications/",
	getParentRoute: () => WarehousingRoute
});
var WarehousingPartnerApplicationsIdRoute = Route$188.update({
	id: "/partner/applications/$id",
	path: "/partner/applications/$id",
	getParentRoute: () => WarehousingRoute
});
var ExportRouteChildren = {
	ExportDashboardRoute,
	ExportDocumentsRoute,
	ExportMonitoringRoute,
	ExportOversightRoute,
	ExportQueueRoute,
	ExportSecurityRoute,
	ExportTeamRoute,
	ExportIndexRoute,
	ExportExportersIdRoute,
	ExportShipmentsIdRoute,
	ExportShipmentsNewRoute,
	ExportExportersIndexRoute,
	ExportShipmentsIndexRoute
};
var ExportRouteWithChildren = ExportRoute._addFileChildren(ExportRouteChildren);
var GovernanceRouteChildren = {
	GovernanceAdminRoute,
	GovernanceComplianceRoute,
	GovernanceCopilotRoute,
	GovernanceDashboardRoute,
	GovernanceDocumentsRoute,
	GovernanceImpactRoute,
	GovernanceInvitationRoute,
	GovernancePoliciesRoute,
	GovernanceRegulatoryRoute,
	GovernanceRequestAccessRoute,
	GovernanceRisksRoute,
	GovernanceRoadmapRoute,
	GovernanceSecurityRoute,
	GovernanceStakeholdersRoute,
	GovernanceIndexRoute
};
var GovernanceRouteWithChildren = GovernanceRoute._addFileChildren(GovernanceRouteChildren);
var LogisticsOperatorApplicationsRouteChildren = { LogisticsOperatorApplicationsCompanyIdRoute };
var LogisticsRouteChildren = {
	LogisticsSecurityRoute,
	LogisticsTeamRoute,
	LogisticsIndexRoute,
	LogisticsOperatorApplicationsRoute: LogisticsOperatorApplicationsRoute._addFileChildren(LogisticsOperatorApplicationsRouteChildren),
	LogisticsOperatorAuditRoute,
	LogisticsOperatorDocumentsRoute,
	LogisticsOperatorNotificationsRoute,
	LogisticsOperatorProfileRoute,
	LogisticsOperatorReadinessRoute,
	LogisticsOperatorReportsRoute,
	LogisticsOperatorRequestsRoute,
	LogisticsOperatorRiskRoute,
	LogisticsPartnerActivityRoute,
	LogisticsPartnerApplicationRoute,
	LogisticsPartnerCompanyRoute,
	LogisticsPartnerDocumentsRoute,
	LogisticsPartnerDriversRoute,
	LogisticsPartnerFleetRoute,
	LogisticsPartnerRequestsRoute,
	LogisticsRegulatorAlertsRoute,
	LogisticsRegulatorComplianceRoute,
	LogisticsRegulatorExpiringRoute,
	LogisticsRegulatorNotificationsRoute,
	LogisticsRegulatorOperatorsRoute,
	LogisticsRegulatorReportsRoute,
	LogisticsRegulatorVerificationsRoute,
	LogisticsAdminIndexRoute,
	LogisticsOperatorIndexRoute,
	LogisticsPartnerIndexRoute,
	LogisticsRegulatorIndexRoute,
	LogisticsOperatorTransportMovementIdRoute,
	LogisticsRegulatorTransportMovementIdRoute,
	LogisticsOperatorTransportIndexRoute,
	LogisticsRegulatorTransportIndexRoute
};
var LogisticsRouteWithChildren = LogisticsRoute._addFileChildren(LogisticsRouteChildren);
var MarketplaceRouteChildren = {
	MarketplaceDashboardRoute,
	MarketplaceDocumentsRoute,
	MarketplaceFinanceRoute,
	MarketplaceMarketplaceRoute,
	MarketplaceNotificationsRoute,
	MarketplaceOffersRoute,
	MarketplaceOrdersRoute,
	MarketplaceSecurityRoute,
	MarketplaceTeamRoute,
	MarketplaceIndexRoute,
	MarketplaceComplianceIdRoute,
	MarketplaceRfqsIdRoute,
	MarketplaceComplianceIndexRoute,
	MarketplaceRfqsIndexRoute
};
var MarketplaceRouteWithChildren = MarketplaceRoute._addFileChildren(MarketplaceRouteChildren);
var MiningRouteChildren = {
	MiningActionsRoute,
	MiningAuditRoute,
	MiningComplianceRoute,
	MiningDashboardRoute,
	MiningDocumentsRoute,
	MiningEnvironmentalRoute,
	MiningInspectionsRoute,
	MiningInventoryRoute,
	MiningNonconformitiesRoute,
	MiningOrganisationsRoute,
	MiningProductionRoute,
	MiningReportsRoute,
	MiningReviewsRoute,
	MiningRiskRoute,
	MiningSamplingRoute,
	MiningSecurityRoute,
	MiningTeamRoute,
	MiningTransactionsRoute,
	MiningIndexRoute,
	MiningApplicationsApplicationIdRoute,
	MiningSitesSiteIdRoute,
	MiningApplicationsIndexRoute,
	MiningSitesIndexRoute
};
var MiningRouteWithChildren = MiningRoute._addFileChildren(MiningRouteChildren);
var OnboardingRouteChildren = {
	OnboardingAccountRoute,
	OnboardingAdminRoute,
	OnboardingApplicationRoute,
	OnboardingDashboardRoute,
	OnboardingInviteRoute,
	OnboardingJoinRoute,
	OnboardingPathRoute,
	OnboardingPendingRoute,
	OnboardingRoleRoute,
	OnboardingSectorRoute,
	OnboardingSubmittedRoute,
	OnboardingVerifyRoute,
	OnboardingWelcomeRoute,
	OnboardingIndexRoute
};
var OnboardingRouteWithChildren = OnboardingRoute._addFileChildren(OnboardingRouteChildren);
var ProcessingApplicationsRouteChildren = { ProcessingApplicationsIdRoute };
var ProcessingApplicationsRouteWithChildren = ProcessingApplicationsRoute._addFileChildren(ProcessingApplicationsRouteChildren);
var ProcessingProcessorsRouteChildren = { ProcessingProcessorsIdRoute };
var ProcessingRouteChildren = {
	ProcessingApplicationRoute,
	ProcessingApplicationsRoute: ProcessingApplicationsRouteWithChildren,
	ProcessingAuditRoute,
	ProcessingDashboardRoute,
	ProcessingEnvironmentalRoute,
	ProcessingIncidentsRoute,
	ProcessingInspectionsRoute,
	ProcessingMonitoringRoute,
	ProcessingNonconformitiesRoute,
	ProcessingOnboardingRoute,
	ProcessingProcessorsRoute: ProcessingProcessorsRoute._addFileChildren(ProcessingProcessorsRouteChildren),
	ProcessingReportsRoute,
	ProcessingSecurityRoute,
	ProcessingTeamRoute,
	ProcessingTraceabilityRoute,
	ProcessingIndexRoute
};
var ProcessingRouteWithChildren = ProcessingRoute._addFileChildren(ProcessingRouteChildren);
var QualityRouteChildren = {
	QualityAuditRoute,
	QualityDashboardRoute,
	QualityNonconformitiesRoute,
	QualitySecurityRoute,
	QualitySettingsRoute,
	QualityTeamRoute,
	QualityUsersRoute,
	QualityVaultRoute,
	QualityIndexRoute,
	QualityApplicationsIdRoute,
	QualityCertificatesIdRoute,
	QualitySamplesIdRoute,
	QualityApplicationsIndexRoute,
	QualityCertificatesIndexRoute,
	QualitySamplesIndexRoute
};
var QualityRouteWithChildren = QualityRoute._addFileChildren(QualityRouteChildren);
var WarehousingRouteChildren = {
	WarehousingSecurityRoute,
	WarehousingTeamRoute,
	WarehousingIndexRoute,
	WarehousingOperatorDocumentsRoute,
	WarehousingOperatorFacilityRoute,
	WarehousingOperatorIncidentsRoute,
	WarehousingOperatorInventoryRoute,
	WarehousingOperatorLocationsRoute,
	WarehousingOperatorReceiveRoute,
	WarehousingOperatorReleasesRoute,
	WarehousingPartnerAlertsRoute,
	WarehousingPartnerAuditRoute,
	WarehousingPartnerFacilitiesRoute,
	WarehousingPartnerInspectionsRoute,
	WarehousingPartnerNonConformitiesRoute,
	WarehousingRegulatorCertificatesRoute,
	WarehousingRegulatorConditionsRoute,
	WarehousingRegulatorFacilitiesRoute,
	WarehousingRegulatorIncidentsRoute,
	WarehousingRegulatorInspectionsRoute,
	WarehousingRegulatorReportsRoute,
	WarehousingOperatorIndexRoute,
	WarehousingPartnerIndexRoute,
	WarehousingRegulatorIndexRoute,
	WarehousingPartnerApplicationsIdRoute,
	WarehousingPartnerApplicationsIndexRoute
};
var rootRouteChildren = {
	IndexRoute,
	ExportRoute: ExportRouteWithChildren,
	ForgotPasswordRoute,
	GovernanceRoute: GovernanceRouteWithChildren,
	LogisticsRoute: LogisticsRouteWithChildren,
	MarketplaceRoute: MarketplaceRouteWithChildren,
	MiningRoute: MiningRouteWithChildren,
	OnboardingRoute: OnboardingRouteWithChildren,
	ProcessingRoute: ProcessingRouteWithChildren,
	QualityRoute: QualityRouteWithChildren,
	SigninRoute,
	WarehousingRoute: WarehousingRoute._addFileChildren(WarehousingRouteChildren),
	StaffComplianceVettingRoute,
	TransactionsTransactionIdRoute,
	VerifyHashRoute,
	TransactionsIndexRoute
};
var routeTree = Route$167._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
	const queryClient = new QueryClient();
	return createRouter({
		routeTree,
		context: { queryClient },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter };
