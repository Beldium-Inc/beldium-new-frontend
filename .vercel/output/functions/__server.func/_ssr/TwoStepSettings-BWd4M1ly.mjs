import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as ApiError } from "./client-CU6z9Orn.mjs";
import { a as useQueryClient, n as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { E as startMfaSetup, a as disableMfa, b as regenerateBackupCodes, s as fetchMfaStatus, t as confirmMfaSetup, y as queryKeys } from "./queries-DekPZGz_.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { C as ShieldCheck, Gt as Download, Kt as Copy, pt as KeyRound } from "../_libs/lucide-react.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { t as PasswordInput } from "./password-input-CLrpMJyv.mjs";
import { t as require_lib } from "../_libs/qrcode.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/TwoStepSettings-BWd4M1ly.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var import_lib = /* @__PURE__ */ __toESM(require_lib());
function StatusChip({ tone, children }) {
	const cls = {
		success: "border-success/60 bg-success/30 text-success-foreground",
		warning: "border-warning/60 bg-warning/25 text-warning-foreground",
		neutral: "border-border bg-muted text-muted-foreground"
	}[tone];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("inline-flex rounded-full border px-2.5 py-0.5 text-xs font-medium", cls),
		children
	});
}
var MFA_KEY = ["auth", "mfa"];
function errorText(cause, fallback) {
	return cause instanceof ApiError ? cause.message : fallback;
}
function digitsOnly(value) {
	return value.replace(/\D/g, "").slice(0, 6);
}
function CodeInput({ id, value, onChange, label = "6-digit code from the app" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-1.5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
			htmlFor: id,
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
			id,
			value,
			inputMode: "numeric",
			autoComplete: "one-time-code",
			maxLength: 6,
			className: "w-40 font-mono tracking-[0.35em]",
			placeholder: "000000",
			onChange: (e) => onChange(digitsOnly(e.target.value))
		})]
	});
}
function TwoStepSettings({ email }) {
	const queryClient = useQueryClient();
	const status = useQuery({
		queryKey: MFA_KEY,
		queryFn: fetchMfaStatus
	});
	const [pairing, setPairing] = (0, import_react.useState)(null);
	const [backupCodes, setBackupCodes] = (0, import_react.useState)(null);
	const refresh = () => {
		queryClient.invalidateQueries({ queryKey: MFA_KEY });
		queryClient.invalidateQueries({ queryKey: queryKeys.currentUser });
	};
	const start = useMutation({
		mutationFn: startMfaSetup,
		onSuccess: setPairing,
		onError: (cause) => toast.error(errorText(cause, "Could not start setup."))
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "rounded-lg border border-border bg-card p-5 shadow-sm",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-start justify-between gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-sm font-semibold",
				children: "Two-step sign-in"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-muted-foreground",
				children: "After your password, sign-in asks for a code from an authenticator app on your phone, so a stolen password alone cannot get into your account."
			})] }), status.data ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusChip, {
				tone: status.data.enabled ? "success" : "neutral",
				children: status.data.enabled ? "On" : "Off"
			}) : null]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-4",
			children: backupCodes ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackupCodes, {
				codes: backupCodes,
				email,
				onDone: () => setBackupCodes(null)
			}) : status.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted-foreground",
				children: "Loading…"
			}) : status.isError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-destructive",
				children: "Could not load your two-step sign-in settings."
			}) : status.data.enabled ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Enabled, {
				confirmedAt: status.data.confirmed_at,
				remaining: status.data.backup_codes_remaining,
				onNewCodes: (codes) => {
					setBackupCodes(codes);
					refresh();
				},
				onDisabled: refresh
			}) : pairing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pairing, {
				pairing,
				onCancel: () => setPairing(null),
				onConfirmed: (codes) => {
					setPairing(null);
					setBackupCodes(codes);
					refresh();
				}
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				size: "sm",
				disabled: start.isPending,
				onClick: () => start.mutate(),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "mr-1.5 h-4 w-4" }), start.isPending ? "Starting…" : "Set up authenticator app"]
			})
		})]
	});
}
function Pairing({ pairing, onCancel, onConfirmed }) {
	const [qr, setQr] = (0, import_react.useState)(null);
	const [code, setCode] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	const confirm = useMutation({
		mutationFn: () => confirmMfaSetup(code),
		onSuccess: (data) => {
			toast.success("Two-step sign-in is on");
			onConfirmed(data.backup_codes);
		},
		onError: (cause) => setError(errorText(cause, "That code could not be checked."))
	});
	(0, import_react.useEffect)(() => {
		let live = true;
		import_lib.toDataURL(pairing.otpauth_url, {
			margin: 1,
			width: 192
		}).then((url) => live && setQr(url)).catch(() => live && setQr(null));
		return () => {
			live = false;
		};
	}, [pairing.otpauth_url]);
	const grouped = pairing.secret.match(/.{1,4}/g)?.join(" ") ?? pairing.secret;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
				className: "list-decimal space-y-1 pl-5 text-sm text-muted-foreground",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Install an authenticator app, such as Google Authenticator, Microsoft Authenticator or Authy." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "In the app, add an account and scan this QR code." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Type the 6-digit code the app shows for Beldium." })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-start gap-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex h-[200px] w-[200px] items-center justify-center rounded-md border border-border bg-white p-1",
					children: qr ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: qr,
						alt: "QR code to add Beldium to your authenticator app",
						width: 192,
						height: 192
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs text-muted-foreground",
						children: "Making QR code…"
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0 flex-1 space-y-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground",
							children: "Can't scan it? Enter this key in the app instead:"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
								className: "rounded-md border border-border bg-muted px-3 py-1.5 font-mono text-sm",
								children: grouped
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								variant: "ghost",
								"aria-label": "Copy setup key",
								onClick: () => navigator.clipboard.writeText(pairing.secret).then(() => toast.success("Key copied")).catch(() => toast.error("Copy failed; select and copy it instead")),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-4 w-4" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground",
							children: "Time-based, 6 digits, every 30 seconds."
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "flex flex-wrap items-end gap-3",
				onSubmit: (e) => {
					e.preventDefault();
					setError("");
					if (code.length !== 6) return setError("Enter the 6-digit code from the app.");
					confirm.mutate();
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeInput, {
						id: "mfa-setup-code",
						value: code,
						onChange: setCode
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "submit",
						disabled: confirm.isPending,
						children: confirm.isPending ? "Checking…" : "Turn on"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						variant: "ghost",
						onClick: onCancel,
						children: "Cancel"
					})
				]
			}),
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-destructive",
				children: error
			}) : null
		]
	});
}
function BackupCodes({ codes, email, onDone }) {
	const text = [
		"Beldium backup codes",
		`Account: ${email}`,
		"Each code works once. Use one if you lose access to your authenticator app.",
		"",
		...codes
	].join("\n");
	const download = () => {
		const url = URL.createObjectURL(new Blob([text], { type: "text/plain" }));
		const link = document.createElement("a");
		link.href = url;
		link.download = "beldium-backup-codes.txt";
		link.click();
		URL.revokeObjectURL(url);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start gap-2.5 rounded-md border border-warning/40 bg-warning/10 px-4 py-3 text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, { className: "mt-0.5 h-4 w-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Save these backup codes somewhere safe. Each one signs you in once if you lose your phone. They will not be shown again." })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "grid grid-cols-2 gap-2 rounded-md border border-border bg-muted/50 p-4 font-mono text-sm sm:max-w-sm",
				children: codes.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: c }, c))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						size: "sm",
						variant: "outline",
						onClick: () => navigator.clipboard.writeText(codes.join("\n")).then(() => toast.success("Backup codes copied")).catch(() => toast.error("Copy failed; select and copy them instead")),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "mr-1.5 h-4 w-4" }), " Copy"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						size: "sm",
						variant: "outline",
						onClick: download,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "mr-1.5 h-4 w-4" }), " Download"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "sm",
						onClick: onDone,
						children: "I have saved them"
					})
				]
			})
		]
	});
}
function Enabled({ confirmedAt, remaining, onNewCodes, onDisabled }) {
	const [mode, setMode] = (0, import_react.useState)("idle");
	const [code, setCode] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	const reset = () => {
		setMode("idle");
		setCode("");
		setPassword("");
		setError("");
	};
	const newCodes = useMutation({
		mutationFn: () => regenerateBackupCodes(code),
		onSuccess: (data) => {
			reset();
			onNewCodes(data.backup_codes);
		},
		onError: (cause) => setError(errorText(cause, "That code could not be checked."))
	});
	const disable = useMutation({
		mutationFn: () => disableMfa({
			password,
			code
		}),
		onSuccess: () => {
			reset();
			toast.success("Two-step sign-in is off");
			onDisabled();
		},
		onError: (cause) => setError(errorText(cause, "Could not turn it off."))
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
			className: "space-y-2 text-sm",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
					className: "text-muted-foreground",
					children: "On since"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
					className: "text-card-foreground",
					children: confirmedAt ? new Date(confirmedAt).toLocaleDateString() : "-"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
					className: "text-muted-foreground",
					children: "Backup codes left"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusChip, {
					tone: remaining > 2 ? "neutral" : "warning",
					children: String(remaining)
				}) })]
			})]
		}), mode === "idle" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				size: "sm",
				variant: "outline",
				onClick: () => setMode("codes"),
				children: "New backup codes"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				size: "sm",
				variant: "ghost",
				onClick: () => setMode("disable"),
				children: "Turn off"
			})]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			className: "space-y-3 rounded-md border border-border p-4",
			onSubmit: (e) => {
				e.preventDefault();
				setError("");
				if (code.length !== 6) return setError("Enter the 6-digit code from your authenticator app.");
				if (mode === "disable") {
					if (!password) return setError("Enter your password.");
					disable.mutate();
				} else newCodes.mutate();
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground",
					children: mode === "disable" ? "Confirm with your password and a code from the app. Sign-in will only ask for your password afterwards." : "Your current backup codes stop working and you get ten new ones."
				}),
				mode === "disable" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-xs space-y-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "mfa-password",
						children: "Password"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PasswordInput, {
						id: "mfa-password",
						value: password,
						autoComplete: "current-password",
						onChange: (e) => setPassword(e.target.value)
					})]
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeInput, {
					id: "mfa-manage-code",
					value: code,
					onChange: setCode
				}),
				error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-destructive",
					children: error
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "submit",
						size: "sm",
						variant: mode === "disable" ? "destructive" : "default",
						disabled: disable.isPending || newCodes.isPending,
						children: mode === "disable" ? "Turn off two-step sign-in" : "Make new codes"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						size: "sm",
						variant: "ghost",
						onClick: reset,
						children: "Cancel"
					})]
				})
			]
		})]
	});
}
/**
* The setup flow on its own, for the signup verification step: start, scan,
* confirm, save the backup codes. Calls `onDone` once the codes are saved.
*/
function AuthenticatorSetup({ email, onDone }) {
	const queryClient = useQueryClient();
	const [pairing, setPairing] = (0, import_react.useState)(null);
	const [backupCodes, setBackupCodes] = (0, import_react.useState)(null);
	const start = useMutation({
		mutationFn: startMfaSetup,
		onSuccess: setPairing,
		onError: (cause) => toast.error(errorText(cause, "Could not start setup."))
	});
	if (backupCodes) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackupCodes, {
		codes: backupCodes,
		email,
		onDone: () => {
			setBackupCodes(null);
			queryClient.invalidateQueries({ queryKey: MFA_KEY });
			queryClient.invalidateQueries({ queryKey: queryKeys.currentUser });
			onDone();
		}
	});
	if (pairing) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pairing, {
		pairing,
		onCancel: () => setPairing(null),
		onConfirmed: (codes) => {
			setPairing(null);
			setBackupCodes(codes);
		}
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
		size: "sm",
		disabled: start.isPending,
		onClick: () => start.mutate(),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "mr-1.5 h-4 w-4" }), start.isPending ? "Starting…" : "Set up authenticator app"]
	});
}
//#endregion
export { TwoStepSettings as n, AuthenticatorSetup as t };
