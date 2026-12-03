import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { At as FileText, Gt as Download } from "../_libs/lucide-react.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { h as downloadGovernanceReport, m as downloadGovernanceDocument } from "./governance-dZkCN9Oi.mjs";
import { P as useGovernanceDocuments, R as useGovernanceMe, W as useGovernanceReports, a as PageHeader, c as StatusBadge, i as Loading, j as useGovernanceCan, l as errorMessage, m as selectClass, n as Field, nt as useUploadGovernanceDocument, o as Panel, r as LoadError, t as DataTable, u as formatDate } from "./ui-ndn5eUQo.mjs";
import { a as DialogHeader, n as DialogContent, o as DialogTitle, r as DialogDescription, t as Dialog } from "./dialog-DIo89e4g.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/governance.documents-D3Pom464.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var TYPES = [
	{
		value: "policy",
		label: "Governance policy"
	},
	{
		value: "assessment",
		label: "Regulatory assessment"
	},
	{
		value: "risk_report",
		label: "Risk report"
	},
	{
		value: "compliance_report",
		label: "Compliance report"
	},
	{
		value: "audit_finding",
		label: "Audit finding"
	},
	{
		value: "correspondence",
		label: "Correspondence"
	},
	{
		value: "evidence",
		label: "Supporting evidence"
	},
	{
		value: "other",
		label: "Other"
	}
];
var sizeLabel = (bytes) => bytes > 1048576 ? `${(bytes / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`;
function Documents() {
	const documents = useGovernanceDocuments();
	const reports = useGovernanceReports();
	const canAuthor = useGovernanceCan("author");
	const canReport = useGovernanceCan("report");
	const [uploading, setUploading] = (0, import_react.useState)(false);
	const [busy, setBusy] = (0, import_react.useState)(null);
	const report = async (kind, output) => {
		setBusy(`${kind}-${output}`);
		try {
			await downloadGovernanceReport(kind, output);
		} catch (e) {
			toast.error(errorMessage(e));
		} finally {
			setBusy(null);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Documents & Reports",
			desc: "Documents are filed once and never edited; a correction is a new upload. You only see documents at or below your classification.",
			actions: canAuthor && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				onClick: () => setUploading(true),
				children: "Upload document"
			})
		}),
		canReport && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
			title: "Generate report",
			className: "mb-6",
			children: [reports.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Loading, {}) : reports.error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadError, { error: reports.error }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-2 sm:grid-cols-2 lg:grid-cols-4",
				children: reports.data.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-2 rounded-lg border p-3 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: r.label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex gap-1",
						children: r.formats.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							disabled: busy !== null,
							onClick: () => void report(r.kind, f),
							className: "rounded border px-1.5 py-0.5 text-[10px] text-muted-foreground uppercase hover:border-primary hover:text-primary disabled:opacity-50",
							children: busy === `${r.kind}-${f}` ? "…" : f
						}, f))
					})]
				}, r.kind))
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-xs text-muted-foreground",
				children: "Compiled from the live register at download time. Each download is recorded in the audit trail."
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
			title: "Repository",
			children: documents.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Loading, {}) : documents.error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadError, { error: documents.error }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
				cols: [
					"Document",
					"Type",
					"Uploaded by",
					"Date",
					"Size",
					"Classification",
					""
				],
				empty: "No documents filed yet.",
				rows: documents.data.map((d) => [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "flex items-center gap-2 font-medium",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-4 w-4 shrink-0 text-muted-foreground" }), d.name]
					}),
					TYPES.find((t) => t.value === d.document_type)?.label ?? d.document_type,
					d.uploaded_by.name,
					formatDate(d.created_at),
					sizeLabel(d.size),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { value: d.classification }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "icon",
						variant: "ghost",
						"aria-label": `Download ${d.name}`,
						onClick: () => downloadGovernanceDocument(d).catch((e) => toast.error(errorMessage(e))),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {})
					})
				])
			})
		}),
		uploading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UploadDialog, { onClose: () => setUploading(false) })
	] });
}
function UploadDialog({ onClose }) {
	const upload = useUploadGovernanceDocument();
	const allowed = useGovernanceMe().data?.classifications ?? ["internal"];
	const [name, setName] = (0, import_react.useState)("");
	const [type, setType] = (0, import_react.useState)("other");
	const [classification, setClassification] = (0, import_react.useState)("internal");
	const [file, setFile] = (0, import_react.useState)(null);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open: true,
		onOpenChange: (v) => !v && onClose(),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "w-[calc(100%_-_2rem)] sm:max-w-lg",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Upload document" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: "PDF, Word, Excel, CSV, JPEG or PNG, up to 20 MB." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "space-y-3",
				onSubmit: (e) => {
					e.preventDefault();
					if (!file) return;
					upload.mutate({
						name: name || file.name,
						document_type: type,
						classification,
						file
					}, {
						onSuccess: () => {
							toast.success("Document filed");
							onClose();
						},
						onError: (err) => toast.error(errorMessage(err))
					});
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "File",
						htmlFor: "d-file",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "d-file",
							type: "file",
							required: true,
							accept: ".pdf,.doc,.docx,.xlsx,.csv,.jpg,.jpeg,.png",
							onChange: (e) => setFile(e.target.files?.[0] ?? null)
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Document name",
						htmlFor: "d-name",
						hint: "Defaults to the file name.",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "d-name",
							value: name,
							onChange: (e) => setName(e.target.value)
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-3 sm:grid-cols-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Type",
							htmlFor: "d-type",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								id: "d-type",
								className: selectClass,
								value: type,
								onChange: (e) => setType(e.target.value),
								children: TYPES.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: t.value,
									children: t.label
								}, t.value))
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Classification",
							htmlFor: "d-class",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								id: "d-class",
								className: selectClass,
								value: classification,
								onChange: (e) => setClassification(e.target.value),
								children: [
									"internal",
									"restricted",
									"confidential"
								].filter((c) => allowed.includes(c)).map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: c,
									children: c.charAt(0).toUpperCase() + c.slice(1)
								}, c))
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex justify-end gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							variant: "outline",
							onClick: onClose,
							children: "Cancel"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "submit",
							disabled: !file || upload.isPending,
							children: upload.isPending ? "Uploading…" : "Upload"
						})]
					})
				]
			})]
		})
	});
}
//#endregion
export { Documents as component };
