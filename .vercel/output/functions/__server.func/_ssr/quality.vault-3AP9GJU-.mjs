import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { a as apiFetchBlob, i as apiFetch, o as apiUrl, t as ApiError } from "./client-CU6z9Orn.mjs";
import { a as useQueryClient, n as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { $ as useOrganisationDirectory, J as useHasTokens } from "./queries-DekPZGz_.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { At as FileText, C as ShieldCheck, Ct as FolderOpen, Gt as Download, O as Search, Yt as Clock3, _t as History, in as CircleCheck, l as Upload, qt as CloudUpload, t as X, wt as FolderClosed } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { a as DialogHeader, n as DialogContent, o as DialogTitle, r as DialogDescription, t as Dialog } from "./dialog-DIo89e4g.mjs";
import { a as SheetHeader, n as SheetContent, o as SheetTitle, r as SheetDescription, t as Sheet } from "./sheet-DpxynhRe.mjs";
import { t as AppShell } from "./shell-DFL8kWJu.mjs";
import { c as Surface, i as Pill, n as Field, o as Stat, r as PageHeader, t as EmptyState } from "./ui-DNnJ0tjK.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/quality.vault-3AP9GJU-.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var BASE = "/vault";
var RECEIVED_FROM_LABELS = {
	email: "Email",
	whatsapp: "WhatsApp",
	in_person: "In person"
};
function fetchVaultSectors(signal) {
	return apiFetch(`${BASE}/sectors/`, { signal });
}
function listVaultDocuments(query) {
	return apiFetch(`${BASE}/documents/`, { query: { ...query } });
}
function getVaultDocument(id) {
	return apiFetch(`${BASE}/documents/${id}/`);
}
function uploadVaultDocument(input) {
	const form = new FormData();
	form.append("sector", input.sector);
	form.append("category", input.category);
	form.append("title", input.title);
	form.append("description", input.description ?? "");
	form.append("file", input.file);
	if (input.organisation) form.append("organisation", input.organisation);
	if (input.received) {
		form.append("received_from", input.received.received_from);
		form.append("received_date", input.received.received_date);
	}
	return apiFetch(`${BASE}/documents/`, {
		method: "POST",
		body: form
	});
}
function addVaultVersion(id, file, note, received) {
	const form = new FormData();
	form.append("file", file);
	form.append("note", note);
	if (received) {
		form.append("received_from", received.received_from);
		form.append("received_date", received.received_date);
	}
	return apiFetch(`${BASE}/documents/${id}/versions/`, {
		method: "POST",
		body: form
	});
}
function approveVaultDocument(id, note) {
	return apiFetch(`${BASE}/documents/${id}/approve/`, {
		method: "POST",
		body: { note }
	});
}
function verifyVaultDocument(id) {
	return apiFetch(`${BASE}/documents/${id}/verify/`, { method: "POST" });
}
/** The download route needs the bearer token, so fetch the file and save it locally. */
async function downloadVaultDocument(doc) {
	const blob = await apiFetchBlob(apiUrl(`${BASE}/documents/${doc.id}/download/`));
	const url = URL.createObjectURL(blob);
	const link = document.createElement("a");
	link.href = url;
	link.download = doc.original_name || doc.reference;
	link.click();
	setTimeout(() => URL.revokeObjectURL(url), 6e4);
}
var vaultKeys = {
	root: ["vault"],
	sectors: ["vault", "sectors"],
	documents: (query) => [
		"vault",
		"documents",
		query
	],
	document: (id) => [
		"vault",
		"document",
		id
	]
};
function useVaultSectors() {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: vaultKeys.sectors,
		queryFn: ({ signal }) => fetchVaultSectors(signal),
		enabled: hasTokens,
		staleTime: 3e4
	});
}
function useVaultDocuments(query) {
	const hasTokens = useHasTokens();
	return useQuery({
		queryKey: vaultKeys.documents(query),
		queryFn: () => listVaultDocuments(query),
		enabled: hasTokens,
		staleTime: 15e3
	});
}
function useVaultDocument(id) {
	return useQuery({
		queryKey: vaultKeys.document(id ?? "none"),
		queryFn: () => getVaultDocument(id),
		enabled: Boolean(id)
	});
}
function useVaultMutation(fn) {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: fn,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: vaultKeys.root });
		}
	});
}
function useUploadVaultDocument() {
	return useVaultMutation((input) => uploadVaultDocument(input));
}
function useAddVaultVersion() {
	return useVaultMutation((input) => addVaultVersion(input.id, input.file, input.note, input.received));
}
function useApproveVaultDocument() {
	return useVaultMutation((input) => approveVaultDocument(input.id, input.note));
}
function useVerifyVaultDocument() {
	return useVaultMutation((id) => verifyVaultDocument(id));
}
var ACCEPT = ".pdf,.doc,.docx,.xls,.xlsx,.csv,.jpg,.jpeg,.png,.zip";
var inputClass = "mt-1.5 w-full rounded-xl border border-border bg-background px-3 py-2 text-sm outline-none focus:border-link";
var primaryButton = "inline-flex items-center justify-center gap-2 rounded-xl bg-navy px-4 py-2.5 text-sm font-semibold text-navy-foreground hover:bg-navy/90 disabled:opacity-50";
var secondaryButton = "inline-flex items-center justify-center gap-2 rounded-xl border border-border px-3 py-2 text-sm font-medium text-navy hover:bg-muted disabled:opacity-50";
function errorMessage(error) {
	if (error instanceof ApiError) return Object.values(error.fieldErrors())[0] ?? error.message;
	return error instanceof Error ? error.message : "Something went wrong.";
}
function formatSize(bytes) {
	if (bytes < 1024) return `${bytes} B`;
	if (bytes < 1048576) return `${(bytes / 1024).toFixed(0)} KB`;
	return `${(bytes / 1048576).toFixed(1)} MB`;
}
function formatDate(value) {
	return new Date(value).toLocaleDateString(void 0, {
		day: "numeric",
		month: "short",
		year: "numeric"
	});
}
function titleFromFile(name) {
	return name.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ").trim();
}
function StatusBadge({ status }) {
	return status === "approved" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Pill, {
		tone: "success",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-3" }), " Approved"]
	}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Pill, {
		tone: "warning",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock3, { className: "size-3" }), " Awaiting approval"]
	});
}
/**
* One sector's document vault. Built for Quality & Control first; any other
* sector can mount it with its own `sector` once the backend switches that
* sector's vault on.
*/
function VaultWorkspace({ sector }) {
	const sectors = useVaultSectors();
	const vault = sectors.data?.sectors.find((item) => item.sector === sector);
	if (sectors.isLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "text-sm text-muted-foreground",
		children: "Loading the vault…"
	});
	if (!vault) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Surface, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
		title: "You do not have access to this vault",
		hint: "The vault is open to approved partners and the Beldium desk."
	}) });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VaultBody, {
		vault,
		maxUploadBytes: sectors.data?.max_upload_bytes ?? 0
	});
}
function VaultBody({ vault, maxUploadBytes }) {
	const [category, setCategory] = import_react.useState("");
	const [status, setStatus] = import_react.useState("");
	const [search, setSearch] = import_react.useState("");
	const [debounced, setDebounced] = import_react.useState("");
	const [uploadOpen, setUploadOpen] = import_react.useState(false);
	const [openId, setOpenId] = import_react.useState(null);
	import_react.useEffect(() => {
		const timer = setTimeout(() => setDebounced(search.trim()), 300);
		return () => clearTimeout(timer);
	}, [search]);
	const documents = useVaultDocuments({
		sector: vault.sector,
		category,
		status,
		search: debounced,
		page_size: 100
	});
	const rows = documents.data?.results ?? [];
	const activeCategory = vault.categories.find((c) => c.code === category);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			eyebrow: "Records",
			title: "Document vault",
			description: `A safe backup of ${vault.organisation === "Beldium" ? "partner and Beldium" : vault.organisation} records. Files are fingerprinted on upload, never overwritten, and each one is confirmed by a second person.`,
			actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				className: primaryButton,
				onClick: () => setUploadOpen(true),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "size-4" }), " Upload documents"]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-4 sm:grid-cols-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Documents backed up",
					value: vault.total
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Awaiting approval",
					value: vault.awaiting_approval,
					sub: "need a second person to confirm",
					tone: "pale"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Folders",
					value: vault.categories.length
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-6 grid gap-6 lg:grid-cols-[260px_1fr]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Surface, {
				className: "h-fit p-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "px-3 pt-2 pb-3 text-xs font-semibold tracking-wide text-muted-foreground uppercase",
						children: "Folders"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FolderButton, {
						label: "All documents",
						count: vault.total,
						active: category === "",
						onClick: () => setCategory("")
					}),
					vault.categories.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FolderButton, {
						label: c.name,
						count: c.document_count,
						active: category === c.code,
						onClick: () => setCategory(c.code)
					}, c.code))
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Surface, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-3 border-b border-border px-5 py-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative min-w-[200px] flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: search,
							onChange: (e) => setSearch(e.target.value),
							placeholder: "Search by title, reference or file name",
							className: "w-full rounded-xl border border-border bg-background py-2 pr-3 pl-9 text-sm outline-none focus:border-link"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex rounded-xl border border-border p-1 text-xs font-medium",
						children: [
							["", "All"],
							["awaiting_approval", "Awaiting"],
							["approved", "Approved"]
						].map(([value, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setStatus(value),
							className: cn("rounded-lg px-3 py-1.5", status === value ? "bg-navy text-navy-foreground" : "text-muted-foreground"),
							children: label
						}, value))
					})]
				}),
				activeCategory?.description ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "border-b border-border px-5 py-3 text-xs text-muted-foreground",
					children: activeCategory.description
				}) : null,
				documents.isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "px-5 py-10 text-center text-sm text-muted-foreground",
					children: "Loading documents…"
				}) : rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-6 py-12 text-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FolderOpen, { className: "mx-auto size-8 text-muted-foreground" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm font-medium text-navy",
							children: debounced || status ? "No documents match" : "This folder is empty"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: cn(secondaryButton, "mt-4"),
							onClick: () => setUploadOpen(true),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "size-4" }), " Upload the first one"]
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "divide-y divide-border",
					children: rows.map((doc) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setOpenId(doc.id),
						className: "flex w-full flex-wrap items-center gap-4 px-5 py-4 text-left hover:bg-muted/50",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "size-5 shrink-0 text-link" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "truncate text-sm font-semibold text-navy",
									children: doc.title
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-0.5 truncate text-xs text-muted-foreground",
									children: [
										doc.reference,
										" · ",
										doc.category.name,
										vault.audience === "desk" ? ` · ${doc.organisation.name}` : ""
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-right text-xs text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
									"v",
									doc.version,
									" · ",
									formatSize(doc.size_bytes)
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: formatDate(doc.created_at) })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: doc.status })
						]
					}) }, doc.id))
				})
			] })]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UploadDialog, {
			open: uploadOpen,
			onOpenChange: setUploadOpen,
			vault,
			defaultCategory: category || vault.categories[0]?.code || "",
			maxUploadBytes
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DocumentSheet, {
			id: openId,
			onClose: () => setOpenId(null),
			onOpenVersion: setOpenId,
			isDesk: vault.audience === "desk",
			sector: vault.sector
		})
	] });
}
function FolderButton({ label, count, active, onClick }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick,
		className: cn("flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm", active ? "bg-pale font-semibold text-navy" : "text-muted-foreground hover:bg-muted"),
		children: [
			active ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FolderOpen, { className: "size-4 shrink-0" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FolderClosed, { className: "size-4 shrink-0" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "flex-1 truncate",
				children: label
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-xs",
				children: count
			})
		]
	});
}
/**
* When the Beldium desk files a document for an organisation, it is an upload
* on behalf of that company (decision 3). The API then needs how and when the
* desk received it, and a second person must confirm it before it counts.
*/
function ReceivedFields({ value, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-3 rounded-2xl border border-warning/40 bg-warning/10 p-3 sm:grid-cols-2",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-navy sm:col-span-2",
				children: "You are filing this on behalf of the company. Say how and when you received it."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "block",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-xs font-medium tracking-wide text-muted-foreground uppercase",
					children: "Received by"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
					value: value.from,
					onChange: (e) => onChange({
						...value,
						from: e.target.value
					}),
					className: inputClass,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: "",
						children: "Choose…"
					}), Object.keys(RECEIVED_FROM_LABELS).map((key) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: key,
						children: RECEIVED_FROM_LABELS[key]
					}, key))]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "block",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-xs font-medium tracking-wide text-muted-foreground uppercase",
					children: "Received on"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "date",
					value: value.date,
					onChange: (e) => onChange({
						...value,
						date: e.target.value
					}),
					className: inputClass
				})]
			})
		]
	});
}
function receivedNote(value) {
	return value.from && value.date ? {
		received_from: value.from,
		received_date: value.date
	} : void 0;
}
function UploadDialog({ open, onOpenChange, vault, defaultCategory, maxUploadBytes }) {
	const upload = useUploadVaultDocument();
	const isDesk = vault.audience === "desk";
	const directory = useOrganisationDirectory({}, { enabled: open && isDesk });
	const [organisation, setOrganisation] = import_react.useState("");
	const [received, setReceived] = import_react.useState({
		from: "",
		date: ""
	});
	const onBehalf = isDesk && organisation !== "";
	const [files, setFiles] = import_react.useState([]);
	const [category, setCategory] = import_react.useState(defaultCategory);
	const [title, setTitle] = import_react.useState("");
	const [description, setDescription] = import_react.useState("");
	const [dragging, setDragging] = import_react.useState(false);
	const [busy, setBusy] = import_react.useState(false);
	const inputRef = import_react.useRef(null);
	import_react.useEffect(() => {
		if (open) {
			setFiles([]);
			setOrganisation("");
			setReceived({
				from: "",
				date: ""
			});
			setTitle("");
			setDescription("");
			setCategory(defaultCategory);
		}
	}, [open, defaultCategory]);
	const addFiles = (list) => {
		if (!list) return;
		const picked = Array.from(list);
		const tooBig = picked.filter((f) => maxUploadBytes && f.size > maxUploadBytes);
		if (tooBig.length) toast.error(`${tooBig[0].name} is larger than ${formatSize(maxUploadBytes)}.`);
		const accepted = picked.filter((f) => !tooBig.includes(f));
		setFiles((current) => {
			const next = [...current, ...accepted];
			if (next.length === 1 && !title) setTitle(titleFromFile(next[0].name));
			return next;
		});
	};
	const single = files.length === 1;
	const submit = async () => {
		if (!files.length) {
			toast.error("Choose at least one file.");
			return;
		}
		if (single && !title.trim()) {
			toast.error("Give the document a title.");
			return;
		}
		const note = receivedNote(received);
		if (onBehalf && !note) {
			toast.error("Say how and when you received the document.");
			return;
		}
		setBusy(true);
		let saved = 0;
		for (const file of files) try {
			await upload.mutateAsync({
				sector: vault.sector,
				category,
				title: single ? title.trim() : titleFromFile(file.name),
				description,
				file,
				...onBehalf ? {
					organisation,
					...note ? { received: note } : {}
				} : {}
			});
			saved += 1;
		} catch (error) {
			toast.error(`${file.name}: ${errorMessage(error)}`);
		}
		setBusy(false);
		if (saved) {
			toast.success(saved === 1 ? "Document backed up" : `${saved} documents backed up`);
			onOpenChange(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			"data-vertical": vault.sector,
			className: "max-w-lg",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Upload documents" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogDescription, { children: [
					"Filed under ",
					onBehalf ? "the organisation you choose" : vault.organisation,
					". A second person confirms each upload."
				] })] }),
				isDesk ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs font-medium tracking-wide text-muted-foreground uppercase",
						children: "Filed for"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						value: organisation,
						onChange: (e) => setOrganisation(e.target.value),
						className: inputClass,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "",
							children: "Beldium's own records"
						}), (directory.data?.results ?? []).map((org) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: org.id,
							children: org.name
						}, org.id))]
					})]
				}) : null,
				onBehalf ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReceivedFields, {
					value: received,
					onChange: setReceived
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					onDragOver: (e) => {
						e.preventDefault();
						setDragging(true);
					},
					onDragLeave: () => setDragging(false),
					onDrop: (e) => {
						e.preventDefault();
						setDragging(false);
						addFiles(e.dataTransfer.files);
					},
					onClick: () => inputRef.current?.click(),
					className: cn("flex cursor-pointer flex-col items-center rounded-2xl border-2 border-dashed px-4 py-8 text-center", dragging ? "border-link bg-pale/50" : "border-border"),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudUpload, { className: "size-8 text-link" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm font-medium text-navy",
							children: "Drop files here or click to choose"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 text-xs text-muted-foreground",
							children: [
								"PDF, Word, Excel, CSV, images or ZIP, up to ",
								formatSize(maxUploadBytes),
								" each"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							ref: inputRef,
							type: "file",
							multiple: true,
							accept: ACCEPT,
							className: "hidden",
							onChange: (e) => {
								addFiles(e.target.files);
								e.target.value = "";
							}
						})
					]
				}),
				files.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "space-y-1.5",
					children: files.map((file, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex items-center gap-2 rounded-xl bg-muted px-3 py-2 text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "size-4 shrink-0 text-link" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "flex-1 truncate",
								children: file.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs text-muted-foreground",
								children: formatSize(file.size)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-label": `Remove ${file.name}`,
								onClick: () => setFiles(files.filter((_, i) => i !== index)),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4 text-muted-foreground" })
							})
						]
					}, `${file.name}-${index}`))
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs font-medium tracking-wide text-muted-foreground uppercase",
						children: "Folder"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
						value: category,
						onChange: (e) => setCategory(e.target.value),
						className: inputClass,
						children: vault.categories.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: c.code,
							children: c.name
						}, c.code))
					})]
				}),
				files.length <= 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs font-medium tracking-wide text-muted-foreground uppercase",
						children: "Title"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: title,
						onChange: (e) => setTitle(e.target.value),
						placeholder: "e.g. ISO 17025 accreditation certificate 2026",
						className: inputClass
					})]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-muted-foreground",
					children: "Each file is titled from its file name. You can open a document afterwards to see it."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs font-medium tracking-wide text-muted-foreground uppercase",
						children: "Note (optional)"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						rows: 2,
						value: description,
						onChange: (e) => setDescription(e.target.value),
						placeholder: "What is this, and where did the original come from?",
						className: cn(inputClass, "rounded-2xl")
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					className: primaryButton,
					disabled: busy || !files.length || onBehalf && !receivedNote(received),
					onClick: submit,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "size-4" }), busy ? "Uploading…" : files.length > 1 ? `Back up ${files.length} files` : "Back up document"]
				})
			]
		})
	});
}
function DocumentSheet({ id, onClose, onOpenVersion, isDesk, sector }) {
	const detail = useVaultDocument(id);
	const approve = useApproveVaultDocument();
	const addVersion = useAddVaultVersion();
	const verify = useVerifyVaultDocument();
	const [note, setNote] = import_react.useState("");
	const [versionNote, setVersionNote] = import_react.useState("");
	const [versionReceived, setVersionReceived] = import_react.useState({
		from: "",
		date: ""
	});
	const versionInput = import_react.useRef(null);
	const doc = detail.data?.document;
	const versionOnBehalf = isDesk && Boolean(doc?.organisation.id);
	const download = async (target) => {
		try {
			await downloadVaultDocument(target);
		} catch (error) {
			toast.error(errorMessage(error));
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sheet, {
		open: Boolean(id),
		onOpenChange: (open) => !open && onClose(),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetContent, {
			"data-vertical": sector,
			className: "w-full overflow-y-auto sm:max-w-xl",
			children: !doc ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-10 text-sm text-muted-foreground",
				children: "Loading…"
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetTitle, {
					className: "pr-6",
					children: doc.title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetDescription, { children: [
					doc.reference,
					" · version ",
					doc.version,
					doc.is_latest ? "" : " (an older version)"
				] })] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 flex flex-wrap gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: doc.status }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, { children: doc.category.name })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-5 flex flex-wrap gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: primaryButton,
							onClick: () => download(doc),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "size-4" }), " Download"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: secondaryButton,
							disabled: verify.isPending,
							onClick: async () => {
								try {
									if ((await verify.mutateAsync(doc.id)).intact) toast.success("The stored copy matches its fingerprint.");
									else toast.error("The stored copy does not match its fingerprint. Tell the Beldium desk.");
								} catch (error) {
									toast.error(errorMessage(error));
								}
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "size-4" }), " Check integrity"]
						}),
						doc.is_latest ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: secondaryButton,
							disabled: addVersion.isPending || versionOnBehalf && !receivedNote(versionReceived),
							onClick: () => versionInput.current?.click(),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(History, { className: "size-4" }), addVersion.isPending ? "Uploading…" : "Upload new version"]
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							ref: versionInput,
							type: "file",
							accept: ACCEPT,
							className: "hidden",
							onChange: async (e) => {
								const file = e.target.files?.[0];
								e.target.value = "";
								if (!file) return;
								try {
									const created = await addVersion.mutateAsync({
										id: doc.id,
										file,
										note: versionNote,
										received: versionOnBehalf ? receivedNote(versionReceived) : void 0
									});
									setVersionNote("");
									setVersionReceived({
										from: "",
										date: ""
									});
									toast.success(`Version ${created.version} backed up`);
									onOpenVersion(created.id);
								} catch (error) {
									toast.error(errorMessage(error));
								}
							}
						})
					]
				}),
				doc.is_latest && versionOnBehalf ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReceivedFields, {
						value: versionReceived,
						onChange: setVersionReceived
					})
				}) : null,
				doc.is_latest ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					value: versionNote,
					onChange: (e) => setVersionNote(e.target.value),
					placeholder: "For a new version: what changed? (optional)",
					className: inputClass
				}) : null,
				detail.data?.can_approve ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Surface, {
					className: "mt-5 border-warning/40 p-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-semibold text-navy",
							children: "Second approval"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-xs text-muted-foreground",
							children: "Confirm this is the right record. Open the file first."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: note,
							onChange: (e) => setNote(e.target.value),
							placeholder: "Note (optional)",
							className: inputClass
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: cn(primaryButton, "mt-3"),
							disabled: approve.isPending,
							onClick: async () => {
								try {
									await approve.mutateAsync({
										id: doc.id,
										note
									});
									setNote("");
									toast.success("Document approved");
								} catch (error) {
									toast.error(errorMessage(error));
								}
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-4" }), " Approve"]
						})
					]
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
					className: "mt-6 grid grid-cols-2 gap-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Owner",
							value: doc.organisation.name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "File",
							value: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "break-all",
								children: doc.original_name
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Uploaded by",
							value: doc.uploaded_by
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Uploaded",
							value: formatDate(doc.created_at)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Size",
							value: formatSize(doc.size_bytes)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Type from the file",
							value: doc.sniffed_type || "Not recorded"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Safety scan",
							value: doc.scan_status === "clean" ? "Clean" : doc.scan_status === "infected" ? "Failed" : doc.scan_status === "pending" ? "Not scanned yet" : "Not recorded"
						}),
						doc.on_behalf_of_company ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Filed on behalf",
							value: `${doc.received_from ? RECEIVED_FROM_LABELS[doc.received_from] : "Unknown"}${doc.received_date ? `, ${formatDate(doc.received_date)}` : ""}`
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Approved by",
							value: doc.approved_by ? `${doc.approved_by}, ${formatDate(doc.approved_at)}` : "Not yet"
						})
					]
				}),
				doc.description ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 rounded-xl bg-muted p-3 text-sm text-navy",
					children: doc.description
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-medium tracking-wide text-muted-foreground uppercase",
						children: "SHA-256 fingerprint"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 font-mono text-[11px] break-all text-navy",
						children: doc.sha256
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
					className: "mt-8 text-xs font-semibold tracking-wide text-navy uppercase",
					children: "Version history"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-2 divide-y divide-border rounded-xl border border-border",
					children: detail.data.versions.map((version) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex items-center gap-3 px-3 py-2.5 text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: cn("flex-1 text-left", version.id === doc.id ? "font-semibold text-navy" : "text-link hover:underline"),
								onClick: () => onOpenVersion(version.id),
								children: [
									"v",
									version.version,
									" · ",
									formatDate(version.created_at),
									version.version_note ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block text-xs font-normal text-muted-foreground",
										children: version.version_note
									}) : null
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: version.status }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-label": `Download version ${version.version}`,
								onClick: () => download(version),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "size-4 text-muted-foreground" })
							})
						]
					}, version.id))
				}),
				isDesk && detail.data.activity.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
					className: "mt-8 text-xs font-semibold tracking-wide text-navy uppercase",
					children: "Activity"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-2 space-y-2",
					children: detail.data.activity.map((entry) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "text-xs text-muted-foreground",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-medium text-navy",
								children: entry.actor
							}),
							" ",
							entry.action.replace(/_/g, " "),
							" v",
							entry.version,
							entry.detail ? ` · ${entry.detail}` : "",
							" ·",
							" ",
							new Date(entry.created_at).toLocaleString()
						]
					}, entry.id))
				})] }) : null
			] })
		})
	});
}
var SplitComponent = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VaultWorkspace, { sector: "quality" }) });
//#endregion
export { SplitComponent as component };
