import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { At as FileText, l as Upload } from "../_libs/lucide-react.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { a as DialogHeader, i as DialogFooter, n as DialogContent, o as DialogTitle, r as DialogDescription, t as Dialog } from "./dialog-DIo89e4g.mjs";
import { a as TableHeader, i as TableHead, n as TableBody, o as TableRow, r as TableCell, t as Table } from "./table-C0WYWEQX.mjs";
import { n as WAREHOUSING_DOMAIN_KEYS, o as useDemo, r as WAREHOUSING_DOMAIN_LABELS } from "./store-BuE0O-XR.mjs";
import { t as AppShell } from "./app-shell-cUK8DRlo.mjs";
import { a as toneForStatus, i as StatusPill, n as Panel } from "./compliance-ui-Dowmjn2B.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/warehousing.operator.documents-DhtP08Ka.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function DocumentsPage() {
	const { state, myApplication, uploadDocument } = useDemo();
	const documents = state.documents.filter((d) => d.application === myApplication?.id);
	const [open, setOpen] = (0, import_react.useState)(false);
	const [domain, setDomain] = (0, import_react.useState)(WAREHOUSING_DOMAIN_KEYS[0]);
	const [title, setTitle] = (0, import_react.useState)("");
	const [documentType, setDocumentType] = (0, import_react.useState)("");
	const [file, setFile] = (0, import_react.useState)(null);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, {
		role: "operator",
		title: "Document library",
		subtitle: "Everything Beldium can request during review or surveillance",
		actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
			className: "rounded-xl bg-link text-link-foreground hover:bg-link/90",
			onClick: () => setOpen(true),
			disabled: !myApplication,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "mr-2 size-4" }), " Upload document"]
		}),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
			title: "Registered documents",
			description: "Renewal reminders are sent before expiry.",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Document" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Domain" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Expires" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Status" })
			] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableBody, { children: [documents.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					className: "text-sm",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "inline-flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "size-4 text-muted-foreground" }), d.title]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					className: "text-sm text-muted-foreground",
					children: WAREHOUSING_DOMAIN_LABELS[d.domain]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					className: "text-sm",
					children: d.expires_on ?? "-"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, {
					tone: toneForStatus(d.status),
					children: d.status
				}) })
			] }, d.id)), documents.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
				colSpan: 4,
				className: "py-8 text-center text-sm text-muted-foreground",
				children: "No documents uploaded yet."
			}) })] })] })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
			open,
			onOpenChange: setOpen,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
				className: "rounded-3xl sm:max-w-lg",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
						className: "font-heading text-primary",
						children: "Upload document"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: "Attached to your admission application for review." })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Domain" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									className: "h-10 w-full rounded-xl border border-input bg-background px-3 text-sm",
									value: domain,
									onChange: (e) => setDomain(e.target.value),
									children: WAREHOUSING_DOMAIN_KEYS.map((k) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: k,
										children: WAREHOUSING_DOMAIN_LABELS[k]
									}, k))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "doc-title",
									children: "Title"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "doc-title",
									value: title,
									onChange: (e) => setTitle(e.target.value),
									className: "rounded-xl"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "doc-type",
									children: "Document type"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "doc-type",
									value: documentType,
									onChange: (e) => setDocumentType(e.target.value),
									className: "rounded-xl",
									placeholder: "e.g. fire_certificate"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "doc-file",
									children: "File"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "doc-file",
									type: "file",
									onChange: (e) => setFile(e.target.files?.[0] ?? null),
									className: "rounded-xl"
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "outline",
						className: "rounded-xl",
						onClick: () => setOpen(false),
						children: "Cancel"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						className: "rounded-xl bg-link text-link-foreground hover:bg-link/90",
						onClick: () => {
							if (!myApplication || !file || !title.trim() || !documentType.trim()) {
								toast.error("Fill in the document details and choose a file");
								return;
							}
							uploadDocument(myApplication.id, {
								domain,
								document_type: documentType.trim(),
								title: title.trim(),
								file
							});
							setOpen(false);
							setTitle("");
							setDocumentType("");
							setFile(null);
							toast.success("Document uploaded for review");
						},
						children: "Upload"
					})] })
				]
			})
		})]
	});
}
//#endregion
export { DocumentsPage as component };
