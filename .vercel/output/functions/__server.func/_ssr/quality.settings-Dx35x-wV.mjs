import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as ApiError } from "./client-CU6z9Orn.mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { t as Textarea } from "./textarea-kko37XEX.mjs";
import { a as DialogHeader, i as DialogFooter, n as DialogContent, o as DialogTitle, r as DialogDescription, t as Dialog } from "./dialog-DIo89e4g.mjs";
import { r as useBeldium } from "./store-CTEtNGpf.mjs";
import { t as AppShell } from "./shell-DFL8kWJu.mjs";
import { a as SectionTitle, c as Surface, i as Pill, r as PageHeader, t as EmptyState } from "./ui-DNnJ0tjK.mjs";
import { c as useQualitySettings, r as useChangeSetting, t as ServerPager, u as useSettingChanges } from "./server-pager-Bq065R8D.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/quality.settings-Dx35x-wV.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var READERS = [
	"QC",
	"CEO",
	"TL"
];
function showValue(setting) {
	const { value, unit } = setting;
	if (value === null) return "Not set";
	if (typeof value === "boolean") return value ? "Yes" : "No";
	const text = Array.isArray(value) ? value.join(", ") : typeof value === "object" ? JSON.stringify(value) : String(value);
	return unit ? `${text} ${unit}` : text;
}
/** Turn the typed text into the value the API expects for this setting, or undefined. */
function parseValue(setting, text) {
	const raw = text.trim();
	switch (setting.value_type) {
		case "positive_int": {
			const n = Number(raw);
			return Number.isInteger(n) && n > 0 ? n : void 0;
		}
		case "positive_int_list": {
			const parts = raw.split(",").map((part) => Number(part.trim()));
			return parts.length && parts.every((n) => Number.isInteger(n) && n > 0) ? parts : void 0;
		}
		case "boolean": return raw === "yes" ? true : raw === "no" ? false : void 0;
		case "text": return raw || void 0;
		case "text_list": {
			const parts = raw.split(",").map((part) => part.trim()).filter(Boolean);
			return parts.length ? parts : void 0;
		}
		case "json": try {
			const parsed = JSON.parse(raw);
			return parsed && typeof parsed === "object" ? parsed : void 0;
		} catch {
			return;
		}
	}
}
function SettingsPage() {
	const { roleCodes } = useBeldium();
	const allowed = roleCodes.some((code) => READERS.includes(code));
	const canChange = roleCodes.includes("QC");
	const settings = useQualitySettings(allowed);
	const [history, setHistory] = import_react.useState(null);
	const [editing, setEditing] = import_react.useState(null);
	if (!allowed) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Surface, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { title: "Your role does not read rule settings" }) });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			eyebrow: "Rules",
			title: "Rule settings",
			description: "Every Q&C rule value lives here with an effective date and a change history. A value is never edited: a change is a new entry that takes effect on its date and starts a new rule version, and every decision stores the version it used.",
			actions: settings.data ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Pill, {
				tone: "navy",
				children: ["Rule version ", settings.data.rule_version]
			}) : null
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Surface, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
			title: "Settings",
			hint: "Not set means Q&C has not given the value yet. Any check that needs it refuses to run."
		}), settings.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { title: "Loading…" }) : settings.isError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { title: settings.error instanceof ApiError ? settings.error.message : "Settings could not be loaded." }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "divide-y divide-border",
			children: settings.data.results.map((setting) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-start justify-between gap-3 px-6 py-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-semibold text-navy",
									children: setting.label
								}),
								setting.is_placeholder ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
									tone: "warning",
									children: "Not set"
								}) : null,
								setting.pending_change ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
									tone: "info",
									children: "Change waiting"
								}) : null
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 text-xs text-muted-foreground",
							children: [
								showValue(setting),
								" · decided by ",
								setting.owner,
								setting.effective_from ? ` · since ${new Date(setting.effective_from).toLocaleDateString()}` : ""
							]
						}),
						setting.pending_change ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 text-xs text-muted-foreground",
							children: [
								"Next: ",
								showValue({
									value: setting.pending_change.value,
									unit: setting.unit
								}),
								" ",
								"from ",
								new Date(setting.pending_change.effective_from).toLocaleString()
							]
						}) : null,
						setting.note ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-xs text-muted-foreground",
							children: setting.note
						}) : null
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "sm",
						variant: "outline",
						onClick: () => setHistory(setting),
						children: "History"
					}), canChange ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "sm",
						onClick: () => setEditing(setting),
						disabled: Boolean(setting.pending_change),
						children: "Change"
					}) : null]
				})]
			}, setting.setting_key))
		})] }),
		history ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HistoryDialog, {
			setting: history,
			onClose: () => setHistory(null)
		}) : null,
		editing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChangeDialog, {
			setting: editing,
			onClose: () => setEditing(null)
		}) : null
	] });
}
function HistoryDialog({ setting, onClose }) {
	const [page, setPage] = import_react.useState(1);
	const changes = useSettingChanges(setting.setting_key, page);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open: true,
		onOpenChange: (open) => !open && onClose(),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "max-w-2xl",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: setting.label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: "Every value this setting has had, newest first." })] }), changes.data ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "max-h-[60vh] divide-y divide-border overflow-auto",
				children: [changes.data.results.map((change) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "py-3 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "font-medium text-navy",
						children: [
							showValue({
								value: change.new_value,
								unit: change.unit
							}),
							" · version",
							" ",
							change.rule_version
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-muted-foreground",
						children: [
							"From ",
							new Date(change.effective_from).toLocaleString(),
							" ·",
							" ",
							change.changed_by_name || "Seeded",
							" · ",
							change.reason
						]
					})]
				}, change.id)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ServerPager, {
					page,
					count: changes.data.count,
					hasNext: Boolean(changes.data.next),
					onPage: setPage
				})]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { title: changes.isError ? "History could not be loaded." : "Loading…" })]
		})
	});
}
function hint(setting) {
	switch (setting.value_type) {
		case "positive_int": return "A whole number above zero.";
		case "positive_int_list": return "Whole numbers separated by commas, for example 90, 60, 30.";
		case "boolean": return "Type yes or no.";
		case "text": return "Text.";
		case "text_list": return "Items separated by commas.";
		case "json": return "A JSON object or list, as agreed with Q&C.";
	}
}
function ChangeDialog({ setting, onClose }) {
	const change = useChangeSetting();
	const [text, setText] = import_react.useState("");
	const [when, setWhen] = import_react.useState(() => {
		const soon = new Date(Date.now() + 3e5);
		soon.setSeconds(0, 0);
		return (/* @__PURE__ */ new Date(soon.getTime() - soon.getTimezoneOffset() * 6e4)).toISOString().slice(0, 16);
	});
	const [reason, setReason] = import_react.useState("");
	const value = parseValue(setting, text);
	const submit = async () => {
		if (value === void 0 || !reason.trim() || !when) return;
		try {
			await change.mutateAsync({
				key: setting.setting_key,
				value,
				effective_from: new Date(when).toISOString(),
				reason: reason.trim()
			});
			toast.success("Change recorded. It takes effect on its date.");
			onClose();
		} catch (error) {
			toast.error(error instanceof ApiError ? error.message : "The change was not saved.");
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open: true,
		onOpenChange: (open) => !open && onClose(),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, { children: ["Change ", setting.label.toLowerCase()] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogDescription, { children: [
				"Now: ",
				showValue(setting),
				". The new value takes effect on the date you set and starts a new rule version."
			] })] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "setting-value",
								children: "New value"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "setting-value",
								value: text,
								onChange: (e) => setText(e.target.value)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: value === void 0 && text ? "text-xs text-destructive" : "text-xs text-muted-foreground",
								children: hint(setting)
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "setting-when",
							children: "Takes effect"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "setting-when",
							type: "datetime-local",
							value: when,
							onChange: (e) => setWhen(e.target.value)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "setting-reason",
							children: "Reason"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
							id: "setting-reason",
							value: reason,
							onChange: (e) => setReason(e.target.value)
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "outline",
				onClick: onClose,
				children: "Cancel"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				onClick: () => void submit(),
				disabled: change.isPending || value === void 0 || !reason.trim() || !when,
				children: change.isPending ? "Saving…" : "Record change"
			})] })
		] })
	});
}
var SplitComponent = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsPage, {}) });
//#endregion
export { SplitComponent as component };
