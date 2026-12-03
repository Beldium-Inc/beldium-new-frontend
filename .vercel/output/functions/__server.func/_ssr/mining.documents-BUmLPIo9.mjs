import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { Gt as Download, l as Upload } from "../_libs/lucide-react.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { t as Textarea } from "./textarea-kko37XEX.mjs";
import { i as TabsTrigger, n as TabsContent, r as TabsList, t as Tabs } from "./tabs-CCJRliUM.mjs";
import { a as DialogHeader, i as DialogFooter, n as DialogContent, o as DialogTitle, r as DialogDescription, t as Dialog } from "./dialog-DIo89e4g.mjs";
import { t as ExpiryBadge } from "./expiry-badge-Q9EkiL1S.mjs";
import { D as useLicences, F as useMiningDocuments, at as useUploadLicence, i as downloadLicenceUrl, ot as useUploadMiningDocument, q as useReviewMiningDocument, r as downloadDocumentUrl } from "./mining-queries-CklOos_r.mjs";
import { i as StatusChip } from "./chips-Bi7SYxYa.mjs";
import { a as PageHeader, o as Panel } from "./primitives-7svkKvkz.mjs";
import { a as fmtDate, c as openProtectedFile, d as useSiteNames, i as errorMessage, l as useListFilters, n as ListToolbar, r as SitePicker, s as matchesFilters, t as ListState, u as useMiningPermissions } from "./listkit-pJapplLv.mjs";
import { a as TableHeader, i as TableHead, n as TableBody, o as TableRow, r as TableCell, t as Table } from "./table-C0WYWEQX.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/mining.documents-BUmLPIo9.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var LICENCE_STATUS = {
	active: "Active",
	expiring: "Expiring",
	expired: "Expired",
	suspended: "Suspended"
};
var DOCUMENT_STATUS = {
	pending: "Pending",
	verified: "Verified",
	rejected: "Rejected",
	expired: "Expired",
	superseded: "Replaced"
};
function DocumentsPage() {
	const { isMiner, isRegulator } = useMiningPermissions();
	const licences = useLicences();
	const documents = useMiningDocuments();
	const [filters, setFilters] = useListFilters();
	const siteName = useSiteNames();
	const [upload, setUpload] = (0, import_react.useState)(null);
	const licenceRows = (licences.data?.results ?? []).filter((l) => matchesFilters(filters, { siteId: l.site }, [
		l.number,
		l.type,
		l.authority,
		l.site_name
	]));
	const documentRows = (documents.data?.results ?? []).filter((d) => matchesFilters(filters, { siteId: d.site }, [
		d.name,
		d.category,
		d.original_name,
		siteName(d.site)
	]));
	const pendingDocs = documentRows.filter((d) => d.status === "pending");
	const expiring = licenceRows.filter((l) => l.days_to_expiry !== null && l.days_to_expiry <= 90).sort((a, b) => (a.days_to_expiry ?? 0) - (b.days_to_expiry ?? 0));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			eyebrow: isMiner ? "Company" : "Register",
			title: isMiner ? "Licences & documents" : isRegulator ? "Licence & compliance" : "Documents & licences",
			description: isMiner ? "Your mining licences and site documents. Upload a new copy before one expires." : "Licences and site documents across the register, with expiry and review status.",
			actions: isMiner && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				variant: "outline",
				onClick: () => setUpload("document"),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "size-4" }), " Upload document"]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				onClick: () => setUpload("licence"),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "size-4" }), " Add licence"]
			})] })
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListToolbar, {
			filters,
			onChange: setFilters,
			placeholder: "Search number, name or authority"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
			defaultValue: "licences",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsList, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsTrigger, {
						value: "licences",
						children: [
							"Licences (",
							licenceRows.length,
							")"
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsTrigger, {
						value: "documents",
						children: [
							"Site documents (",
							documentRows.length,
							")"
						]
					}),
					!isMiner && !isRegulator && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsTrigger, {
						value: "pending",
						children: [
							"Awaiting review (",
							pendingDocs.length,
							")"
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsTrigger, {
						value: "expiring",
						children: [
							"Expiring in 90 days (",
							expiring.length,
							")"
						]
					})
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
					value: "licences",
					className: "mt-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListState, {
						loading: licences.isPending,
						error: licences.error,
						empty: licenceRows.length === 0,
						emptyTitle: "No licences on record",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LicenceTable, { rows: licenceRows })
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
					value: "documents",
					className: "mt-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListState, {
						loading: documents.isPending,
						error: documents.error,
						empty: documentRows.length === 0,
						emptyTitle: "No site documents on record",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DocumentTable, { rows: documentRows })
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
					value: "pending",
					className: "mt-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListState, {
						loading: documents.isPending,
						empty: pendingDocs.length === 0,
						emptyTitle: "Nothing waiting for review",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DocumentTable, { rows: pendingDocs })
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
					value: "expiring",
					className: "mt-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListState, {
						loading: licences.isPending,
						empty: expiring.length === 0,
						emptyTitle: "No licence expires in the next 90 days",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LicenceTable, { rows: expiring })
					})
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UploadLicenceDialog, {
			open: upload === "licence",
			onClose: () => setUpload(null)
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UploadDocumentDialog, {
			open: upload === "document",
			onClose: () => setUpload(null)
		})
	] });
}
function DownloadButton({ path, name }) {
	const [busy, setBusy] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
		size: "sm",
		variant: "outline",
		disabled: busy,
		onClick: () => {
			setBusy(true);
			openProtectedFile(path, name).catch((err) => toast.error("Could not open the file", { description: errorMessage(err) })).finally(() => setBusy(false));
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "size-4" }), " View"]
	});
}
function LicenceTable({ rows }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
		bodyClassName: "p-0",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "overflow-x-auto",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Licence" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Site" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Authority" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Issued" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Expiry" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Status" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
					className: "text-right",
					children: "File"
				})
			] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: rows.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
					className: "font-medium",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-mono",
						children: l.number
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: l.type
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					className: "text-sm",
					children: l.site_name
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					className: "text-sm",
					children: l.authority || "—"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					className: "text-sm",
					children: fmtDate(l.issued_on)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm",
						children: fmtDate(l.expires_on)
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExpiryBadge, {
						date: l.expires_on,
						days: l.days_to_expiry,
						compact: true
					})]
				}) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusChip, { value: LICENCE_STATUS[l.status] }) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					className: "text-right",
					children: l.file_url ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DownloadButton, {
						path: downloadLicenceUrl(l.id),
						name: `${l.number}.pdf`
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs text-muted-foreground",
						children: "No file"
					})
				})
			] }, l.id)) })] })
		})
	});
}
function DocumentTable({ rows }) {
	const siteName = useSiteNames();
	const { canDecide } = useMiningPermissions();
	const [reviewing, setReviewing] = (0, import_react.useState)(null);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
		bodyClassName: "p-0",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "overflow-x-auto",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Document" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Site" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Uploaded" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Expiry" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Status" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
					className: "text-right",
					children: "Action"
				})
			] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: rows.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
					className: "font-medium",
					children: [d.name, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-muted-foreground",
						children: [d.category || "Uncategorised", d.uploaded_by_name ? ` · ${d.uploaded_by_name}` : ""]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					className: "text-sm",
					children: siteName(d.site)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					className: "text-sm",
					children: fmtDate(d.created_at)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: d.expires_on ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExpiryBadge, {
					date: d.expires_on,
					compact: true
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-sm",
					children: "—"
				}) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusChip, { value: DOCUMENT_STATUS[d.status] }) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					className: "text-right",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex justify-end gap-2",
						children: [canDecide && d.status === "pending" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "sm",
							onClick: () => setReviewing(d),
							children: "Review"
						}), d.file_url && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DownloadButton, {
							path: downloadDocumentUrl(d.id),
							name: d.original_name || d.name
						})]
					})
				})
			] }, d.id)) })] })
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReviewDocumentDialog, {
		doc: reviewing,
		onClose: () => setReviewing(null)
	})] });
}
function ReviewDocumentDialog({ doc, onClose }) {
	const review = useReviewMiningDocument();
	const [notes, setNotes] = (0, import_react.useState)("");
	const decide = async (status) => {
		if (!doc) return;
		if (status === "rejected" && !notes.trim()) {
			toast.error("Say why the document is rejected", { description: "The miner is told this when they are asked for a replacement." });
			return;
		}
		try {
			await review.mutateAsync({
				id: doc.id,
				status,
				...notes.trim() ? { notes: notes.trim() } : {}
			});
			toast.success(status === "verified" ? "Document verified" : "Document rejected; replacement requested");
			setNotes("");
			onClose();
		} catch (err) {
			toast.error("Could not record the review", { description: errorMessage(err) });
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open: doc !== null,
		onOpenChange: (open) => !open && onClose(),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, { children: ["Review ", doc?.name] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: "Rejecting opens an information request asking the miner for a replacement." })] }),
			doc?.file_url && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DownloadButton, {
				path: downloadDocumentUrl(doc.id),
				name: doc.original_name || doc.name
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-1.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
					htmlFor: "review-notes",
					children: "Notes"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
					id: "review-notes",
					value: notes,
					onChange: (e) => setNotes(e.target.value),
					placeholder: "Required when rejecting"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "outline",
				disabled: review.isPending,
				onClick: () => decide("rejected"),
				children: "Reject"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				disabled: review.isPending,
				onClick: () => decide("verified"),
				children: "Verify"
			})] })
		] })
	});
}
function UploadLicenceDialog({ open, onClose }) {
	const upload = useUploadLicence();
	const [form, setForm] = (0, import_react.useState)({
		site: "",
		number: "",
		type: "",
		authority: "",
		issued_on: "",
		expires_on: ""
	});
	const [file, setFile] = (0, import_react.useState)(null);
	const set = (patch) => setForm((f) => ({
		...f,
		...patch
	}));
	const submit = async () => {
		if (!form.site || !form.number.trim() || !form.type.trim()) {
			toast.error("Site, licence number and type are required");
			return;
		}
		try {
			await upload.mutateAsync({
				site: form.site,
				number: form.number.trim(),
				type: form.type.trim(),
				authority: form.authority.trim() || void 0,
				issued_on: form.issued_on || null,
				expires_on: form.expires_on || null,
				file
			});
			toast.success("Licence added");
			setForm({
				site: "",
				number: "",
				type: "",
				authority: "",
				issued_on: "",
				expires_on: ""
			});
			setFile(null);
			onClose();
		} catch (err) {
			toast.error("Could not add the licence", { description: errorMessage(err) });
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange: (o) => !o && onClose(),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Add a licence" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: "Upload the licence and its dates. The desk verifies it." })] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3 sm:grid-cols-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5 sm:col-span-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "site",
							children: "Site"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SitePicker, {
							value: form.site,
							onChange: (site) => set({ site })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "lic-number",
							children: "Licence number"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "lic-number",
							value: form.number,
							onChange: (e) => set({ number: e.target.value })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "lic-type",
							children: "Type"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "lic-type",
							value: form.type,
							onChange: (e) => set({ type: e.target.value }),
							placeholder: "Mining Lease"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5 sm:col-span-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "lic-authority",
							children: "Issuing authority"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "lic-authority",
							value: form.authority,
							onChange: (e) => set({ authority: e.target.value }),
							placeholder: "Mining Cadastre Office"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "lic-issued",
							children: "Issued on"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "lic-issued",
							type: "date",
							value: form.issued_on,
							onChange: (e) => set({ issued_on: e.target.value })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "lic-expires",
							children: "Expires on"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "lic-expires",
							type: "date",
							value: form.expires_on,
							onChange: (e) => set({ expires_on: e.target.value })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5 sm:col-span-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "lic-file",
							children: "File"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "lic-file",
							type: "file",
							accept: ".pdf,image/*",
							onChange: (e) => setFile(e.target.files?.[0] ?? null)
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "outline",
				onClick: onClose,
				children: "Cancel"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				disabled: upload.isPending,
				onClick: submit,
				children: upload.isPending ? "Uploading…" : "Add licence"
			})] })
		] })
	});
}
function UploadDocumentDialog({ open, onClose }) {
	const upload = useUploadMiningDocument();
	const [form, setForm] = (0, import_react.useState)({
		site: "",
		name: "",
		category: "",
		expires_on: ""
	});
	const [file, setFile] = (0, import_react.useState)(null);
	const set = (patch) => setForm((f) => ({
		...f,
		...patch
	}));
	const submit = async () => {
		if (!form.site || !form.name.trim() || !file) {
			toast.error("Site, document name and file are required");
			return;
		}
		try {
			await upload.mutateAsync({
				site: form.site,
				name: form.name.trim(),
				category: form.category.trim() || void 0,
				expires_on: form.expires_on || null,
				file
			});
			toast.success("Document uploaded for review");
			setForm({
				site: "",
				name: "",
				category: "",
				expires_on: ""
			});
			setFile(null);
			onClose();
		} catch (err) {
			toast.error("Could not upload the document", { description: errorMessage(err) });
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange: (o) => !o && onClose(),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Upload a site document" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: "Permits, plans, certificates and reports. The desk reviews each one." })] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3 sm:grid-cols-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5 sm:col-span-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "site",
							children: "Site"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SitePicker, {
							value: form.site,
							onChange: (site) => set({ site })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5 sm:col-span-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "doc-name",
							children: "Document name"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "doc-name",
							value: form.name,
							onChange: (e) => set({ name: e.target.value }),
							placeholder: "Environmental Impact Assessment"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "doc-category",
							children: "Category"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "doc-category",
							value: form.category,
							onChange: (e) => set({ category: e.target.value }),
							placeholder: "Environmental"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "doc-expires",
							children: "Expires on"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "doc-expires",
							type: "date",
							value: form.expires_on,
							onChange: (e) => set({ expires_on: e.target.value })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5 sm:col-span-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "doc-file",
							children: "File"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "doc-file",
							type: "file",
							accept: ".pdf,image/*,.doc,.docx,.xls,.xlsx",
							onChange: (e) => setFile(e.target.files?.[0] ?? null)
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "outline",
				onClick: onClose,
				children: "Cancel"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				disabled: upload.isPending,
				onClick: submit,
				children: upload.isPending ? "Uploading…" : "Upload"
			})] })
		] })
	});
}
//#endregion
export { DocumentsPage as component };
