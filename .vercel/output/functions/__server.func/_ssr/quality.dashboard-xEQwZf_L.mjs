import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { Jt as Clock, Tn as ArrowUpRight, d as TriangleAlert, in as CircleCheck } from "../_libs/lucide-react.mjs";
import { n as roleMeta, r as useBeldium } from "./store-CTEtNGpf.mjs";
import { t as AppShell } from "./shell-DFL8kWJu.mjs";
import { a as SectionTitle, c as Surface, i as Pill, n as Field, o as Stat, r as PageHeader, s as StatusPill, t as EmptyState } from "./ui-DNnJ0tjK.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/quality.dashboard-xEQwZf_L.js
var import_jsx_runtime = require_jsx_runtime();
function DashboardPage() {
	const { user, state } = useBeldium();
	if (!user) return null;
	const { applications, samples, certificates, nonConformities } = state;
	const openApps = applications.filter((a) => a.status !== "approved" && a.status !== "rejected");
	const openFlags = applications.flatMap((a) => a.riskFlags.filter((f) => !f.resolved));
	const openNcrs = nonConformities.filter((n) => n.status !== "closed");
	const pendingResults = samples.filter((s) => s.results.some((r) => r.verdict === "pending"));
	const role = user.role;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			eyebrow: roleMeta[role].label,
			title: `Good day, ${user.name.split(" ")[0]}`,
			description: roleMeta[role].tagline,
			actions: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
				tone: "info",
				children: user.org
			})
		}),
		role === "operator" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-4 sm:grid-cols-2 xl:grid-cols-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Open applications",
					value: openApps.length,
					sub: "awaiting operator action"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Unresolved risk flags",
					value: openFlags.length,
					sub: "across all partners"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Documents pending",
					value: applications.flatMap((a) => a.documents).filter((d) => d.status === "pending").length,
					sub: "verification required"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Open non-conformities",
					value: openNcrs.length,
					sub: "CAPA supervision"
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-6 grid gap-6 xl:grid-cols-[1.4fr_1fr]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Surface, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
				title: "Verification queue",
				hint: "Quality & Control Partner applications assigned to your desk",
				action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/quality/applications",
					className: "text-sm font-medium text-link hover:underline",
					children: "Open queue"
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "divide-y divide-border",
				children: openApps.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
					title: "Queue clear",
					hint: "No applications awaiting action."
				}) : openApps.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/quality/applications/$id",
					params: { id: a.id },
					className: "flex flex-wrap items-center justify-between gap-3 px-6 py-4 transition hover:bg-accent/50",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-sm font-semibold text-navy",
							children: a.organisation.legalName
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-muted-foreground",
							children: [
								a.ref,
								" · submitted ",
								a.submittedAt,
								" · ",
								a.organisation.country
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Pill, {
							tone: a.riskScore > 50 ? "danger" : a.riskScore > 25 ? "warning" : "success",
							children: ["risk ", a.riskScore]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, { value: a.status })]
					})]
				}, a.id))
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Surface, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
				title: "Live risk signals",
				hint: "Automatically screened, operator adjudicated"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "divide-y divide-border",
				children: openFlags.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { title: "No open flags" }) : openFlags.slice(0, 6).map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex gap-3 px-6 py-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: f.severity === "high" ? "mt-0.5 size-4 shrink-0 text-danger-foreground" : "mt-0.5 size-4 shrink-0 text-warning-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-medium text-navy",
						children: f.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-0.5 text-xs text-muted-foreground",
						children: f.detail
					})] })]
				}, f.id))
			})] })]
		})] }) : null,
		role === "partner" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-4 sm:grid-cols-2 xl:grid-cols-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Samples in lab",
					value: samples.filter((s) => ["received", "testing"].includes(s.status)).length,
					sub: "received or under test"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Results pending",
					value: pendingResults.length,
					sub: "awaiting analyst entry"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Certificates issued",
					value: certificates.filter((c) => c.displayStatus === "valid").length,
					sub: "active and verifiable"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Open CAPAs",
					value: openNcrs.length,
					sub: "corrective actions due"
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-6 grid gap-6 xl:grid-cols-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Surface, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
				title: "Bench workload",
				action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/quality/samples",
					className: "text-sm font-medium text-link hover:underline",
					children: "All samples"
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "divide-y divide-border",
				children: samples.filter((s) => s.status !== "certified").map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/quality/samples/$id",
					params: { id: s.id },
					className: "flex items-center justify-between gap-3 px-6 py-4 hover:bg-accent/50",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-semibold text-navy",
						children: s.ref
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-muted-foreground",
						children: [
							s.material,
							" · lot ",
							s.lot
						]
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, { value: s.status })]
				}, s.id))
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Surface, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
					title: "Accreditation health",
					hint: "Your listing on the Beldium partner register"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
					className: "grid gap-4 px-6 py-5 sm:grid-cols-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Accreditation",
							value: "ISO/IEC 17025:2017 (BELAC 268-TEST)"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Valid until",
							value: "2027-02-28"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Proficiency",
							value: "Round 2026-A satisfactory"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Listing status",
							value: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, { value: "in_review" })
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-6 mb-6 rounded-2xl bg-warning/15 p-4 text-xs text-warning-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-semibold",
						children: "Action required"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1",
						children: "Your 3TG export handling permit has expired. 3TG intake is suspended until renewal evidence is filed under NCR-2026-018."
					})]
				})
			] })]
		})] }) : null,
		role === "miner" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-4 sm:grid-cols-2 xl:grid-cols-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Lots registered",
					value: samples.length,
					sub: "this quarter"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "In transit",
					value: samples.filter((s) => s.status === "in_transit").length,
					sub: "custody open"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Under test",
					value: samples.filter((s) => s.status === "testing").length,
					sub: "at partner lab"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Certified",
					value: samples.filter((s) => s.status === "certified").length,
					sub: "buyer-ready"
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Surface, {
			className: "mt-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
				title: "My lots",
				hint: "Register a sample and follow it to certification",
				action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/quality/samples",
					className: "text-sm font-medium text-link hover:underline",
					children: "Register sample"
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "divide-y divide-border",
				children: samples.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/quality/samples/$id",
					params: { id: s.id },
					className: "flex flex-wrap items-center justify-between gap-3 px-6 py-4 hover:bg-accent/50",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm font-semibold text-navy",
						children: [
							s.lot,
							" · ",
							s.ref
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-muted-foreground",
						children: [
							s.mineSite,
							" · ",
							s.massKg,
							" kg · ",
							s.material
						]
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Pill, {
							tone: "info",
							children: [s.custody.length, " custody events"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, { value: s.status })]
					})]
				}, s.id))
			})]
		})] }) : null,
		role === "buyer" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-4 sm:grid-cols-2 xl:grid-cols-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Incoming lots",
					value: samples.length,
					sub: "matched to your specs"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Spec conformant",
					value: samples.filter((s) => s.qualityReview?.verdict === "pass").length,
					sub: "full pass"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Concession needed",
					value: samples.filter((s) => s.qualityReview?.verdict === "conditional").length,
					sub: "conditional results"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Active certificates",
					value: certificates.filter((c) => c.displayStatus === "valid").length,
					sub: "verifiable"
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Surface, {
			className: "mt-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
				title: "Specification matching",
				hint: "How delivered material performs against your purchase specifications"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "divide-y divide-border",
				children: samples.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/quality/samples/$id",
					params: { id: s.id },
					className: "flex flex-wrap items-center justify-between gap-3 px-6 py-4 hover:bg-accent/50",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm font-semibold text-navy",
						children: [
							s.ref,
							" · ",
							s.material
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-muted-foreground",
						children: [
							s.origin,
							" · supplier ",
							s.minerOrg
						]
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [s.qualityReview ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, { value: s.qualityReview.verdict }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
							tone: "neutral",
							children: "awaiting review"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "size-4 text-link" })]
					})]
				}, s.id))
			})]
		})] }) : null,
		role === "regulator" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-4 sm:grid-cols-2 xl:grid-cols-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Registered partners",
					value: applications.filter((a) => a.status === "approved").length,
					sub: "approved listings"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Applications in flight",
					value: openApps.length,
					sub: "under operator review"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Certificates in market",
					value: certificates.length,
					sub: `${certificates.filter((c) => c.status === "revoked").length} revoked`
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Open non-conformities",
					value: openNcrs.length,
					sub: "supervised remediation"
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-6 grid gap-6 xl:grid-cols-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Surface, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
				title: "Oversight register",
				hint: "Read-only view of partner standing"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "divide-y divide-border",
				children: applications.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/quality/applications/$id",
					params: { id: a.id },
					className: "flex items-center justify-between gap-3 px-6 py-4 hover:bg-accent/50",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-semibold text-navy",
						children: a.organisation.legalName
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-muted-foreground",
						children: [
							a.laboratory.accreditationBody,
							" · ",
							a.organisation.country
						]
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, { value: a.status })]
				}, a.id))
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Surface, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
				title: "Chain integrity",
				hint: "Custody seals recorded across monitored lots"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "divide-y divide-border",
				children: samples.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-3 px-6 py-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-semibold text-navy",
						children: s.ref
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: s.origin
					})] }), s.custody.every((c) => c.sealIntact) ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Pill, {
						tone: "success",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-3" }), " seals intact"]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
						tone: "danger",
						children: "seal breach"
					})]
				}, s.id))
			})] })]
		})] }) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Surface, {
			className: "mt-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
				title: "Recent activity",
				hint: "Immutable actions recorded against your visibility scope"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "divide-y divide-border",
				children: [...applications.flatMap((a) => a.audit.map((e) => ({
					...e,
					ctx: a.ref
				}))), ...samples.flatMap((s) => s.audit.map((e) => ({
					...e,
					ctx: s.ref
				})))].sort((a, b) => a.at < b.at ? 1 : -1).slice(0, 6).map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-2 px-6 py-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "size-4 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm text-navy",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-medium",
									children: e.actor
								}),
								": ",
								e.action
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-muted-foreground",
							children: [
								e.ctx,
								" · ",
								e.detail
							]
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs text-muted-foreground",
						children: e.at
					})]
				}, e.id + e.ctx))
			})]
		})
	] });
}
var SplitComponent = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DashboardPage, {}) });
//#endregion
export { SplitComponent as component };
