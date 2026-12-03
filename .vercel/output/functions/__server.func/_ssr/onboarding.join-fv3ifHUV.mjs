import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as ApiError } from "./client-CU6z9Orn.mjs";
import { B as useCreateJoinRequest, Z as useMyJoinRequests, _ as lookupJoinCode } from "./queries-DekPZGz_.mjs";
import { n as useAuth } from "./auth-Vm7pVrJ0.mjs";
import { S as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { in as CircleCheck, pt as KeyRound } from "../_libs/lucide-react.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { t as Textarea } from "./textarea-kko37XEX.mjs";
import { i as MEMBERSHIP_ROLE_LABELS, o as ORGANISATION_TYPE_LABELS } from "./types-CcAr6ZJC.mjs";
import { a as StateChip, i as ProgressHeader, t as AuthShell } from "./ui-DI3yY_7P.mjs";
import { i as useOnboarding } from "./store-CUZIKR3c.mjs";
import { p as roleCatalogueFor } from "./data-CUA4ob17.mjs";
import { t as Route } from "./onboarding.join-BDN2kK4h.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/onboarding.join-fv3ifHUV.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var REQUESTABLE_ROLES = [
	"reviewer",
	"inspector",
	"member",
	"compliance_manager",
	"analyst",
	"read_only"
];
var STATUS_LABELS = {
	pending: "Waiting for the administrator",
	approved: "Accepted",
	rejected: "Declined",
	cancelled: "Cancelled"
};
var PENDING_CODE_KEY = "beldium.pendingJoinCode";
function readPendingCode() {
	try {
		return window.localStorage.getItem(PENDING_CODE_KEY) ?? "";
	} catch {
		return "";
	}
}
function writePendingCode(code) {
	try {
		if (code) window.localStorage.setItem(PENDING_CODE_KEY, code);
		else window.localStorage.removeItem(PENDING_CODE_KEY);
	} catch {}
}
/** Show the code the way it is printed: two groups of four. */
function formatCode(value) {
	const clean = value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 8);
	return clean.length > 4 ? `${clean.slice(0, 4)}-${clean.slice(4)}` : clean;
}
function JoinPage() {
	const { verification, sector, role: accountType, setOrgPath } = useOnboarding();
	const { status: authStatus } = useAuth();
	const navigate = useNavigate();
	const { code: linkCode } = Route.useSearch();
	const [code, setCode] = (0, import_react.useState)(() => formatCode(linkCode ?? ""));
	const [found, setFound] = (0, import_react.useState)(null);
	const [checking, setChecking] = (0, import_react.useState)(false);
	const [codeError, setCodeError] = (0, import_react.useState)(null);
	const [role, setRole] = (0, import_react.useState)("member");
	const [justification, setJustification] = (0, import_react.useState)("");
	const signedIn = authStatus === "authenticated";
	const myRequests = useMyJoinRequests({ enabled: signedIn });
	const createRequest = useCreateJoinRequest();
	(0, import_react.useEffect)(() => {
		if (linkCode) writePendingCode(linkCode);
		else if (!code) setCode(formatCode(readPendingCode()));
	}, [linkCode]);
	const check = async (value) => {
		const clean = value.replace(/[^A-Za-z0-9]/g, "");
		if (clean.length < 8) {
			setCodeError("Enter the full 8 character code.");
			return;
		}
		setChecking(true);
		setCodeError(null);
		setFound(null);
		try {
			setFound(await lookupJoinCode(clean, sector));
		} catch (error) {
			setCodeError(error instanceof ApiError ? error.message : "That code could not be checked.");
		} finally {
			setChecking(false);
		}
	};
	const autoChecked = (0, import_react.useRef)(false);
	(0, import_react.useEffect)(() => {
		if (authStatus === "loading" || autoChecked.current || !code) return;
		autoChecked.current = true;
		check(code);
	}, [authStatus, code]);
	const send = async () => {
		if (!found) return;
		if (justification.trim().length < 10) {
			toast.error("Add a short note for the administrator.");
			return;
		}
		try {
			await createRequest.mutateAsync({
				join_code: code.replace(/[^A-Za-z0-9]/g, ""),
				requested_role: role,
				justification: justification.trim(),
				...sector ? { sector } : {}
			});
			writePendingCode(null);
			toast.success(`Request sent to ${found.organisation_name}. We will email you when they accept or decline.`);
			setFound({
				...found,
				pending_request: true
			});
			setJustification("");
		} catch (error) {
			toast.error(error instanceof ApiError ? error.message : "Could not send the request.");
		}
	};
	const codeStep = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		className: "space-y-2",
		onSubmit: (e) => {
			e.preventDefault();
			check(code);
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
				htmlFor: "joincode",
				children: "Organisation join code"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative min-w-[220px] flex-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, { className: "pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "joincode",
						className: "pl-9 font-mono tracking-[0.2em] uppercase",
						value: code,
						autoComplete: "off",
						spellCheck: false,
						onChange: (e) => {
							setCode(formatCode(e.target.value));
							setFound(null);
							setCodeError(null);
						},
						placeholder: "ABCD-2345"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "submit",
					variant: "outline",
					disabled: checking,
					children: checking ? "Checking…" : "Check code"
				})]
			}),
			codeError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-danger",
				children: codeError
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-muted-foreground",
				children: "Do not have a code? Ask an owner or administrator of your organisation to share it from their access requests page."
			})
		]
	}), found && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mt-5 rounded-[18px] border border-success/50 bg-success/10 p-5",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-start gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "mt-0.5 size-5 shrink-0 text-success" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-display text-sm font-semibold",
				children: found.organisation_name
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-muted-foreground",
				children: ORGANISATION_TYPE_LABELS[found.organisation_type]
			})] })]
		})
	})] });
	if (!signedIn) {
		const startedFromSignup = Boolean(sector && accountType);
		const cameFromRolePage = Boolean(roleCatalogueFor(sector).find((entry) => entry.role === accountType)?.joinOnly);
		const continueToAccount = () => {
			writePendingCode(code.replace(/[^A-Za-z0-9]/g, ""));
			setOrgPath("existing");
			navigate({ to: startedFromSignup ? "/onboarding/account" : "/onboarding/sector" });
		};
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AuthShell, {
			title: "Join an existing organisation",
			description: "Enter the join code your organisation shared with you, or open the join link they sent. After you create your account, an owner or administrator accepts or declines your request, and we email you either way.",
			children: [
				startedFromSignup && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProgressHeader, {
					step: 4,
					total: 7,
					onBack: () => navigate({ to: cameFromRolePage ? "/onboarding/role" : "/onboarding/path" })
				}),
				codeStep,
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-7 flex flex-wrap gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "lg",
						disabled: !found,
						onClick: continueToAccount,
						children: startedFromSignup ? "Continue" : "Create an account"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "lg",
						variant: "ghost",
						onClick: () => navigate({ to: "/signin" }),
						children: "I already have an account"
					})]
				})
			]
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AuthShell, {
		eyebrow: "Last step",
		title: "Join an existing organisation",
		description: "Enter the join code your organisation shared with you, or open the join link they sent. An owner or administrator of the organisation then accepts or declines your request, and we email you either way.",
		width: "lg",
		children: [
			codeStep,
			found?.already_member && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-4 text-sm text-muted-foreground",
				children: [
					"You are already a member of ",
					found.organisation_name,
					".",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "font-medium text-brand underline",
						onClick: () => navigate({ to: "/onboarding/dashboard" }),
						children: "Go to your workspace"
					})
				]
			}),
			found?.pending_request && !found.already_member && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-4 rounded-[14px] border border-warning/50 bg-warning/10 px-4 py-3 text-sm",
				children: [
					"Your request to join ",
					found.organisation_name,
					" is waiting for an administrator. We will email you as soon as they accept or decline it."
				]
			}),
			found && !found.already_member && !found.pending_request && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 grid gap-5 sm:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "jrole",
						children: "Requested role in the organisation"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
						id: "jrole",
						value: role,
						onChange: (e) => setRole(e.target.value),
						className: "h-9 w-full rounded-md border border-input bg-background px-3 text-sm",
						children: REQUESTABLE_ROLES.map((option) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: option,
							children: MEMBERSHIP_ROLE_LABELS[option]
						}, option))
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1.5 sm:col-span-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "just",
						children: "Note for the administrator"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
						id: "just",
						rows: 3,
						value: justification,
						onChange: (e) => setJustification(e.target.value),
						placeholder: "Your position and why you need access."
					})]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6 flex flex-wrap items-center gap-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					size: "lg",
					onClick: () => void send(),
					disabled: createRequest.isPending,
					children: createRequest.isPending ? "Sending…" : "Send request to join"
				})
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "ghost",
					onClick: () => navigate({ to: "/onboarding/dashboard" }),
					children: "Back to the onboarding workspace"
				})
			}),
			(myRequests.data?.results.length ?? 0) > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 rounded-[18px] border border-border bg-muted/40 p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-sm font-semibold",
						children: "Your requests"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-3 space-y-2",
						children: myRequests.data?.results.map((request) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-2 rounded-[12px] bg-surface px-4 py-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-medium",
									children: request.organisation_name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-muted-foreground",
									children: [
										MEMBERSHIP_ROLE_LABELS[request.requested_role],
										" · sent",
										" ",
										new Date(request.created_at).toLocaleDateString()
									]
								}),
								request.decision_notes && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-1 text-xs text-muted-foreground",
									children: ["Note: ", request.decision_notes]
								})
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-medium",
								children: STATUS_LABELS[request.status] ?? request.status
							})]
						}, request.id))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-3 text-xs text-muted-foreground",
						children: ["Current account status: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StateChip, { state: verification })]
					})
				]
			})
		]
	});
}
//#endregion
export { JoinPage as component };
