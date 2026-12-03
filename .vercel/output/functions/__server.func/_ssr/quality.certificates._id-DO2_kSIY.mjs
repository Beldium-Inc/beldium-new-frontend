import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { C as useParams, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { Dn as ArrowLeft, S as ShieldX, ct as Link2, wn as BadgeCheck } from "../_libs/lucide-react.mjs";
import { r as useBeldium } from "./store-CTEtNGpf.mjs";
import { t as AppShell } from "./shell-DFL8kWJu.mjs";
import { a as SectionTitle, c as Surface, i as Pill, n as Field, r as PageHeader, s as StatusPill, t as EmptyState } from "./ui-DNnJ0tjK.mjs";
import { t as usePendingActions } from "./pending-actions-U4FGZO_Y.mjs";
import { t as ReasonDialog } from "./reason-dialog-DxdbI1MK.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/quality.certificates._id-DO2_kSIY.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function CertificateDetail() {
	const { id } = useParams({ from: "/quality/certificates/$id" });
	const { state, role, can, revokeCertificate } = useBeldium();
	const actions = usePendingActions();
	const [revokeOpen, setRevokeOpen] = import_react.useState(false);
	const cert = state.certificates.find((c) => c.id === id);
	if (!cert) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Surface, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { title: "Certificate not found" }) });
	const sample = state.samples.find((s) => s.ref === cert.sampleRef);
	const canRevoke = can.decide;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/quality/certificates",
			className: "mb-4 inline-flex items-center gap-2 text-sm font-medium text-link hover:underline",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "size-4" }), " Back to certificates"]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			eyebrow: cert.ref,
			title: `${cert.material} certificate`,
			description: `Issued by ${cert.issuedBy} on ${cert.issuedAt}, valid until ${cert.validUntil}.`,
			actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center gap-2",
				children: [
					cert.legacyLabel ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
						tone: "warning",
						children: cert.legacyLabel
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, { value: cert.legacyLabel ? cert.status : cert.displayStatus }),
					canRevoke && cert.status === "active" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setRevokeOpen(true),
						disabled: actions.isBusy(`revoke:${cert.id}`),
						className: "inline-flex items-center gap-2 rounded-xl border border-danger bg-danger/15 px-4 py-2 text-sm font-semibold text-danger-foreground disabled:opacity-50",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldX, { className: "size-4" }), " Revoke"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReasonDialog, {
						open: revokeOpen,
						onOpenChange: setRevokeOpen,
						title: "Revoke this certificate?",
						description: "Public verification of this certificate will fail from now on. The reason is kept on the record.",
						confirmLabel: "Revoke certificate",
						busy: actions.isBusy(`revoke:${cert.id}`),
						onConfirm: (reason) => actions.run(`revoke:${cert.id}`, () => revokeCertificate(cert.id, reason), "Certificate revoked")
					})] }) : null
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-6 xl:grid-cols-[1fr_360px]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Surface, {
						className: cert.status === "active" ? "border-success bg-success/25 p-6" : "border-danger bg-danger/10 p-6",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-4",
							children: [cert.status === "active" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BadgeCheck, { className: "size-8 shrink-0 text-success-foreground" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldX, { className: "size-8 shrink-0 text-danger-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-display text-lg font-semibold text-navy",
									children: cert.status === "active" ? "Verification successful" : "This certificate has been revoked"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-sm text-navy/80",
									children: cert.status === "active" ? "The certificate hash matches the sealed record and the issuing partner is a listed Quality & Control Partner." : "The issuing record was withdrawn. Do not rely on this document for material acceptance."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-3 font-mono text-xs break-all text-navy/70",
									children: cert.verificationHash
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: `/verify/${cert.verificationHash}`,
									target: "_blank",
									rel: "noopener noreferrer",
									className: "mt-2 inline-block text-xs font-medium text-link underline",
									children: "Open public verification page"
								})
							] })]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Surface, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, { title: "Certificate detail" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
						className: "grid gap-5 px-6 py-5 sm:grid-cols-2 lg:grid-cols-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Reference",
								value: cert.ref
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Material",
								value: cert.material
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Sample",
								value: cert.sampleRef
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Issued by",
								value: cert.issuedBy
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Issued",
								value: cert.issuedAt
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Valid until",
								value: cert.validUntil
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Public scans",
								value: String(cert.scans)
							})
						]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Surface, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
						title: "Analytical basis",
						hint: "The results this certificate attests to"
					}), sample ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "overflow-x-auto",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
							className: "w-full min-w-[520px] text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "border-b border-border text-left text-[11px] tracking-wide text-muted-foreground uppercase",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-6 py-3 font-semibold",
										children: "Analyte"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-6 py-3 font-semibold",
										children: "Result"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-6 py-3 font-semibold",
										children: "Specification"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-6 py-3 font-semibold",
										children: "Verdict"
									})
								]
							}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
								className: "divide-y divide-border",
								children: sample.results.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-6 py-3 font-medium text-navy",
										children: r.analyte
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
										className: "px-6 py-3 text-navy",
										children: [
											r.value,
											" ",
											r.unit
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-6 py-3 text-muted-foreground",
										children: r.spec
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-6 py-3",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, { value: r.verdict })
									})
								] }, r.id))
							})]
						})
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
						title: "Source sample archived",
						hint: "The linked sample record is not in this workspace."
					})] })
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Surface, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
					title: "Traceability",
					hint: "Follow the certificate back to the pit face"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-4 px-6 py-5",
					children: sample ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [sample.custody.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative border-l-2 border-pale pl-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute -left-[7px] top-1.5 size-3 rounded-full bg-link" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-medium text-navy",
								children: c.action
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-muted-foreground",
								children: [
									c.location,
									" · ",
									c.at
								]
							})
						]
					}, c.id)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/quality/samples/$id",
						params: { id: sample.id },
						className: "inline-flex items-center gap-2 text-sm font-medium text-link hover:underline",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link2, { className: "size-4" }), " Open sample dossier"]
					})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted-foreground",
						children: "No custody data available."
					})
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Surface, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, { title: "Issuing partner standing" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-3 px-6 py-5 text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-muted-foreground",
								children: "Listing"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
								tone: "success",
								children: "approved partner"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-muted-foreground",
								children: "Accreditation"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-medium text-navy",
								children: "ISO/IEC 17025"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-muted-foreground",
								children: "Open non-conformities"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-medium text-navy",
								children: state.nonConformities.filter((n) => n.against === cert.issuedBy && n.status !== "closed").length
							})]
						})
					]
				})] })]
			})]
		})
	] });
}
var SplitComponent = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CertificateDetail, {}) });
//#endregion
export { SplitComponent as component };
