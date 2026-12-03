import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { a as apiFetchBlob, t as ApiError } from "./client-CU6z9Orn.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { C as ShieldCheck, Gt as Download, P as RotateCcw, _t as History, ct as Link2, in as CircleCheck, kt as FileUp, st as LoaderCircle } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { r as useApp } from "./store-CYv43-VL.mjs";
import { t as logisticsDocumentCatalogue } from "./logistics-Cwdegqg-.mjs";
import { c as Pill, i as DocStatusBadge } from "./AppShell-Bs0XCgDv.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/conditions-BSgh2fuD.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/**
* One approval condition with its own evidence and review area (LC-01).
*
* The applicant uploads against the condition; the officer accepts or
* rejects that evidence and then resolves the condition as a separate,
* explicit step. Evidence shown here is the same record as in the document
* register, never a copy.
*/
var describeError = (err) => err instanceof ApiError || err instanceof Error ? err.message : "Please try again.";
var STATUS = {
	open: ["warning", "Awaiting evidence"],
	under_review: ["info", "Evidence under review"],
	evidence_accepted: ["success", "Evidence accepted"],
	evidence_rejected: ["danger", "Resubmission requested"],
	resolved: ["success", "Resolved"]
};
function documentTypeTitle(type) {
	if (!type) return "";
	return logisticsDocumentCatalogue.find((d) => d.type === type)?.title ?? type;
}
function ConditionStatusPill({ condition }) {
	const [tone, label] = STATUS[condition.status ?? (condition.cleared ? "resolved" : "open")];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
		tone,
		children: label
	});
}
async function openProtected(doc) {
	if (!doc.downloadUrl) return;
	try {
		const blob = await apiFetchBlob(doc.downloadUrl);
		const url = URL.createObjectURL(blob);
		const a = document.createElement("a");
		a.href = url;
		a.download = doc.originalName || doc.name;
		a.click();
		setTimeout(() => URL.revokeObjectURL(url), 3e4);
	} catch (err) {
		toast.error("The file could not be downloaded", { description: describeError(err) });
	}
}
var field = "rounded-lg border border-input bg-white px-3 py-2 text-xs outline-none focus:border-[var(--link)] focus:ring-2 focus:ring-[var(--link)]/20";
var button = "inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold disabled:opacity-40";
function EvidenceRow({ doc, resolvedVersion }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
		className: "flex flex-wrap items-center gap-2 px-3 py-2 text-xs",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-medium text-[var(--brand)]",
				children: doc.name
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "text-muted-foreground",
				children: [
					"v",
					doc.version ?? 1,
					" · ",
					doc.uploadedAt
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DocStatusBadge, { status: doc.status }),
			doc.isCurrent === false ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
				tone: "neutral",
				children: "Superseded"
			}) : null,
			resolvedVersion && resolvedVersion === doc.version ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
				tone: "success",
				children: "Resolved on this version"
			}) : null,
			doc.downloadUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => void openProtected(doc),
				className: "ml-auto inline-flex items-center gap-1 text-[var(--link)] hover:underline",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-3.5 w-3.5" }), " Download"]
			}) : null,
			doc.reviewNotes ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "w-full text-muted-foreground",
				children: ["Review note: ", doc.reviewNotes]
			}) : null
		]
	});
}
/** Officer: accept or reject the current evidence, link stray evidence, resolve. */
function ReviewerActions({ company, condition }) {
	const { reviewDocument, resolveCondition, linkConditionEvidence, canReview } = useApp();
	const [notes, setNotes] = import_react.useState("");
	const [linkId, setLinkId] = import_react.useState("");
	const [busy, setBusy] = import_react.useState(null);
	const current = (condition.evidence ?? []).filter((d) => d.isCurrent !== false);
	const pending = current.filter((d) => d.status === "pending");
	const status = condition.status ?? "open";
	const openIds = new Set((company.conditions ?? []).filter((c) => !c.cleared).map((c) => c.id));
	const linkable = company.documents.filter((d) => d.isCurrent !== false && d.conditionId !== condition.id && !(d.conditionId && openIds.has(d.conditionId)));
	const preferred = linkable.filter((d) => condition.requestedType && d.documentType === condition.requestedType);
	const run = async (key, action, done) => {
		if (!notes.trim() && key !== "link") {
			toast.error("Add a review note first.");
			return;
		}
		setBusy(key);
		try {
			await action();
			toast.success(done);
			setNotes("");
			setLinkId("");
		} catch (err) {
			toast.error("That was not recorded", { description: describeError(err) });
		} finally {
			setBusy(null);
		}
	};
	if (!canReview) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-3 space-y-3 border-t border-border pt-3",
		children: [current.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-center gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
				value: linkId,
				onChange: (e) => setLinkId(e.target.value),
				"aria-label": "Document already in the register",
				className: cn(field, "min-w-0 flex-1"),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
					value: "",
					children: "Link a document already in the register…"
				}), [...preferred, ...linkable.filter((d) => !preferred.includes(d))].map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
					value: d.id,
					children: [
						d.name,
						" · v",
						d.version ?? 1,
						" · ",
						d.uploadedAt
					]
				}, d.id))]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				disabled: !linkId || busy !== null,
				onClick: () => void run("link", () => linkConditionEvidence(condition.id, linkId), "Document linked to the condition"),
				className: cn(button, "border border-border text-[var(--brand)]"),
				children: [busy === "link" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-3.5 w-3.5 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link2, { className: "h-3.5 w-3.5" }), "Link as evidence"]
			})]
		}) : null, status !== "open" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
			rows: 2,
			value: notes,
			onChange: (e) => setNotes(e.target.value),
			placeholder: status === "evidence_accepted" ? "Resolution note (required): why this condition is now satisfied" : "Review note (required)",
			className: cn(field, "w-full")
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap gap-2",
			children: [pending.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				disabled: busy !== null,
				onClick: () => void run("accept", async () => {
					for (const doc of pending) await reviewDocument(doc.id, "verified", notes.trim());
				}, "Evidence accepted. Resolve the condition when you are satisfied."),
				className: cn(button, "bg-[var(--success)] text-[var(--success-foreground)]"),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-3.5 w-3.5" }), " Accept evidence"]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				disabled: busy !== null,
				onClick: () => void run("reject", async () => {
					for (const doc of pending) await reviewDocument(doc.id, "rejected", notes.trim());
				}, "Resubmission requested"),
				className: cn(button, "bg-[var(--danger)] text-white"),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "h-3.5 w-3.5" }), " Request resubmission"]
			})] }) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				disabled: status !== "evidence_accepted" || busy !== null,
				title: status === "evidence_accepted" ? void 0 : "Accept the evidence for this condition first",
				onClick: () => void run("resolve", () => resolveCondition(condition.id, notes.trim()), `${condition.title}: resolved`),
				className: cn(button, "bg-[var(--brand)] text-white"),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-3.5 w-3.5" }), busy === "resolve" ? "Resolving…" : "Mark as resolved"]
			})]
		})] }) : null]
	});
}
/** Applicant: upload the replacement evidence against this condition. */
function ApplicantUpload({ condition }) {
	const { submitConditionEvidence } = useApp();
	const requested = documentTypeTitle(condition.requestedType);
	const [title, setTitle] = import_react.useState(requested || condition.evidence?.find((d) => d.isCurrent !== false)?.name || "");
	const [file, setFile] = import_react.useState(null);
	const [busy, setBusy] = import_react.useState(false);
	const inputRef = import_react.useRef(null);
	const [chosenType, setChosenType] = import_react.useState(condition.evidence?.find((d) => d.isCurrent !== false)?.documentType ?? "");
	const otherType = `condition_evidence:${condition.id}`;
	const documentType = condition.requestedType || chosenType;
	const domain = condition.requestedType ? void 0 : logisticsDocumentCatalogue.find((d) => d.type === chosenType)?.domain ?? "operational";
	const submit = async () => {
		if (!file) {
			toast.error("Choose the file to upload.");
			return;
		}
		if (!documentType) {
			toast.error("Say which document you are uploading.");
			return;
		}
		if (!title.trim()) {
			toast.error("Give the document a title.");
			return;
		}
		setBusy(true);
		try {
			await submitConditionEvidence(condition.id, {
				title: title.trim(),
				file,
				documentType,
				...domain ? { domain } : {}
			});
			toast.success("Evidence submitted. A compliance officer will review it.");
			setFile(null);
			if (inputRef.current) inputRef.current.value = "";
		} catch (err) {
			toast.error("The evidence was not uploaded", { description: describeError(err) });
		} finally {
			setBusy(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-3 grid gap-2 border-t border-border pt-3 sm:grid-cols-[1fr_1fr_auto]",
		children: [
			condition.requestedType ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
				value: chosenType,
				onChange: (e) => {
					setChosenType(e.target.value);
					const known = logisticsDocumentCatalogue.find((d) => d.type === e.target.value);
					if (known && !title.trim()) setTitle(known.title);
				},
				"aria-label": "Which document this is",
				className: cn(field, "sm:col-span-3"),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: "",
						children: "Which document are you uploading?"
					}),
					logisticsDocumentCatalogue.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: d.type,
						children: d.title
					}, d.type)),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: otherType,
						children: "Another document"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				value: title,
				onChange: (e) => setTitle(e.target.value),
				placeholder: "Document title",
				"aria-label": "Document title",
				className: field
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				ref: inputRef,
				type: "file",
				accept: ".pdf,.jpg,.jpeg,.png",
				"aria-label": "Evidence file",
				onChange: (e) => setFile(e.target.files?.[0] ?? null),
				className: cn(field, "py-1.5")
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				disabled: busy,
				onClick: () => void submit(),
				className: cn(button, "justify-center bg-[var(--brand)] text-white"),
				children: [busy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-3.5 w-3.5 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileUp, { className: "h-3.5 w-3.5" }), "Submit evidence"]
			})
		]
	});
}
function ConditionCard({ company, condition, mode }) {
	const [showHistory, setShowHistory] = import_react.useState(false);
	const evidence = condition.evidence ?? [];
	const current = evidence.filter((d) => d.isCurrent !== false);
	const status = condition.status ?? "open";
	const canUpload = mode === "applicant" && status !== "resolved" && status !== "evidence_accepted";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "rounded-lg border border-border bg-card p-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-start gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0 flex-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-sm font-semibold text-[var(--brand)]",
						children: condition.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-0.5 text-xs text-muted-foreground",
						children: condition.description
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConditionStatusPill, { condition })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
				className: "mt-2 grid gap-x-4 gap-y-1 text-xs sm:grid-cols-2",
				children: [
					condition.requestedType ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "inline text-muted-foreground",
						children: "Requested document: "
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
						className: "inline text-[var(--brand)]",
						children: documentTypeTitle(condition.requestedType)
					})] }) : null,
					condition.section ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "inline text-muted-foreground",
						children: "Compliance section: "
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
						className: "inline text-[var(--brand)]",
						children: condition.section
					})] }) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "inline text-muted-foreground",
						children: "Due: "
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
						className: cn("inline", condition.overdue ? "text-[var(--danger)]" : "text-[var(--brand)]"),
						children: [condition.due, condition.overdue ? " (overdue)" : ""]
					})] }),
					condition.scope ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "inline text-muted-foreground",
						children: "Service restricted: "
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
						className: "inline text-[var(--brand)]",
						children: condition.scope
					})] }) : null
				]
			}),
			condition.instructions ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 rounded-md bg-[var(--brand-soft)] px-3 py-2 text-xs text-[var(--brand)]",
				children: condition.instructions
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mb-1 text-xs font-medium text-[var(--brand)]",
					children: "Evidence"
				}), current.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-muted-foreground",
					children: mode === "applicant" ? "Nothing submitted against this condition yet." : "No evidence linked yet. The applicant uploads it here, or link a document that is already in the register."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "divide-y divide-border rounded-md border border-border",
					children: current.map((doc) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EvidenceRow, {
						doc,
						resolvedVersion: condition.resolvedVersion
					}, doc.id))
				})]
			}),
			status === "resolved" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-3 rounded-md bg-[var(--success)]/10 px-3 py-2 text-xs text-[var(--brand)]",
				children: [
					"Resolved ",
					condition.resolvedAt,
					condition.resolvedBy ? ` by ${condition.resolvedBy}` : "",
					condition.resolvedVersion ? ` on evidence v${condition.resolvedVersion}` : "",
					condition.resolutionNotes ? `: ${condition.resolutionNotes}` : ""
				]
			}) : null,
			mode === "reviewer" && status !== "resolved" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReviewerActions, {
				company,
				condition
			}) : null,
			canUpload ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ApplicantUpload, { condition }) : null,
			mode === "applicant" && status === "evidence_accepted" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-xs text-muted-foreground",
				children: "Your evidence was accepted. The compliance officer will now resolve this condition."
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => setShowHistory((v) => !v),
				className: "mt-3 inline-flex items-center gap-1 text-xs text-[var(--link)] hover:underline",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(History, { className: "h-3.5 w-3.5" }),
					" ",
					showHistory ? "Hide history" : "History"
				]
			}),
			showHistory ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
				className: "mt-2 space-y-1 border-l border-border pl-3 text-xs text-muted-foreground",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
						"Condition set",
						condition.createdAt ? ` ${condition.createdAt}` : "",
						", due ",
						condition.due
					] }),
					[...evidence].reverse().map((doc) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
						"v",
						doc.version ?? 1,
						" submitted ",
						doc.uploadedAt,
						": ",
						doc.name,
						doc.reviewedAt ? ` · ${doc.status === "verified" ? "accepted" : doc.status} ${doc.reviewedAt}` : " · awaiting review",
						doc.reviewNotes ? ` (${doc.reviewNotes})` : ""
					] }, doc.id)),
					condition.resolvedAt ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
						"Resolved ",
						condition.resolvedAt,
						condition.resolvedBy ? ` by ${condition.resolvedBy}` : "",
						condition.resolutionNotes ? `: ${condition.resolutionNotes}` : ""
					] }) : null
				]
			}) : null
		]
	});
}
function ConditionList({ company, mode, emptyText }) {
	const conditions = company.conditions ?? [];
	if (conditions.length === 0) return emptyText ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "text-xs text-muted-foreground",
		children: emptyText
	}) : null;
	const ordered = [...conditions].sort((a, b) => Number(a.cleared) - Number(b.cleared));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "space-y-3",
		children: ordered.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConditionCard, {
			company,
			condition: c,
			mode
		}, c.id))
	});
}
//#endregion
export { ConditionList as t };
