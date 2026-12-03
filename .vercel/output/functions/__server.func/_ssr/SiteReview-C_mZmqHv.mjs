import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { o as apiUrl, t as ApiError } from "./client-CU6z9Orn.mjs";
import { r as useQueries } from "../_libs/tanstack__react-query.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { $t as CircleX, Gt as Download, H as Paperclip, J as Minus, M as Ruler, Nt as FileSearch, On as ArrowDownRight, Ot as FileX, Tn as ArrowUpRight, Wt as ExternalLink, d as TriangleAlert, in as CircleCheck, j as Satellite, ln as ChevronRight, mt as Info, st as LoaderCircle, tt as MapPin, un as ChevronLeft, vt as HardHat } from "../_libs/lucide-react.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { t as Textarea } from "./textarea-kko37XEX.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-Dg1urBTx.mjs";
import { i as TabsTrigger, n as TabsContent, r as TabsList, t as Tabs } from "./tabs-CCJRliUM.mjs";
import { a as DialogHeader, i as DialogFooter, n as DialogContent, o as DialogTitle, r as DialogDescription, t as Dialog } from "./dialog-DIo89e4g.mjs";
import { t as Checkbox } from "./checkbox-kt6FvQcE.mjs";
import { a as SheetHeader, i as SheetFooter, n as SheetContent, o as SheetTitle, r as SheetDescription, t as Sheet } from "./sheet-DpxynhRe.mjs";
import { i as useProtectedFile, n as formatBytes, r as formatDate, t as Preview } from "./file-preview-BHsLAdDS.mjs";
import { M as useMiningCapabilities, T as useInfoRequests, X as useSiteFiles, c as miningKeys, d as useCloseInfoRequest, i as downloadLicenceUrl, o as downloadSiteEvidenceUrl, q as useReviewMiningDocument, r as downloadDocumentUrl, s as getMineSite } from "./mining-queries-CklOos_r.mjs";
import { i as useStore, n as toMineSiteDetail, r as useSiteDetail } from "./store-klygm7QU.mjs";
import { i as StatusChip, n as RiskChip, r as ScorePill, t as Chip } from "./chips-Bi7SYxYa.mjs";
import { a as PageHeader, o as Panel, r as Field } from "./primitives-7svkKvkz.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/SiteReview-C_mZmqHv.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/** Schematic geolocation panel, draws the cadastral boundary locally, no external map service. */
function GeoPanel({ site }) {
	const boundary = "12,18 68,10 88,34 82,74 46,90 14,66";
	const encroach = site.id === "NL-024";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
		title: "Geolocation & boundary",
		description: "Schematic cadastral view rendered locally from stored coordinates.",
		actions: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
			tone: encroach ? "warning" : "success",
			children: encroach ? "Boundary anomaly" : "Within boundary"
		}),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-5 lg:grid-cols-[minmax(0,1fr)_260px]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative overflow-hidden rounded-md border border-border bg-muted",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
					viewBox: "0 0 100 100",
					className: "h-72 w-full",
					role: "img",
					"aria-label": "Schematic site boundary map",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pattern", {
							id: "grid",
							width: "10",
							height: "10",
							patternUnits: "userSpaceOnUse",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
								d: "M10 0 L0 0 0 10",
								fill: "none",
								stroke: "var(--color-border)",
								strokeWidth: "0.4"
							})
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
							width: "100",
							height: "100",
							fill: "url(#grid)"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
							d: "M0,72 C22,64 34,80 52,74 C70,68 84,84 100,78",
							fill: "none",
							stroke: "var(--color-chart-5)",
							strokeWidth: "1.4",
							opacity: "0.8"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
							points: boundary,
							fill: "var(--color-brand-soft)",
							fillOpacity: "0.75",
							stroke: "var(--color-brand)",
							strokeWidth: "1"
						}),
						encroach && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
							points: "82,74 96,66 98,84 84,88",
							fill: "var(--color-danger)",
							fillOpacity: "0.45",
							stroke: "var(--color-danger)",
							strokeWidth: "0.9"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
							cx: "50",
							cy: "48",
							r: "2.2",
							fill: "var(--color-brand)"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("text", {
							x: "53",
							y: "47",
							fontSize: "3.4",
							fill: "var(--color-brand)",
							children: [site.code, " centroid"]
						}),
						encroach && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
							x: "70",
							y: "94",
							fontSize: "3.2",
							fill: "var(--color-danger-foreground)",
							children: "6.5 ha outside boundary"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
							x: "4",
							y: "70",
							fontSize: "3",
							fill: "var(--color-muted-foreground)",
							children: "Doka Stream"
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-3 border-t border-border bg-surface px-4 py-2.5 text-[11px] text-muted-foreground",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-2.5 rounded-sm bg-brand-soft ring-1 ring-brand" }), " Licensed cadastral unit"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-2.5 rounded-sm bg-danger/50 ring-1 ring-danger" }), " Observed activity outside boundary"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-0.5 w-4 bg-chart-5" }), " Watercourse"]
						})
					]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Centroid coordinates",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-1.5 tabular-nums",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "size-3.5 text-muted-foreground" }),
								site.lat.toFixed(4),
								"° N, ",
								site.lng.toFixed(4),
								"° E"
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Licensed area",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-1.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ruler, { className: "size-3.5 text-muted-foreground" }),
								site.areaHa,
								" ha"
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Local government area",
						value: `${site.lga}, ${site.state} State`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "GPS verification",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
							tone: site.verification.gps ? "success" : "warning",
							children: site.verification.gps ? "Verified" : "Re-survey required"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Imagery source",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-1.5 text-xs text-muted-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Satellite, { className: "size-3.5" }), " Drone overlay, 22 Jul 2026 (demo)"]
						})
					})
				]
			})]
		})
	});
}
var trendIcon = {
	up: ArrowUpRight,
	down: ArrowDownRight,
	flat: Minus
};
/**
* The backend scores a site from its ten review sections (weight × section
* score) and only falls back to explicit score factors when no section carries
* a weight, so the sections are the breakdown whenever no factors were added.
*/
function sectionFactors(site) {
	return site.sections.filter((s) => s.weight > 0).map((s) => ({
		id: `section:${s.key}`,
		label: s.title,
		weight: s.weight,
		score: s.score,
		reason: s.decisionNote || `Section ${s.status.toLowerCase()}.`,
		trend: "flat"
	}));
}
function ScoreBreakdown({ site }) {
	const fromSections = site.scoreFactors.length === 0;
	const factors = fromSections ? sectionFactors(site) : site.scoreFactors;
	const totalWeight = factors.reduce((a, f) => a + f.weight, 0);
	const weighted = totalWeight ? factors.reduce((a, f) => a + f.score * f.weight, 0) / totalWeight : 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-5 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
			title: "Compliance score breakdown",
			description: fromSections ? `Weighted across the ${factors.length} review sections. Each section contributes weight × section score, and moves as sections are verified, rejected or flagged.` : `Weighted across ${factors.length} explainable factors. Each factor contributes weight × score.`,
			children: factors.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted-foreground",
				children: "No review sections carry a weight for this site yet."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [factors.map((f) => {
					const Trend = trendIcon[f.trend];
					const tone = f.score >= 80 ? "bg-success" : f.score >= 60 ? "bg-warning" : "bg-danger";
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-md border border-border p-3.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-semibold",
									children: f.label
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3 text-xs text-muted-foreground",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
											"weight ",
											f.weight,
											"%"
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-1 font-semibold tabular-nums text-foreground",
											children: [
												f.score,
												"/100 ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trend, { className: "size-3.5" })
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "tabular-nums",
											children: [
												"+",
												totalWeight ? (f.score * f.weight / totalWeight).toFixed(1) : "0.0",
												" pts"
											]
										})
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-2 h-1.5 w-full overflow-hidden rounded-full bg-muted",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: `h-full rounded-full ${tone}`,
									style: { width: `${f.score}%` }
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-xs text-muted-foreground",
								children: f.reason
							})
						]
					}, f.id);
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between rounded-md bg-brand-soft/60 px-3.5 py-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-semibold text-brand",
						children: "Weighted composite score"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "font-display text-lg font-semibold tabular-nums text-brand",
						children: [weighted.toFixed(0), "/100"]
					})]
				})]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
			title: `Why this site is rated ${site.risk} risk`,
			description: "Reasoning generated from the factors above.",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mb-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RiskChip, { value: site.risk })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "space-y-3",
					children: site.riskReasons.map((r, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex gap-2.5 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "mt-1.5 size-1.5 shrink-0 rounded-full bg-brand" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-muted-foreground",
							children: r
						})]
					}, i))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-5 space-y-1.5 rounded-md border border-border p-3.5 text-xs text-muted-foreground",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-semibold text-foreground",
							children: "Banding rules"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "80 – 100 → Low risk · 60 – 79 → Medium risk · below 60 → High risk" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Any active Critical non-conformity escalates the band to High regardless of score." })
					]
				})
			]
		})]
	});
}
var meta = {
	Verify: {
		title: "Verify section",
		prompt: "Confirm the evidence supports compliance. Add a reviewer note for the audit trail.",
		cta: "Record verification"
	},
	Reject: {
		title: "Reject section",
		prompt: "State the deficiency. The organisation will see this reason.",
		cta: "Record rejection"
	},
	"Request Inspection": {
		title: "Request inspection",
		prompt: "Describe what the field inspector should verify on site.",
		cta: "Raise inspection request"
	},
	Flag: {
		title: "Flag for escalation",
		prompt: "Flagging keeps the site under review and notifies the miner. They see this note on their dashboard and must address it.",
		cta: "Flag section"
	}
};
function ReviewActions({ siteId, section, onRequestInfo, size = "sm" }) {
	const { decideSection } = useStore();
	const [open, setOpen] = (0, import_react.useState)(null);
	const [note, setNote] = (0, import_react.useState)("");
	const [submitting, setSubmitting] = (0, import_react.useState)(false);
	const submit = async () => {
		if (!open) return;
		setSubmitting(true);
		try {
			await decideSection(siteId, section, open, note.trim());
			toast.success(`${open} recorded`, { description: `${section} section updated on ${siteId}.` });
			setNote("");
			setOpen(null);
		} catch (err) {
			toast.error("Could not record decision", { description: err instanceof Error ? err.message : "Please try again." });
		} finally {
			setSubmitting(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-wrap gap-2",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				size,
				onClick: () => setOpen("Verify"),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-4" }), " Verify"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				size,
				variant: "outline",
				onClick: () => setOpen("Reject"),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "size-4" }), " Reject"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				size,
				variant: "outline",
				onClick: onRequestInfo,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "size-4" }), " Request information"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				size,
				variant: "outline",
				onClick: () => setOpen("Request Inspection"),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HardHat, { className: "size-4" }), " Request inspection"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				size,
				variant: "outline",
				className: "text-danger-foreground",
				onClick: () => setOpen("Flag"),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "size-4" }), " Flag"]
			})
		]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open: open !== null,
		onOpenChange: (v) => !v && setOpen(null),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, { children: open && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: meta[open].title }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: meta[open].prompt })] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
					htmlFor: "decision-note",
					children: "Reviewer note"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
					id: "decision-note",
					rows: 4,
					value: note,
					onChange: (e) => setNote(e.target.value),
					placeholder: "e.g. Lease certificate and fee receipt cross-checked against cadastre record."
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "ghost",
				onClick: () => setOpen(null),
				children: "Cancel"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				onClick: () => void submit(),
				disabled: submitting,
				children: submitting ? "Saving…" : meta[open].cta
			})] })
		] }) })
	})] });
}
/** YYYY-MM-DD, `n` days from today. Default due date for new requests. */
function inDays(n) {
	const d = /* @__PURE__ */ new Date();
	d.setDate(d.getDate() + n);
	return d.toISOString().slice(0, 10);
}
function RequestInfoDialog({ open, onOpenChange, siteId, section, requestedFrom }) {
	const { requestInformation } = useStore();
	const [subject, setSubject] = (0, import_react.useState)("");
	const [details, setDetails] = (0, import_react.useState)("");
	const [dueBy, setDueBy] = (0, import_react.useState)(inDays(14));
	const [priority, setPriority] = (0, import_react.useState)("Normal");
	const [submitting, setSubmitting] = (0, import_react.useState)(false);
	const submit = async () => {
		if (!subject.trim()) {
			toast.error("Add a subject for the information request");
			return;
		}
		setSubmitting(true);
		try {
			await requestInformation({
				siteId,
				section,
				subject: subject.trim(),
				details: details.trim(),
				dueBy,
				priority,
				requestedFrom
			});
			toast.success("Information request sent", { description: `${requestedFrom} notified, due ${dueBy}.` });
			setSubject("");
			setDetails("");
			onOpenChange(false);
		} catch (err) {
			toast.error("Could not send request", { description: err instanceof Error ? err.message : "Please try again." });
		} finally {
			setSubmitting(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sheet, {
		open,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetContent, {
			className: "w-full gap-0 overflow-y-auto sm:max-w-lg",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetTitle, { children: "Request information" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetDescription, { children: [
					"Sent to ",
					requestedFrom,
					" against ",
					siteId,
					" ·",
					" ",
					section === "general" ? "general" : `${section} section`,
					"."
				] })] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4 px-4 pb-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "ri-subject",
								children: "Subject"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "ri-subject",
								value: subject,
								onChange: (e) => setSubject(e.target.value),
								placeholder: "e.g. Certified turbidity results for weeks 33–34"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "ri-details",
								children: "What is required"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
								id: "ri-details",
								rows: 5,
								value: details,
								onChange: (e) => setDetails(e.target.value),
								placeholder: "Specify the documents, dates and accreditation expected."
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-4 sm:grid-cols-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "ri-due",
									children: "Response due by"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "ri-due",
									type: "date",
									value: dueBy,
									onChange: (e) => setDueBy(e.target.value)
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Priority" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
									value: priority,
									onValueChange: (v) => setPriority(v),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
											value: "Low",
											children: "Low"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
											value: "Normal",
											children: "Normal"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
											value: "High",
											children: "High"
										})
									] })]
								})]
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					onClick: () => void submit(),
					disabled: submitting,
					children: submitting ? "Sending…" : "Send request"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "ghost",
					onClick: () => onOpenChange(false),
					children: "Cancel"
				})] })
			]
		})
	});
}
var SOURCE_LABEL = {
	document: "Application document",
	evidence: "Section evidence",
	licence: "Licence record"
};
var SECTION_BY_DOCUMENT_NAME = {
	"certificate of incorporation": "corporate",
	"tax clearance certificate": "corporate",
	"mining licence / right": "licence",
	"environmental management plan": "environmental",
	"proof of rehabilitation bond": "environmental",
	"site survey plan": "site"
};
var normalise = (name) => name.trim().toLowerCase();
var ORGANISATION_DOCUMENT_NAMES = /* @__PURE__ */ new Set(["certificate of incorporation", "tax clearance certificate"]);
var isOrganisationDocumentName = (name) => ORGANISATION_DOCUMENT_NAMES.has(normalise(name));
var isOrganisationFile = (file) => file.source === "document" && isOrganisationDocumentName(file.name);
/**
* Every file a miner submitted that bears on this site's review: the site's
* own section evidence, plus the documents and licences filed against any
* site of the same organisation. Evidence that duplicates a flat document of
* the same name on the same site is dropped in favour of the document, which
* is the copy a reviewer can accept or reject.
*/
function buildSiteFiles({ site, siteNames, documents, licences }) {
	const titles = new Map(site.sections.map((s) => [s.key, s.title]));
	const titleOf = (key) => key ? titles.get(key) ?? key : null;
	const siteName = (id) => siteNames.get(id) ?? "Another site";
	const documentFiles = documents.map((d) => {
		const section = SECTION_BY_DOCUMENT_NAME[normalise(d.name)] ?? null;
		return {
			key: `document:${d.id}`,
			source: "document",
			id: d.id,
			name: d.name,
			category: d.category,
			status: d.status,
			downloadUrl: d.file_url ? downloadDocumentUrl(d.id) : null,
			originalName: d.original_name,
			uploadedBy: d.uploaded_by_name,
			createdAt: d.created_at,
			updatedAt: d.updated_at,
			expiresOn: d.expires_on,
			siteName: siteName(d.site),
			section,
			sectionTitle: titleOf(section)
		};
	});
	const documentNamesHere = new Set(documents.filter((d) => d.site === site.id).map((d) => normalise(d.name)));
	const evidenceFiles = site.sections.flatMap((s) => s.evidence.filter((e) => !documentNamesHere.has(normalise(e.name))).map((e) => ({
		key: `evidence:${e.id}`,
		source: "evidence",
		id: e.id,
		name: e.name,
		category: e.kind,
		status: e.status.toLowerCase(),
		downloadUrl: e.fileUrl ? downloadSiteEvidenceUrl(site.id, e.id) : null,
		originalName: e.originalName,
		uploadedBy: e.uploadedBy,
		createdAt: e.createdAt,
		updatedAt: e.updatedAt,
		expiresOn: null,
		siteName: site.name,
		section: s.key,
		sectionTitle: s.title
	})));
	const byNumber = /* @__PURE__ */ new Map();
	const rank = (l) => (l.file_url ? 2 : 0) + (l.site === site.id ? 1 : 0);
	for (const l of licences) {
		const key = normalise(l.number) || l.id;
		const current = byNumber.get(key);
		if (!current || rank(l) > rank(current)) byNumber.set(key, l);
	}
	const licenceFiles = [...byNumber.values()].map((l) => ({
		key: `licence:${l.id}`,
		source: "licence",
		id: l.id,
		name: `${l.type} ${l.number}`.trim(),
		category: l.authority ? `Issued by ${l.authority}` : "Licence",
		status: l.status,
		downloadUrl: l.file_url ? downloadLicenceUrl(l.id) : null,
		originalName: "",
		uploadedBy: "",
		createdAt: l.created_at,
		updatedAt: l.updated_at,
		expiresOn: l.expires_on,
		siteName: l.site_name || siteName(l.site),
		section: "licence",
		sectionTitle: titleOf("licence")
	}));
	const order = (f) => f.status === "superseded" ? 2 : f.source === "document" && f.status === "pending" ? 0 : 1;
	return [
		...documentFiles,
		...evidenceFiles,
		...licenceFiles
	].sort((a, b) => order(a) - order(b));
}
function Detail({ label, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "text-xs text-muted-foreground",
		children: label
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "break-words text-sm",
		children
	})] });
}
function checklistFor(document, context) {
	const items = [
		`The file is legible, complete, and is genuinely a ${document.name}`,
		`It is issued to ${context.organisationName ? `"${context.organisationName}"` : "the site operator"}`,
		`It relates to ${context.siteName} (${context.siteCode}) at ${context.location}`
	];
	if (context.licence) items.push(`Any licence reference matches ${context.licence}`);
	items.push(document.expiresOn ? `It is valid until ${document.expiresOn} and has not been revoked or superseded` : "It is current: not expired, revoked or superseded");
	return items;
}
/**
* Inline reader for everything a miner submitted for a site: the file rendered
* in the page (PDFs and images), its metadata, a checklist against the site
* record, and Accept / Reject for pending application documents. Accept stays
* locked until the file has loaded and every check is ticked.
*/
function SiteDocumentViewer({ documents, documentId, context, onNavigate, onClose }) {
	const index = documents.findIndex((d) => d.key === documentId);
	const document = index >= 0 ? documents[index] : null;
	const previous = index > 0 ? documents[index - 1] : void 0;
	const next = index >= 0 && index < documents.length - 1 ? documents[index + 1] : void 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open: document != null,
		onOpenChange: (open) => !open && onClose(),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, {
			className: "flex h-[92vh] max-w-[min(96vw,1400px)] flex-col gap-0 overflow-hidden p-0",
			children: document ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ViewerBody, {
				document,
				context,
				position: `${index + 1} of ${documents.length}`,
				onPrevious: previous ? () => onNavigate(previous.key) : void 0,
				onNext: next ? () => onNavigate(next.key) : void 0
			}, document.key) : null
		})
	});
}
function ViewerBody({ document, context, position, onPrevious, onNext }) {
	const fileUrl = document.downloadUrl ? apiUrl(document.downloadUrl) : null;
	const { file, error } = useProtectedFile(fileUrl, document.originalName);
	const review = useReviewMiningDocument();
	const checklist = (0, import_react.useMemo)(() => checklistFor(document, context), [document, context]);
	const [checked, setChecked] = (0, import_react.useState)(() => checklist.map(() => false));
	const [rejecting, setRejecting] = (0, import_react.useState)(false);
	const [reason, setReason] = (0, import_react.useState)("");
	const reviewable = document.source === "document" && document.status === "pending";
	const allChecked = checked.every(Boolean);
	const act = async (status) => {
		try {
			await review.mutateAsync({
				id: document.id,
				status,
				...status === "rejected" ? { notes: reason.trim() } : {}
			});
			toast.success(`${document.name} ${status === "verified" ? "accepted" : "rejected"}`, status === "rejected" ? { description: "The operator has been asked to upload a replacement." } : void 0);
			setRejecting(false);
			setReason("");
			onNext?.();
		} catch (err) {
			toast.error("Could not review this document", { description: err instanceof ApiError ? err.message : "Please try again." });
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, {
		className: "border-b border-border px-5 py-3 pr-12",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-center gap-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
					className: "text-base",
					children: document.name
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusChip, { value: document.status }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-xs text-muted-foreground",
					children: position
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "ml-auto flex items-center gap-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						size: "sm",
						variant: "ghost",
						disabled: !onPrevious,
						onClick: onPrevious,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "size-4" }), " Previous"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						size: "sm",
						variant: "ghost",
						disabled: !onNext,
						onClick: onNext,
						children: ["Next ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "size-4" })]
					})]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogDescription, {
			className: "text-xs",
			children: [
				SOURCE_LABEL[document.source],
				document.sectionTitle ? ` · ${document.sectionTitle}` : "",
				" · ",
				document.siteName,
				context.organisationName ? ` · ${context.organisationName}` : ""
			]
		})]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid min-h-0 flex-1 grid-cols-1 overflow-y-auto lg:grid-cols-[1fr_360px] lg:overflow-hidden",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "min-h-[50vh] border-b border-border lg:min-h-0 lg:border-b-0 lg:border-r",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Preview, {
				file,
				error,
				hasUrl: Boolean(fileUrl),
				name: document.originalName || document.name
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
			className: "space-y-5 overflow-y-auto p-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "space-y-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-semibold uppercase tracking-wide text-muted-foreground",
							children: "File details"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Detail, {
							label: "File name",
							children: document.originalName || "-"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Detail, {
							label: "Category",
							children: document.category || "-"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Detail, {
									label: "Format",
									children: file?.type || "-"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Detail, {
									label: "Size",
									children: file ? formatBytes(file.size) : "-"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Detail, {
									label: "Uploaded",
									children: formatDate(document.createdAt)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Detail, {
									label: "Last updated",
									children: formatDate(document.updatedAt)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Detail, {
									label: "Uploaded by",
									children: document.uploadedBy || "-"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Detail, {
									label: "Expires",
									children: document.expiresOn ?? "-"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Detail, {
									label: "Filed under",
									children: document.sectionTitle ?? "-"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Detail, {
									label: "Filed for site",
									children: document.siteName
								})
							]
						}),
						file ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-2 pt-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								variant: "outline",
								asChild: true,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: file.url,
									target: "_blank",
									rel: "noreferrer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "size-3.5" }), " New tab"]
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								variant: "outline",
								asChild: true,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: file.url,
									download: document.originalName || document.name,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "size-3.5" }), " Download"]
								})
							})]
						}) : null
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-semibold uppercase tracking-wide text-muted-foreground",
						children: "Site record"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Detail, {
								label: "Operator",
								children: context.organisationName ?? "-"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Detail, {
								label: "Mine code",
								children: context.siteCode
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Detail, {
								label: "Licence",
								children: context.licence ?? "-"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Detail, {
								label: "Location",
								children: context.location
							})
						]
					})]
				}),
				reviewable ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-semibold uppercase tracking-wide text-muted-foreground",
							children: "Verify contents"
						}),
						checklist.map((item, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex cursor-pointer items-start gap-2 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
								className: "mt-0.5",
								checked: checked[i] ?? false,
								disabled: !file,
								onCheckedChange: (v) => setChecked((current) => current.map((c, j) => j === i ? v === true : c))
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item })]
						}, item)),
						rejecting ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-muted-foreground",
									children: "Reject this document? The operator is asked to upload a replacement, and sees the reason you give here."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
									rows: 3,
									value: reason,
									onChange: (e) => setReason(e.target.value),
									placeholder: "What is wrong with it, and what should the replacement show?"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										variant: "outline",
										className: "flex-1",
										onClick: () => setRejecting(false),
										children: "Cancel"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										variant: "destructive",
										className: "flex-1",
										disabled: !reason.trim() || review.isPending,
										onClick: () => void act("rejected"),
										children: "Confirm reject"
									})]
								})
							]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								className: "flex-1",
								disabled: !file || !allChecked || review.isPending,
								title: !file ? "Wait for the document to load" : !allChecked ? "Tick every check first" : void 0,
								onClick: () => void act("verified"),
								children: [review.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }) : null, "Accept document"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "outline",
								className: "flex-1",
								disabled: review.isPending,
								onClick: () => setRejecting(true),
								children: "Reject"
							})]
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground",
					children: document.source === "evidence" ? `Section evidence is decided with the section: use Verify or Reject on "${document.sectionTitle ?? "its section"}" once you have read it.` : document.source === "licence" ? `This is the licence record on file (status: ${document.status}). Check it against the licence details in the review header.` : document.status === "superseded" ? "The operator has replaced this copy with a newer upload. It is kept for the record; review the replacement instead." : document.status === "rejected" ? "This document was rejected. The operator has been asked for a replacement, which will appear here for review once uploaded." : `This document has already been marked ${document.status}.`
				})
			]
		})]
	})] });
}
var statusLabel = (status) => status === "superseded" ? "Replaced" : status.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
/** One submitted file, with the action that opens it in the viewer. */
function FileRow({ file, showSection, onOpen }) {
	const awaiting = file.source === "document" && file.status === "pending";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
		className: "flex flex-wrap items-center justify-between gap-3 px-4 py-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-w-0 flex-1",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "text-left text-sm font-medium hover:underline disabled:no-underline",
				disabled: !file.downloadUrl,
				onClick: onOpen,
				children: file.name
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "break-words text-xs text-muted-foreground",
				children: [
					SOURCE_LABEL[file.source],
					showSection && file.sectionTitle ? ` · ${file.sectionTitle}` : "",
					` · ${file.siteName}`,
					file.originalName ? ` · ${file.originalName}` : "",
					file.uploadedBy ? ` · by ${file.uploadedBy}` : ""
				]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusChip, { value: statusLabel(file.status) }), file.downloadUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				size: "sm",
				variant: awaiting ? "default" : "outline",
				onClick: onOpen,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileSearch, { className: "size-3.5" }), awaiting ? "Open & review" : "Open"]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "inline-flex items-center gap-1 text-xs text-muted-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileX, { className: "size-3.5" }), " No file attached"]
			})]
		})]
	});
}
/**
* Every information request raised on this site and what the miner sent back.
* Attached files are ordinary site documents, so "Open" hands them to the
* same viewer where the reviewer verifies or rejects them.
*/
function InfoRequestsPanel({ siteId, onOpenDocument }) {
	const { data } = useInfoRequests({
		page_size: 100,
		site: siteId
	});
	const capabilities = useMiningCapabilities();
	const close = useCloseInfoRequest();
	const requests = data?.results ?? [];
	const onClose = async (id, subject) => {
		try {
			await close.mutateAsync(id);
			toast.success(`Closed "${subject}"`);
		} catch (err) {
			toast.error("Could not close the request", { description: err instanceof ApiError ? err.message : "Please try again." });
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
		title: `Information requests (${requests.length})`,
		description: "What was asked of the operator, and what they sent back for review.",
		bodyClassName: "p-0",
		children: requests.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "px-5 py-4 text-sm text-muted-foreground",
			children: "No information requests raised on this site."
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "divide-y divide-border",
			children: requests.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "space-y-2 px-5 py-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-medium",
								children: r.subject
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-muted-foreground",
								children: [
									"raised by ",
									r.requested_by_name || "desk",
									r.due_by ? ` · due ${r.due_by}` : ""
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusChip, { value: statusLabel(r.status) })]
					}),
					r.details ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: r.details
					}) : null,
					r.status !== "open" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2 rounded-md bg-muted/40 p-3 text-sm",
						children: [
							r.response_message ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: r.response_message }) : null,
							r.response_documents?.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "space-y-1.5",
								children: r.response_documents.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex flex-wrap items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex min-w-0 items-center gap-1.5 text-xs",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paperclip, { className: "size-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "truncate",
											children: d.original_name || d.name
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusChip, { value: statusLabel(d.status) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											size: "sm",
											variant: "outline",
											onClick: () => onOpenDocument(d.id),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileSearch, { className: "size-3.5" }), d.status === "pending" ? "Open & review" : "Open"]
										})]
									})]
								}, d.id))
							}) : null,
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-muted-foreground",
								children: [r.response_by_name ? `${r.response_by_name} · ` : "", r.response_at ? new Date(r.response_at).toLocaleString() : ""]
							})
						]
					}) : null,
					r.status === "responded" && capabilities.data?.can_decide ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						size: "sm",
						variant: "outline",
						disabled: close.isPending,
						onClick: () => void onClose(r.id, r.subject),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-3.5" }), " Accept response & close"]
					}) : null
				]
			}, r.id))
		})
	});
}
/**
* The full mine review for one site: submitted documents, the ten review
* sections with reviewer actions, the score breakdown, information requests
* and field records. Used on its own page and inside a claimed application.
*/
function SiteReview({ siteId, embedded = false, siteDocumentsOnly = false }) {
	const { nonConformities, inspections, organisations, licences, samples, sites } = useStore();
	const { site, isLoading } = useSiteDetail(siteId);
	const [tab, setTab] = (0, import_react.useState)("corporate");
	const [infoFor, setInfoFor] = (0, import_react.useState)(null);
	const [openDocumentId, setOpenDocumentId] = (0, import_react.useState)(null);
	const orgId = site?.orgId ?? "";
	const orgSites = (0, import_react.useMemo)(() => orgId ? sites.filter((s) => s.orgId === orgId) : [], [sites, orgId]);
	const siteIds = (0, import_react.useMemo)(() => {
		const ids = new Set(orgSites.map((s) => s.id));
		ids.add(siteId);
		return [...ids].sort();
	}, [orgSites, siteId]);
	const siteFiles = useSiteFiles(siteIds);
	const otherSites = useQueries({ queries: orgSites.filter((s) => s.id !== siteId).map((s) => ({
		queryKey: miningKeys.site(s.id),
		queryFn: () => getMineSite(s.id)
	})) });
	const files = (0, import_react.useMemo)(() => {
		if (!site) return [];
		const siteNames = new Map(orgSites.map((s) => [s.id, s.name]));
		siteNames.set(site.id, site.name);
		const all = buildSiteFiles({
			site,
			siteNames,
			documents: siteFiles.documents,
			licences: siteFiles.licences
		});
		const known = new Set(all.map((f) => f.key));
		for (const query of otherSites) {
			if (!query.data) continue;
			const other = toMineSiteDetail(query.data);
			const extra = buildSiteFiles({
				site: other,
				siteNames,
				documents: siteFiles.documents.filter((d) => d.site === other.id),
				licences: []
			}).filter((f) => f.source === "evidence" && !known.has(f.key));
			for (const f of extra) {
				known.add(f.key);
				all.push(f);
			}
		}
		return siteDocumentsOnly ? all.filter((f) => !isOrganisationFile(f)) : all;
	}, [
		site,
		orgSites,
		siteFiles.documents,
		siteFiles.licences,
		siteDocumentsOnly,
		otherSites
	]);
	if (!site) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
		title: isLoading ? "Loading site…" : "Site not found",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted-foreground",
			children: isLoading ? "Fetching the mine review record." : `No site matches ${siteId}.`
		}), !isLoading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			asChild: true,
			className: "mt-4",
			variant: "outline",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/mining/sites",
				children: "Back to sites"
			})
		})]
	});
	const org = organisations.find((o) => o.id === site.orgId);
	const lic = licences.find((l) => l.siteId === site.id);
	const awaitingReview = files.filter((f) => f.source === "document" && f.status === "pending");
	const unfiled = files.filter((f) => f.section === null);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		embedded ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			eyebrow: org?.name ?? "Organisation",
			title: `${site.name}: mine review`,
			description: "Section-by-section review with evidence, reviewer decisions and an explainable compliance score."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
			title: embedded ? `Mining site: ${site.name}` : "Review header",
			...embedded ? { className: "mt-5" } : {},
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Mine code",
						value: site.code
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Mineral",
						value: site.mineral
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Licence",
						value: lic ? `${lic.number} (${lic.type})` : "-"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Licence status",
						children: lic ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusChip, { value: lic.status }) : null
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Location",
						value: `${site.lga}, ${site.state} State`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Compliance score",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScorePill, { score: site.complianceScore })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Risk",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RiskChip, { value: site.risk })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Status",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusChip, { value: site.status === "Operational" ? "Verified" : site.status })
					})
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
			title: `Submitted documents (${files.length})`,
			description: awaitingReview.length ? `${awaitingReview.length} awaiting your review. Everything the operator filed for ${org?.name ?? "this organisation"}, across all of its sites.` : `Everything the operator filed for ${org?.name ?? "this organisation"}, across all of its sites.`,
			className: "mt-5",
			bodyClassName: "p-0",
			children: siteFiles.isLoading && files.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "px-5 py-6 text-sm text-muted-foreground",
				children: "Loading submitted documents…"
			}) : files.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "px-5 py-6 text-sm text-muted-foreground",
				children: "The operator has not uploaded any documents yet."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "divide-y divide-border",
				children: files.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileRow, {
					file: f,
					showSection: true,
					onOpen: () => setOpenDocumentId(f.key)
				}, f.key))
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-5 grid gap-5 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				title: "Review sections",
				description: "Evidence and reviewer decision per section.",
				bodyClassName: "p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
					value: tab,
					onValueChange: setTab,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsList, {
						className: "flex h-auto flex-wrap justify-start gap-1",
						children: site.sections.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: s.key,
							className: "text-xs",
							children: s.title
						}, s.key))
					}), site.sections.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsContent, {
						value: s.key,
						className: "mt-4 space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-base font-semibold",
										children: s.title
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-muted-foreground",
										children: s.summary || "No summary has been provided for this section."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-1 text-xs text-muted-foreground",
										children: [
											"Weight ",
											s.weight,
											"% · Section score ",
											s.score,
											"/100"
										]
									})
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusChip, { value: s.status })]
							}),
							s.decidedBy ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-md border border-border bg-muted/40 p-3 text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
									"Last decision by ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-medium",
										children: s.decidedBy
									}),
									s.decidedAt ? ` on ${new Date(s.decidedAt).toLocaleString()}` : ""
								] }), s.decisionNote ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-muted-foreground",
									children: s.decisionNote
								}) : null]
							}) : null,
							s.fields.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid gap-4 sm:grid-cols-2",
								children: s.fields.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: f.label,
									value: f.value
								}, f.label))
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted-foreground",
								children: "The miner has not submitted any answers for this section yet."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-md border border-border",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "border-b border-border px-4 py-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground",
									children: "Documents for this section"
								}), (() => {
									const sectionFiles = files.filter((f) => f.section === s.key);
									return sectionFiles.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
										className: "divide-y divide-border",
										children: sectionFiles.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileRow, {
											file: f,
											showSection: false,
											onOpen: () => setOpenDocumentId(f.key)
										}, f.key))
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "px-4 py-3 text-sm text-muted-foreground",
										children: ["No documents were filed under this section.", unfiled.length ? ` ${unfiled.length} other document${unfiled.length > 1 ? "s are" : " is"} listed under Submitted documents above.` : ""]
									});
								})()]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReviewActions, {
								siteId: site.id,
								section: s.key,
								onRequestInfo: () => setInfoFor(s.key)
							})
						]
					}, s.key))]
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRequestsPanel, {
						siteId: site.id,
						onOpenDocument: (id) => setOpenDocumentId(`document:${id}`)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScoreBreakdown, { site }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GeoPanel, { site }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
						title: "Inspections",
						bodyClassName: "p-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "divide-y divide-border",
							children: inspections.filter((i) => i.siteId === site.id).map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "px-5 py-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-mono text-xs",
											children: i.ref
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusChip, { value: i.result ?? i.status })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-1 text-sm",
										children: [
											i.type,
											" · ",
											i.scheduled
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted-foreground",
										children: i.inspector
									})
								]
							}, i.id))
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
						title: "Samples & lab results",
						bodyClassName: "p-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "divide-y divide-border",
							children: samples.filter((s) => s.siteId === site.id).map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "px-5 py-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-mono text-xs",
											children: s.ref
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusChip, { value: s.status })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-1 text-sm",
										children: [
											"Li2O ",
											s.li2o,
											"% · ",
											s.lab
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs text-muted-foreground",
										children: ["Collected ", s.collected]
									})
								]
							}, s.id))
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteDocumentViewer, {
						documents: files,
						documentId: openDocumentId,
						context: {
							siteName: site.name,
							siteCode: site.code,
							organisationName: org?.name ?? null,
							licence: lic ? `${lic.number} (${lic.type})` : null,
							location: `${site.lga}, ${site.state} State`
						},
						onNavigate: setOpenDocumentId,
						onClose: () => setOpenDocumentId(null)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
						title: "Non-conformities",
						bodyClassName: "p-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "divide-y divide-border",
							children: nonConformities.filter((n) => n.siteId === site.id).map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "px-5 py-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-mono text-xs",
											children: n.ref
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusChip, { value: n.severity })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-sm font-medium",
										children: n.title
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs text-muted-foreground",
										children: [
											n.status,
											" · due ",
											n.deadline
										]
									})
								]
							}, n.id))
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "px-5 py-4",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								size: "sm",
								variant: "outline",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/mining/nonconformities",
									children: "Open non-conformity tracking"
								})
							})
						})]
					})
				]
			})]
		}),
		infoFor ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RequestInfoDialog, {
			siteId: site.id,
			section: infoFor,
			open: infoFor !== null,
			onOpenChange: (o) => setInfoFor(o ? infoFor : null),
			requestedFrom: org?.name ?? "Operator"
		}) : null
	] });
}
//#endregion
export { isOrganisationDocumentName as a, buildSiteFiles as i, SiteDocumentViewer as n, isOrganisationFile as o, SiteReview as r, FileRow as t };
