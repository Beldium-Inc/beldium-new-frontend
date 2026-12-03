import { i as __toESM } from "../_runtime.mjs";
import { a as homeFor, i as VERTICAL_BY_SLUG, n as COMPLIANCE_VERTICALS$1, r as GOVERNANCE_VERTICAL, s as signInRoles, t as COMPLIANCE_SITE_VERTICALS } from "./verticals-qj1aJwpj.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { r as useSession } from "./session-kMVJ3CWi.mjs";
import { t as ApiError } from "./client-CU6z9Orn.mjs";
import { a as useQueryClient, n as useQuery } from "../_libs/tanstack__react-query.mjs";
import { l as getPlatformStats } from "./queries-DekPZGz_.mjs";
import { n as useAuth } from "./auth-Vm7pVrJ0.mjs";
import { S as useNavigate, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { t as BeldiumLogo } from "./beldium-logo-Ct9i_Opf.mjs";
import { A as Scale, C as ShieldCheck, Dn as ArrowLeft, En as ArrowRight, Tt as FlaskConical, Vt as Factory, _ as Store, ft as Landmark, n as Warehouse, pt as KeyRound, q as Mountain, u as Truck, x as Ship, yn as Boxes } from "../_libs/lucide-react.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { t as PasswordInput } from "./password-input-CLrpMJyv.mjs";
import { d as qcUrl, f as warehouseUrl, l as isWarehouseHost, s as isQcHost, t as complianceUrl } from "./hosts-Drzi0nGq.mjs";
import { x as fetchGovernanceMe } from "./governance-dZkCN9Oi.mjs";
import { t as Checkbox } from "./checkbox-kt6FvQcE.mjs";
import { n as governanceSeat, r as pendingGovernanceInvitation } from "./access-Bxzy_Xir.mjs";
import { a as isSetupApproved, i as isLogisticsComplianceFirm, n as LOGISTICS_FIRM_SEAT, o as needsComplianceSetup, r as fetchAccountSetup, t as LOGISTICS_FIRM_PENDING_HOME } from "./setup-DP-drLV8.mjs";
import { n as rememberOnboardingSector } from "./store-CUZIKR3c.mjs";
import { n as fetchOnboardingMe } from "./onboarding-DwXqSZnv.mjs";
import { l as fetchQualityCapabilities } from "./quality-B6v6Ryh6.mjs";
import { n as pendingInvitation } from "./invite-BRA8WgmP.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/signin-Bn192g-v.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var DISCLAIMER = "Beldium issues an independent compliance verification record. It is not a government permit, licence, or customs clearance and does not replace any statutory approval.";
var ON_QC_HOST = typeof window !== "undefined" && isQcHost();
var ON_WAREHOUSE_HOST = typeof window !== "undefined" && isWarehouseHost();
var SINGLE_SECTOR_SITE = ON_QC_HOST || ON_WAREHOUSE_HOST;
var COMPLIANCE_VERTICALS = ON_QC_HOST ? COMPLIANCE_VERTICALS$1.filter((v) => v.slug === "quality") : ON_WAREHOUSE_HOST ? COMPLIANCE_VERTICALS$1.filter((v) => v.slug === "warehousing") : COMPLIANCE_SITE_VERTICALS;
var QC_VERTICAL = COMPLIANCE_VERTICALS$1.find((v) => v.slug === "quality") ?? null;
var SITE_VERTICAL = SINGLE_SECTOR_SITE ? COMPLIANCE_VERTICALS[0] ?? null : null;
/** The roles this site signs people in to for a sector. */
function siteRoles(vertical) {
	if (ON_WAREHOUSE_HOST) return vertical.roles.filter((r) => r.id === "operator");
	return signInRoles(vertical);
}
var partnerRoleCount = COMPLIANCE_VERTICALS.reduce((n, v) => n + siteRoles(v).length, 0);
var VERTICAL_ICON = {
	mining: Mountain,
	processing: Factory,
	export: Ship,
	quality: FlaskConical,
	warehousing: Warehouse,
	logistics: Truck,
	marketplace: Store,
	governance: Scale
};
var ROLE_ICON = {
	operator: ShieldCheck,
	partner: ShieldCheck,
	regulator: Landmark,
	admin: Landmark,
	exporter: Ship,
	miner: Mountain,
	buyer: Store,
	offtaker: Boxes,
	oem: Factory
};
function SignInPage() {
	const { session, hydrated, signIn: startSession } = useSession();
	const { signIn: authenticate, completeMfa, signOut: endAuth } = useAuth();
	const navigate = useNavigate();
	const queryClient = useQueryClient();
	const stats = useQuery({
		queryKey: ["platform-stats"],
		queryFn: ({ signal }) => getPlatformStats(signal),
		staleTime: 3e5
	});
	const [picked, setPicked] = import_react.useState(SITE_VERTICAL);
	const [roleId, setRoleId] = import_react.useState(SITE_VERTICAL ? siteRoles(SITE_VERTICAL)[0]?.id ?? null : null);
	const [email, setEmail] = import_react.useState("");
	const [password, setPassword] = import_react.useState("");
	const [remember, setRemember] = import_react.useState(true);
	const [submitting, setSubmitting] = import_react.useState(false);
	const serverRoles = picked?.slug === "quality";
	const [mfaToken, setMfaToken] = import_react.useState(null);
	const [mfaCode, setMfaCode] = import_react.useState("");
	const [useBackupCode, setUseBackupCode] = import_react.useState(false);
	import_react.useEffect(() => {
		if (hydrated && session) navigate({ to: homeFor(session.vertical, session.role) });
	}, [
		hydrated,
		session,
		navigate
	]);
	const openSector = (vertical) => {
		setPicked(vertical);
		setRoleId(siteRoles(vertical)[0].id);
	};
	const selectRole = (_vertical, id) => {
		setRoleId(id);
	};
	const submit = async () => {
		if (!picked || !roleId || submitting) return;
		const address = email.trim();
		if (!address.includes("@") || password.length === 0) {
			toast.error("Enter your email address and password.");
			return;
		}
		setSubmitting(true);
		try {
			const result = await authenticate({
				email: address,
				password
			});
			if (result.kind === "mfa_required") {
				setMfaToken(result.mfaToken);
				setMfaCode("");
				setUseBackupCode(false);
				setPassword("");
				return;
			}
			await finishSignIn(result.user);
		} catch (error) {
			if (error instanceof ApiError && error.code === "email_not_verified") {
				toast.error("Verify your email address to finish setting up this account.");
				navigate({
					to: "/onboarding/verify",
					search: { email: address }
				});
				return;
			}
			toast.error(error instanceof ApiError ? error.message : "Sign-in failed. Please try again.");
		} finally {
			setSubmitting(false);
		}
	};
	const submitMfa = async () => {
		if (!mfaToken || submitting) return;
		const value = mfaCode.trim();
		if (!useBackupCode && value.replace(/\D/g, "").length !== 6) {
			toast.error("Enter the 6-digit code from your authenticator app.");
			return;
		}
		if (useBackupCode && value.replace(/[^a-z0-9]/gi, "").length !== 8) {
			toast.error("Enter one of your backup codes, like abcd-2345.");
			return;
		}
		setSubmitting(true);
		try {
			const user = await completeMfa({
				mfaToken,
				code: value
			});
			setMfaToken(null);
			await finishSignIn(user);
		} catch (error) {
			if (error instanceof ApiError && (error.code === "mfa_challenge_expired" || error.code === "mfa_challenge_invalid")) setMfaToken(null);
			toast.error(error instanceof ApiError ? error.message : "That code could not be checked.");
		} finally {
			setSubmitting(false);
		}
	};
	/** Everything after the API has accepted the person: route them to the right desk. */
	const finishSignIn = async (user) => {
		if (!picked || !roleId) return;
		const invitation = pendingInvitation();
		if (invitation) {
			navigate({
				to: "/onboarding/invite",
				search: { token: invitation }
			});
			return;
		}
		const governanceInvitation = pendingGovernanceInvitation();
		if (governanceInvitation) {
			navigate({
				to: "/governance/invitation",
				search: { token: governanceInvitation }
			});
			return;
		}
		if (picked.slug === "governance") {
			const governance = await fetchGovernanceMe().catch(() => null);
			if (!governance) {
				await endAuth();
				toast.error("The governance workspace could not be reached. Please try again.");
				return;
			}
			if (governance.role) {
				startSession("governance", governanceSeat(governance.role));
				navigate({ to: homeFor("governance", governanceSeat(governance.role)) });
				return;
			}
			if (governance.status === "pending") {
				await endAuth();
				toast.info("Your governance access request is waiting for a Super Administrator to approve it.");
				return;
			}
			if (governance.status === "suspended") {
				await endAuth();
				toast.error("Your governance access is suspended. Ask a Super Administrator to restore it.");
				return;
			}
			toast.info("This account has no governance seat yet. Request access, or use the link in your invitation email.");
			navigate({ to: "/governance/request-access" });
			return;
		}
		const setup = user.is_staff ? null : await fetchAccountSetup(queryClient);
		const registered = setup?.application?.sector;
		if (registered && registered !== picked.slug) {
			await endAuth();
			toast.error(`This account is registered for ${VERTICAL_BY_SLUG[registered]?.name ?? registered}. Sign in under that sector instead.`);
			return;
		}
		const me = user.is_staff ? null : await fetchOnboardingMe(picked.slug).catch(() => null);
		let role = roleId;
		if (me) {
			if (me.membership_status === "suspended") {
				await endAuth();
				toast.error(`Your access to ${me.organisation?.name ?? "your company"} is suspended. Ask ${me.admin_name || "your company admin"} to restore it.`);
				return;
			}
			if (me.membership_status === "pending" && me.pending_join_request) {
				navigate({ to: "/onboarding/pending" });
				return;
			}
			if (me.membership_status === "pending" && me.regulator_request) {
				await endAuth();
				toast.info("Your agency's access request is waiting for a Beldium operator to approve it.");
				return;
			}
			if (me.membership_status === "none" && me.regulator_request?.status === "rejected") {
				await endAuth();
				toast.error(`Your agency's access request was declined${me.regulator_request.rejection_reason ? `: ${me.regulator_request.rejection_reason}` : "."}`);
				return;
			}
			if (me.dashboard === "regulator" && me.granted_sectors.length && !me.granted_sectors.includes(picked.slug)) {
				await endAuth();
				toast.error(`Your agency has read-only access to ${me.granted_sectors.map((g) => VERTICAL_BY_SLUG[g]?.name ?? g).join(", ")} only.`);
				return;
			}
			const serverRole = me.dashboard === "regulator" || me.dashboard === "partner" ? me.dashboard : null;
			if (serverRole && picked.roles.some((r) => r.id === serverRole)) role = serverRole;
		}
		if (setup && picked.slug === "logistics" && role !== "regulator") {
			if (isLogisticsComplianceFirm(setup)) {
				if (!isSetupApproved(setup)) {
					rememberOnboardingSector("logistics");
					toast.info(setup.stage === "draft" ? `Your registration is ${setup.percent}% complete. Finish and submit it from your dashboard.` : "Your application is with the Beldium verification team. Your workspace opens once it is approved.");
					navigate({ to: LOGISTICS_FIRM_PENDING_HOME });
					return;
				}
				role = LOGISTICS_FIRM_SEAT;
			}
		}
		if (setup && role !== "regulator" && needsComplianceSetup(picked.slug, role)) {
			if (setup.stage !== "complete") {
				rememberOnboardingSector(picked.slug);
				toast.info(setup.stage === "join_pending" ? "Your request to join an organisation is still waiting for its administrator." : setup.stage === "draft" ? `Your registration is ${setup.percent}% complete. Finish and submit it to open your workspace.` : "Finish setting up your organisation to open your workspace.");
				navigate({ to: setup.resumeTo });
				return;
			}
		}
		if (picked.slug === "quality") {
			const capabilities = await fetchQualityCapabilities().catch(() => null);
			if (!capabilities?.role) {
				await endAuth();
				toast.error("This account has no Quality & Control role yet. Ask the Q&C desk to assign one.");
				return;
			}
			role = capabilities.role;
			if (!ON_QC_HOST && role !== "regulator") {
				await endAuth();
				toast.error("This is a laboratory or Q&C account. Sign in on the Quality & Control site.", { action: {
					label: "Open",
					onClick: () => window.location.assign(qcUrl("/signin"))
				} });
				return;
			}
			if (ON_QC_HOST && role === "regulator") {
				await endAuth();
				toast.error("Regulators sign in to Quality & Control oversight on the compliance site.", { action: {
					label: "Open",
					onClick: () => window.location.assign(complianceUrl("/signin"))
				} });
				return;
			}
		}
		startSession(picked.slug, role);
		navigate({ to: homeFor(picked.slug, role) });
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "min-h-screen bg-primary text-primary-foreground",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto grid min-h-screen w-full max-w-[1400px] gap-10 px-6 py-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:py-16",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/",
						className: "flex items-center gap-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BeldiumLogo, { className: "size-10" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "leading-tight",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-display text-base font-semibold",
								children: "Beldium"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-accent/80",
								children: ON_QC_HOST ? "Quality & Control" : ON_WAREHOUSE_HOST ? "Warehouse Operators" : "Compliance Platform"
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "font-display text-4xl leading-tight font-semibold sm:text-5xl",
							children: ON_QC_HOST ? "Sample custody, laboratory testing and material certificates" : ON_WAREHOUSE_HOST ? "Run your warehouse: receiving, custody, inventory and releases" : "Compliance assurance across the minerals value chain"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "max-w-lg text-sm leading-relaxed text-primary-foreground/75",
							children: ON_QC_HOST ? "Accredited laboratories and Q&C professionals take custody of samples, record test results and issue certificates that buyers and regulators can verify." : ON_WAREHOUSE_HOST ? "Mineral warehouses, depots and bonded stores record every lot they receive, where it sits and when it leaves, and keep their accreditation in order with Beldium's compliance partners." : "Beldium verifies operators, interrogates evidence section by section, and issues an independent compliance verification record at every stage, from pit to port."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
						className: "grid max-w-lg grid-cols-3 gap-4 border-t border-primary-foreground/15 pt-6",
						children: [
							SINGLE_SECTOR_SITE ? [ON_QC_HOST ? "Q&C" : "1", "Sector"] : [String(COMPLIANCE_VERTICALS.length), "Compliance sectors"],
							[String(partnerRoleCount), ON_WAREHOUSE_HOST ? "Operator role" : "Partner roles"],
							[stats.data ? stats.data.verified_organisations.toLocaleString() : "-", "Verified organisations"]
						].map(([v, l]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "font-display text-2xl font-semibold text-accent",
							children: v
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "text-xs text-primary-foreground/65",
							children: l
						})] }, l))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "max-w-lg rounded-lg border border-primary-foreground/15 bg-primary-foreground/5 px-4 py-3 text-xs leading-relaxed text-primary-foreground/70",
						children: DISCLAIMER
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rounded-2xl bg-card p-6 text-card-foreground shadow-raised sm:p-8",
				children: picked && mfaToken ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => {
							setMfaToken(null);
							setMfaCode("");
						},
						className: "inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "size-3.5" }), " Back to sign in"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "grid size-10 shrink-0 place-items-center rounded-lg bg-primary text-primary-foreground",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, { className: "size-5" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-xl font-semibold",
							children: "Two-step sign-in"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted-foreground",
							children: picked.name
						})] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-sm text-muted-foreground",
						children: useBackupCode ? "Enter one of the backup codes you saved when you set up your authenticator app. Each works once." : "Open your authenticator app and enter the 6-digit code it shows for Beldium."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						className: "mt-6 space-y-4",
						onSubmit: (e) => {
							e.preventDefault();
							submitMfa();
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "mfa-code",
									children: useBackupCode ? "Backup code" : "Authentication code"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "mfa-code",
									autoFocus: true,
									value: mfaCode,
									autoComplete: "one-time-code",
									inputMode: useBackupCode ? "text" : "numeric",
									maxLength: useBackupCode ? 9 : 6,
									className: "font-mono tracking-[0.35em]",
									placeholder: useBackupCode ? "abcd-2345" : "000000",
									onChange: (e) => setMfaCode(useBackupCode ? e.target.value : e.target.value.replace(/\D/g, ""))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "submit",
								className: "w-full",
								size: "lg",
								disabled: submitting,
								children: submitting ? "Checking…" : "Verify and sign in"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "w-full text-center text-xs font-medium text-brand underline",
								onClick: () => {
									setUseBackupCode((v) => !v);
									setMfaCode("");
								},
								children: useBackupCode ? "Use my authenticator app instead" : "Lost your phone? Use a backup code"
							})
						]
					})
				] }) : picked === null ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-xl font-semibold",
						children: "Sign in to your sector"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-muted-foreground",
						children: "Choose the compliance sector your account belongs to."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-6 grid gap-3 sm:grid-cols-2",
						children: COMPLIANCE_VERTICALS.map((vertical) => {
							const Icon = VERTICAL_ICON[vertical.slug];
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => openSector(vertical),
								className: "group rounded-xl border border-border bg-card p-4 text-left transition-all hover:border-primary hover:shadow-card",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start gap-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "grid size-9 shrink-0 place-items-center rounded-lg bg-primary text-primary-foreground",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-4.5" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0 flex-1",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "font-display text-sm font-semibold",
													children: vertical.name
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "mt-1 text-xs leading-relaxed text-muted-foreground",
													children: vertical.tagline
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "mt-2 text-[11px] text-muted-foreground/80",
													children: [siteRoles(vertical).length, " roles"]
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "mt-0.5 size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" })
									]
								})
							}, vertical.slug);
						})
					}),
					!ON_QC_HOST && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => openSector(GOVERNANCE_VERTICAL),
						className: "group mt-3 w-full rounded-xl border border-dashed border-border bg-card p-4 text-left transition-all hover:border-primary hover:shadow-card",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "grid size-9 shrink-0 place-items-center rounded-lg bg-accent text-accent-foreground",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scale, { className: "size-4.5" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 flex-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-display text-sm font-semibold",
										children: GOVERNANCE_VERTICAL.name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-1 text-xs leading-relaxed text-muted-foreground",
										children: [GOVERNANCE_VERTICAL.tagline, " By invitation."]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "mt-0.5 size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" })
							]
						})
					}),
					!SINGLE_SECTOR_SITE && QC_VERTICAL && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							setPicked(QC_VERTICAL);
							setRoleId("regulator");
						},
						className: "group mt-3 w-full rounded-xl border border-dashed border-border bg-card p-4 text-left transition-all hover:border-primary hover:shadow-card",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "grid size-9 shrink-0 place-items-center rounded-lg bg-accent text-accent-foreground",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlaskConical, { className: "size-4.5" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 flex-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-display text-sm font-semibold",
										children: "Quality & Control oversight"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-xs leading-relaxed text-muted-foreground",
										children: "For regulators and standards bodies above the laboratories. Read only."
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "mt-0.5 size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" })
							]
						})
					}),
					!SINGLE_SECTOR_SITE && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-4 text-center text-xs text-muted-foreground",
						children: [
							"Laboratory or Q&C professional?",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: qcUrl("/signin"),
								className: "font-medium text-brand underline",
								children: "Sign in on the Quality & Control site"
							})
						]
					}),
					!SINGLE_SECTOR_SITE && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-2 text-center text-xs text-muted-foreground",
						children: [
							"Run a warehouse, depot or bonded store?",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: warehouseUrl("/signin"),
								className: "font-medium text-brand underline",
								children: "Sign in on the warehouse operator site"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-7 text-center text-xs text-muted-foreground",
						children: [
							"New to Beldium?",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/onboarding/sector",
								className: "font-medium text-brand underline",
								children: "Create an account"
							})
						]
					})
				] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					!SINGLE_SECTOR_SITE && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => {
							setPicked(null);
							setRoleId(null);
						},
						className: "mb-4 inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "size-3.5" }), " All sectors"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: " font-display text-xl font-semibold",
						children: picked.slug === "quality" && !ON_QC_HOST ? "Quality & Control oversight" : ON_WAREHOUSE_HOST ? "Warehouse operator sign in" : picked.name
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-muted-foreground",
						children: serverRoles ? "Sign in. Your role is the one the Q&C desk assigned to your account." : ON_WAREHOUSE_HOST ? "Sign in with the account you registered for your warehouse." : "Choose the role you hold, then sign in. You can sign out and switch at any time."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: cn("mt-6 space-y-3", serverRoles && "hidden"),
						children: siteRoles(picked).map((role) => {
							const Icon = ROLE_ICON[role.id] ?? ShieldCheck;
							const active = roleId === role.id;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => selectRole(picked, role.id),
								"aria-pressed": active,
								className: cn("group w-full rounded-xl border bg-card p-4 text-left transition-all hover:shadow-card", active ? "border-primary bg-accent/30" : "border-border hover:border-primary/40"),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start gap-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: cn("grid size-10 shrink-0 place-items-center rounded-lg", active ? "bg-primary text-primary-foreground" : "bg-accent text-accent-foreground"),
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-5" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0 flex-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-display text-sm font-semibold",
											children: role.label
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-2 text-xs leading-relaxed text-muted-foreground",
											children: role.blurb
										})]
									})]
								})
							}, role.id);
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-7 grid gap-4 border-t border-border pt-6 sm:grid-cols-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "email",
								children: "Email address"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "email",
								type: "email",
								value: email,
								onChange: (e) => setEmail(e.target.value),
								autoComplete: "email"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "password",
								children: "Password"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PasswordInput, {
								id: "password",
								value: password,
								onChange: (e) => setPassword(e.target.value),
								autoComplete: "current-password"
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 flex flex-wrap items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex items-center gap-2 text-xs text-muted-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
								checked: remember,
								onCheckedChange: (v) => setRemember(Boolean(v))
							}), "Keep me signed in"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/forgot-password",
							search: email.trim() ? { email: email.trim() } : {},
							className: "text-xs font-medium text-brand underline",
							children: "Forgot password?"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						className: "mt-6 w-full",
						size: "lg",
						onClick: () => void submit(),
						disabled: submitting,
						children: submitting ? "Signing in…" : `Sign in to ${ON_WAREHOUSE_HOST ? "your warehouse" : picked.name}`
					}),
					picked.slug === "governance" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-5 text-center text-xs text-muted-foreground",
						children: [
							"No governance seat yet?",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/governance/request-access",
								className: "font-medium text-brand underline",
								children: "Request access"
							})
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-5 text-center text-xs text-muted-foreground",
						children: [
							"New to Beldium?",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/onboarding/sector",
								className: "font-medium text-brand underline",
								children: "Create an account"
							})
						]
					})
				] })
			})]
		})
	});
}
//#endregion
export { SignInPage as component };
