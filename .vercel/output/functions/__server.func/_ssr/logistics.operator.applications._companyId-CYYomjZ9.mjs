import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as ApiError } from "./client-CU6z9Orn.mjs";
import { S as useNavigate, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { At as FileText, C as ShieldCheck, Cn as Ban, Gt as Download, Ht as Eye, I as RefreshCw, Q as MessageSquarePlus, X as MessageSquareWarning, _t as History, in as CircleCheck, r as Users, t as X, u as Truck, v as Sparkles, vn as Building2, wn as BadgeCheck } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { a as YAxis, c as CartesianGrid, f as PolarAngleAxis, g as Tooltip, h as ResponsiveContainer, l as Bar, o as XAxis, p as PolarGrid, r as BarChart, t as RadarChart, u as Radar } from "../_libs/recharts+[...].mjs";
import { d as useDocumentNotes } from "./logistics-queries-B4RY_B5Z.mjs";
import { n as DOMAIN_LABEL, r as useApp } from "./store-CYv43-VL.mjs";
import { t as logisticsDocumentCatalogue } from "./logistics-Cwdegqg-.mjs";
import { a as KeyValue, c as Pill, d as RiskBadge, f as ScoreBar, i as DocStatusBadge, m as StatusBadge, n as CheckStatusBadge, o as PageHeader, r as ComplianceBanner, s as Panel, t as AppShell } from "./AppShell-Bs0XCgDv.mjs";
import { r as Route$1, t as REQUEST_REASONS } from "./logistics.operator.applications._companyId-DWugV0W3.mjs";
import { t as DeclaredProfilePanels } from "./declared-profile-BLCngujq.mjs";
import { t as ConditionList } from "./conditions-BSgh2fuD.mjs";
import { a as servicesMentionMinerals, i as mineralState, n as MineralScore, r as declarationOf, t as MineralDeclarationView } from "./mineral-DxBAnWnU.mjs";
import { i as useProtectedFile, t as Preview } from "./file-preview-BHsLAdDS.mjs";
import { a as missingVerificationFields, i as encodeVerification, n as VERIFICATION_METHODS, o as parseVerification, r as VerificationRecordView, t as VERIFICATION_DECISIONS } from "./verification-C2inXAY6.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/logistics.operator.applications._companyId-CYYomjZ9.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var describeError = (err) => err instanceof ApiError || err instanceof Error ? err.message : "Please try again.";
var TABS = [
	{
		key: "overview",
		label: "Company profile"
	},
	{
		key: "review",
		label: "Compliance checks"
	},
	{
		key: "documents",
		label: "Document review"
	},
	{
		key: "risk",
		label: "Score & risk"
	},
	{
		key: "requests",
		label: "Information requests"
	},
	{
		key: "decision",
		label: "Approval decision"
	},
	{
		key: "activity",
		label: "Activity"
	}
];
function CompanyReview() {
	const { companyId } = Route$1.useParams();
	const { tab } = Route$1.useSearch();
	const navigate = useNavigate();
	const { companies, startReview } = useApp();
	const [starting, setStarting] = import_react.useState(false);
	const company = companies.find((c) => c.id === companyId);
	if (!company) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		role: "operator",
		breadcrumbs: [{
			label: "Applications",
			to: "/logistics/operator/applications"
		}, { label: "Unknown" }],
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "text-sm text-muted-foreground",
			children: [
				"No application found for ",
				companyId,
				".",
				" ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/logistics/operator/applications",
					className: "text-[var(--link)] hover:underline",
					children: "Back to applications"
				})
			]
		}) })
	});
	const setTab = (t) => navigate({
		to: "/logistics/operator/applications/$companyId",
		params: { companyId },
		search: { tab: t }
	});
	const rich = company.checks.length > 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, {
		role: "operator",
		breadcrumbs: [
			{
				label: "Compliance Operations",
				to: "/logistics/operator"
			},
			{
				label: "Applications",
				to: "/logistics/operator/applications"
			},
			{ label: company.name }
		],
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
				title: company.name,
				description: `${company.id} · ${company.rcNumber} · ${company.location}, ${company.state} · submitted ${company.submitted}`,
				actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: company.status }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RiskBadge, {
						risk: company.risk,
						score: company.riskScore
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						disabled: starting || company.claim === "other" || company.status === "Not Submitted",
						title: company.status === "Not Submitted" ? "The company has not submitted its application yet" : company.claim === "other" ? `Claimed by ${company.reviewer}` : void 0,
						onClick: () => {
							if (company.status !== "Pending Review" && company.claim === "mine") {
								setTab("review");
								return;
							}
							setStarting(true);
							startReview(company.id).then(() => {
								toast.success("Review started");
								setTab("review");
							}).catch((err) => toast.error("The review could not be started", { description: describeError(err) })).finally(() => setStarting(false));
						},
						className: "inline-flex items-center gap-1.5 rounded-lg bg-[var(--brand)] px-3 py-2 text-xs font-medium text-white hover:bg-[var(--brand)]/90 disabled:opacity-40",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-3.5 w-3.5" }),
							" ",
							company.status === "Not Submitted" ? "Not submitted yet" : company.claim === "other" ? `Claimed by ${company.reviewer}` : company.claim === "none" ? "Claim & start review" : "Start / resume review"
						]
					})
				] })
			}),
			(company.restrictions ?? []).length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ComplianceBanner, {
				tone: "warning",
				title: `Restriction active: ${(company.restrictions ?? []).map((r) => r.scope).join(", ")}`,
				body: (company.restrictions ?? []).map((r) => r.reason).join(" · ")
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mb-5 flex gap-1 overflow-x-auto rounded-xl border border-border bg-card p-1",
				children: TABS.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setTab(t.key),
					className: cn("rounded-lg px-3.5 py-2 text-xs font-medium whitespace-nowrap transition", tab === t.key ? "bg-[var(--brand)] text-white" : "text-muted-foreground hover:bg-muted hover:text-[var(--brand)]"),
					children: t.label
				}, t.key))
			}),
			!rich && tab !== "requests" && tab !== "decision" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
				title: "Summary record",
				description: "This operator holds a summary compliance record in the prototype dataset.",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyValue, { items: [
					{
						label: "Registered name",
						value: company.name
					},
					{
						label: "RC number",
						value: company.rcNumber
					},
					{
						label: "Head office",
						value: `${company.location}, ${company.state}`
					},
					{
						label: "Fleet",
						value: `${company.fleetSize} vehicles`
					},
					{
						label: "Drivers",
						value: `${company.driverCount}`
					},
					{
						label: "Reviewer",
						value: company.reviewer
					},
					{
						label: "Compliance score",
						value: `${company.riskScore} / 100`
					},
					{
						label: "Services",
						value: company.services.join(", ")
					},
					{
						label: "Annual tonnage",
						value: company.annualTonnage
					}
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScoreBar, {
							label: "Fleet",
							value: company.scores.fleet
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScoreBar, {
							label: "Drivers",
							value: company.scores.drivers
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScoreBar, {
							label: "Insurance",
							value: company.scores.insurance
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScoreBar, {
							label: "Safety",
							value: company.scores.safety
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MineralScore, { company })
					]
				})]
			}) : null,
			rich && tab === "overview" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OverviewTab, { company }) : null,
			rich && tab === "review" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChecksTab, { company }) : null,
			rich && tab === "documents" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DocumentsTab, { company }) : null,
			rich && tab === "risk" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RiskTab, { company }) : null,
			tab === "requests" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RequestsTab, { company }) : null,
			tab === "decision" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DecisionTab, { company }) : null,
			rich && tab === "activity" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActivityTab, { company }) : null
		]
	});
}
function OverviewTab({ company }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-4 xl:grid-cols-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-4 xl:col-span-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
					title: "Company information",
					description: "Verified against Corporate Affairs Commission records",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyValue, { items: [
						{
							label: "Registered name",
							value: company.name
						},
						{
							label: "RC number",
							value: company.rcNumber
						},
						{
							label: "Beldium ID",
							value: company.id
						},
						{
							label: "Incorporated",
							value: company.incorporated
						},
						{
							label: "Head office",
							value: `${company.location}, ${company.state}`
						},
						{
							label: "Country",
							value: company.country
						},
						{
							label: "Primary contact",
							value: company.contactName
						},
						{
							label: "Email",
							value: company.contactEmail
						},
						{
							label: "Phone",
							value: company.contactPhone
						},
						{
							label: "Website",
							value: company.website
						},
						{
							label: "Employees",
							value: company.employees
						},
						{
							label: "Annual tonnage",
							value: company.annualTonnage
						}
					] })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DeclaredProfilePanels, { company }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
					title: "Operating locations",
					bodyClassName: "p-0",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "divide-y divide-border",
						children: company.operatingLocations.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex items-start gap-3 px-5 py-3.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, { className: "mt-0.5 h-4 w-4 text-[var(--link)]" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm font-medium text-[var(--brand)]",
										children: l.name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted-foreground",
										children: l.address
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
									tone: "info",
									children: l.type
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Pill, { children: [l.staff, " staff"] })
							]
						}, l.name))
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-4 md:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
						title: "Fleet snapshot",
						bodyClassName: "p-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "divide-y divide-border text-sm",
							children: company.vehicles.slice(0, 5).map((v) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex items-center gap-3 px-5 py-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Truck, { className: "h-4 w-4 text-[var(--link)]" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0 flex-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-medium text-[var(--brand)]",
											children: v.registration
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs text-muted-foreground",
											children: [
												v.make,
												" ",
												v.model,
												" · ",
												v.type
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
										tone: v.status === "Compliant" ? "success" : v.status === "Attention" ? "warning" : "danger",
										children: v.status
									})
								]
							}, v.id))
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
						title: "Driver snapshot",
						bodyClassName: "p-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "divide-y divide-border text-sm",
							children: company.drivers.slice(0, 5).map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex items-center gap-3 px-5 py-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "h-4 w-4 text-[var(--link)]" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0 flex-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-medium text-[var(--brand)]",
											children: d.name
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs text-muted-foreground",
											children: [
												d.licenceClass,
												" · expires ",
												d.licenceExpiry
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
										tone: d.status === "Compliant" ? "success" : d.status === "Attention" ? "warning" : "danger",
										children: d.status
									})
								]
							}, d.id))
						})
					})]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
					title: "Compliance score",
					description: "Weighted across nine domains",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-4 flex items-end gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-display text-4xl leading-none font-semibold text-[var(--brand)]",
									children: company.riskScore
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "pb-1 text-sm text-muted-foreground",
									children: "/ 100"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "ml-auto pb-1",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RiskBadge, { risk: company.risk })
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScoreBar, {
									label: "Fleet compliance",
									value: company.scores.fleet
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScoreBar, {
									label: "Driver compliance",
									value: company.scores.drivers
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScoreBar, {
									label: "Insurance",
									value: company.scores.insurance
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScoreBar, {
									label: "Health & safety",
									value: company.scores.safety
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MineralScore, { company })
							]
						}),
						mineralState(company).warning ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 rounded-lg bg-[var(--warning)]/15 px-3 py-2 text-xs text-[var(--warning-foreground)]",
							children: mineralState(company).warning
						}) : null
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
					title: "Services offered",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-wrap gap-2",
						children: company.services.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
							tone: "info",
							children: s
						}, s))
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
					title: "Case details",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyValue, { items: [
						{
							label: "Reviewer",
							value: company.reviewer
						},
						{
							label: "Submitted",
							value: company.submitted
						},
						{
							label: "Last activity",
							value: company.lastActivity
						}
					] })
				})
			]
		})]
	});
}
function ChecksTab({ company }) {
	const { reviewSection } = useApp();
	const [openKey, setOpenKey] = import_react.useState(company.checks[0]?.key ?? "");
	const signedOff = company.checks.filter((c) => c.reviewNotes);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-4 xl:grid-cols-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "space-y-3 xl:col-span-2",
			children: company.checks.map((section) => {
				const open = openKey === section.key;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "overflow-hidden rounded-xl border border-border bg-card",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setOpenKey(open ? "" : section.key),
						className: "flex w-full items-center gap-3 px-5 py-4 text-left",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "grid h-8 w-8 place-items-center rounded-lg bg-[var(--brand-soft)] text-[var(--brand)]",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BadgeCheck, { className: "h-4 w-4" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block font-display text-sm font-semibold text-[var(--brand)]",
									children: section.label
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-xs text-muted-foreground",
									children: section.description
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "hidden text-xs text-muted-foreground sm:block",
								children: [section.score, "%"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckStatusBadge, { status: section.status })
						]
					}), open ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "border-t border-border bg-muted/30 px-5 py-4",
						children: [
							section.items.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mb-3 grid gap-2.5 sm:grid-cols-2",
								children: section.items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "rounded-lg border border-border bg-card px-3.5 py-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-start justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-medium text-[var(--brand)]",
											children: item.label
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckStatusBadge, { status: item.status })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-xs text-muted-foreground",
										children: item.value
									})]
								}, item.label))
							}) : null,
							section.key === "mineral" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MineralDeclarationView, { data: section.data }) : null,
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[11px] text-muted-foreground",
										children: "Linked documents:"
									}),
									section.documentIds.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[11px] text-muted-foreground",
										children: "none uploaded"
									}) : null,
									section.documentIds.map((id) => {
										const d = company.documents.find((x) => x.id === id);
										return d ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Pill, {
											tone: d.status === "verified" ? "success" : d.status === "rejected" ? "danger" : "neutral",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-3 w-3" }),
												" ",
												d.name
											]
										}, id) : null;
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SignOffForm, {
								company,
								section,
								onSave: (input) => reviewSection(company.id, section.key, input)
							}, `${section.key}:${section.reviewedAt ?? ""}`)
						]
					}) : null]
				}, section.key);
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				title: "Sign-off notes",
				description: "Recorded with each check",
				bodyClassName: "p-0",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "max-h-72 divide-y divide-border overflow-y-auto",
					children: signedOff.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
						className: "px-5 py-3 text-xs text-muted-foreground",
						children: "No check has been signed off yet."
					}) : signedOff.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "px-5 py-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-muted-foreground",
							children: [c.label, c.reviewedAt ? ` · ${c.reviewedAt}` : ""]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-[var(--brand)]",
							children: c.reviewNotes
						})]
					}, c.key))
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				title: "Domain scores",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-3",
					children: company.checks.map((c) => c.key === "mineral" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MineralScore, {
						company,
						label: c.label
					}, c.key) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScoreBar, {
						label: c.label,
						value: c.score
					}, c.key))
				})
			})]
		})]
	});
}
/**
* Operator verdict on one check. The API only accepts "passed" once the
* section has its details and every current document for it is verified, so
* that is shown as a hint here and the API's own answer is what gets reported.
*/
function SignOffForm({ company, section, onSave }) {
	const [status, setStatus] = import_react.useState(section.status === "attention" || section.status === "failed" ? section.status : "passed");
	const [score, setScore] = import_react.useState(section.score ? String(section.score) : "");
	const [notes, setNotes] = import_react.useState("");
	const declared = section.key === "mineral" ? declarationOf(section.data) : "none";
	const forced = section.key !== "mineral" ? null : declared === "yes" || servicesMentionMinerals(company) ? true : declared === "no" ? false : null;
	const mineralLock = forced === true ? declared === "yes" ? "Mineral transport applies: the company declared that it transports solid minerals, so it cannot be marked not applicable." : "Mineral transport applies: the company's services include mineral haulage, so it cannot be marked not applicable." : forced === false ? "The company declared no mineral haulage, so this domain is recorded as not applicable." : "";
	const [applicableChoice, setApplicable] = import_react.useState(section.applicable ?? true);
	const applicable = forced ?? applicableChoice;
	const [saving, setSaving] = import_react.useState(false);
	const linked = section.documentIds.map((id) => company.documents.find((d) => d.id === id)).filter((d) => Boolean(d));
	const gaps = [];
	if (!section.hasData) gaps.push("the company has not filled in this section");
	if (linked.length === 0) gaps.push("no document is uploaded for it");
	else if (linked.some((d) => d.status !== "verified")) gaps.push("not every linked document is verified");
	const save = async () => {
		const value = Number(score);
		if (score.trim() === "" || !Number.isInteger(value) || value < 0 || value > 100) {
			toast.error("Enter a score between 0 and 100.");
			return;
		}
		if (!notes.trim()) {
			toast.error("Add a sign-off note explaining the verdict.");
			return;
		}
		setSaving(true);
		try {
			await onSave({
				status,
				score: value,
				notes: notes.trim(),
				applicable
			});
			toast.success(`${section.label}: ${applicable ? status : "not applicable"}`);
			setNotes("");
		} catch (err) {
			toast.error(`${section.label} was not signed off`, { description: describeError(err) });
		} finally {
			setSaving(false);
		}
	};
	const field = "rounded-lg border border-input bg-white px-3 py-2 text-xs outline-none focus:border-[var(--link)] focus:ring-2 focus:ring-[var(--link)]/20";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-4 rounded-lg border border-border bg-card p-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-display text-xs font-semibold text-[var(--brand)]",
				children: "Sign-off"
			}),
			section.reviewNotes ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-1 text-xs text-muted-foreground",
				children: [
					"Last sign-off",
					section.reviewedAt ? ` ${section.reviewedAt}` : "",
					": ",
					section.reviewNotes
				]
			}) : null,
			status === "passed" && applicable && gaps.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-2 rounded-lg bg-[var(--warning)]/15 px-3 py-2 text-xs text-[var(--brand)]",
				children: [
					"\"Passed\" will be refused while ",
					gaps.join(", and "),
					"."
				]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 grid gap-3 sm:grid-cols-[1fr_120px]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "text-xs text-muted-foreground",
					children: ["Verdict", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						value: status,
						onChange: (e) => setStatus(e.target.value),
						className: cn(field, "mt-1 block w-full"),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "passed",
								children: "Passed"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "attention",
								children: "Needs attention"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "failed",
								children: "Failed"
							})
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "text-xs text-muted-foreground",
					children: ["Score (0-100)", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "number",
						min: 0,
						max: 100,
						value: score,
						onChange: (e) => setScore(e.target.value),
						className: cn(field, "mt-1 block w-full")
					})]
				})]
			}),
			section.key === "mineral" ? mineralLock ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-xs text-muted-foreground",
				children: mineralLock
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "mt-3 flex items-center gap-2 text-xs text-[var(--brand)]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "checkbox",
					checked: applicable,
					onChange: (e) => setApplicable(e.target.checked)
				}), "This company transports minerals (untick only if it declared no mineral services)"]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
				rows: 2,
				value: notes,
				onChange: (e) => setNotes(e.target.value),
				placeholder: "Sign-off note (required)",
				className: cn(field, "mt-3 w-full")
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				disabled: saving,
				onClick: () => void save(),
				className: "mt-2 inline-flex items-center gap-1.5 rounded-lg bg-[var(--brand)] px-3 py-2 text-xs font-medium text-white disabled:opacity-40",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BadgeCheck, { className: "h-3.5 w-3.5" }),
					" ",
					saving ? "Saving…" : "Record sign-off"
				]
			})
		]
	});
}
var BLANK_RECORD = {
	source: "",
	method: "",
	findings: "",
	decision: "Verified",
	scope: "Full",
	nextReview: ""
};
/** A pending file the company uploaded after submitting: nobody on the desk has looked at it yet. */
var isNewUpload = (d) => d.status === "pending" && Boolean(d.uploadedAfterSubmission);
function DocumentsTab({ company }) {
	const { reviewDocument, addDocumentNote } = useApp();
	const { doc } = Route$1.useSearch();
	const firstNew = company.documents.find(isNewUpload);
	const [selectedId, setSelectedId] = import_react.useState((doc && company.documents.some((d) => d.id === doc) ? doc : firstNew?.id) ?? company.documents[0]?.id ?? "");
	const [filter, setFilter] = import_react.useState("All");
	const [note, setNote] = import_react.useState("");
	const [reviewNote, setReviewNote] = import_react.useState("");
	const [record, setRecord] = import_react.useState(BLANK_RECORD);
	import_react.useEffect(() => {
		setRecord(BLANK_RECORD);
		setReviewNote("");
	}, [selectedId]);
	const setField = (key) => (value) => setRecord((r) => ({
		...r,
		[key]: value
	}));
	const [busy, setBusy] = import_react.useState(null);
	const [requesting, setRequesting] = import_react.useState(false);
	const selected = company.documents.find((d) => d.id === selectedId) ?? company.documents[0];
	const newCount = company.documents.filter(isNewUpload).length;
	const categories = [
		"All",
		...newCount ? ["New uploads"] : [],
		...Array.from(new Set(company.documents.map((d) => d.category)))
	];
	const list = company.documents.filter((d) => filter === "All" || (filter === "New uploads" ? isNewUpload(d) : d.category === filter)).sort((a, b) => Number(isNewUpload(b)) - Number(isNewUpload(a)));
	const fileName = selected?.originalName || selected?.name || "document";
	const { file, error: fileError } = useProtectedFile(selected?.downloadUrl ?? null, fileName);
	const reviewable = selected?.status === "pending";
	const notes = useDocumentNotes(selected?.id ?? null).data ?? [];
	const describe = (err) => err instanceof ApiError ? err.message : "Please try again.";
	const withFile = (run) => {
		if (file) run(file.url);
		else if (fileError) toast.error("This file could not be loaded", { description: fileError });
		else toast.info("The file is still loading. Try again in a moment.");
	};
	const view = () => withFile((url) => window.open(url, "_blank"));
	const download = () => withFile((url) => {
		const link = document.createElement("a");
		link.href = url;
		link.download = fileName;
		document.body.appendChild(link);
		link.click();
		link.remove();
	});
	const review = async (status) => {
		if (!selected) return;
		let notes = reviewNote.trim();
		if (status === "verified") {
			const missing = missingVerificationFields(record);
			if (missing.length) {
				toast.error(`Record the verification ${missing.join(", ")} before verifying.`);
				return;
			}
			notes = encodeVerification(record);
		} else if (!notes) {
			toast.error("Add a review note saying why this document is rejected.");
			return;
		}
		setBusy(status);
		try {
			await reviewDocument(selected.id, status, notes);
			toast.success(`${selected.name}: ${status}`);
			setReviewNote("");
			setRecord(BLANK_RECORD);
		} catch (err) {
			toast.error(`${selected.name} was not ${status}`, { description: describe(err) });
		} finally {
			setBusy(null);
		}
	};
	const recorded = parseVerification(selected?.reviewNotes);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-4 xl:grid-cols-[360px_1fr]",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
				title: "Submitted documents",
				description: `${company.documents.length} files${newCount ? ` · ${newCount} new since submission` : ""}`,
				bodyClassName: "p-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap gap-1.5 border-b border-border p-3",
					children: categories.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setFilter(c),
						className: cn("rounded-full border px-2.5 py-1 text-[11px] font-medium transition", filter === c ? "border-[var(--brand)] bg-[var(--brand)] text-white" : "border-border text-muted-foreground hover:border-[var(--link)]/50"),
						children: c
					}, c))
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "max-h-[640px] divide-y divide-border overflow-y-auto",
					children: list.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setSelectedId(d.id),
						className: cn("flex w-full items-start gap-2.5 px-4 py-3 text-left transition", selected?.id === d.id ? "bg-[var(--brand-soft)]/50" : "hover:bg-muted/50"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "mt-0.5 h-4 w-4 shrink-0 text-[var(--link)]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "min-w-0 flex-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block truncate text-sm font-medium text-[var(--brand)]",
									children: d.name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "block text-[11px] text-muted-foreground",
									children: [
										d.category,
										" · ",
										d.type,
										" · ",
										d.size
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "mt-1 flex flex-wrap gap-1",
									children: [
										isNewUpload(d) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
											tone: "warning",
											className: "px-2 text-[10px]",
											children: "New upload"
										}) : null,
										(d.version ?? 1) > 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Pill, {
											tone: "info",
											className: "px-2 text-[10px]",
											children: [
												"v",
												d.version,
												" · replaces earlier file"
											]
										}) : null,
										d.conditionId ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Pill, {
											tone: "neutral",
											className: "px-2 text-[10px]",
											children: [
												"Condition evidence:",
												" ",
												company.conditions?.find((c) => c.id === d.conditionId)?.title ?? "condition"
											]
										}) : null,
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DocStatusBadge, { status: d.status }),
										d.reviewTags?.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
											tone: t.tone,
											className: "px-2 text-[10px]",
											children: t.label
										}, t.code + t.detail))
									]
								})
							]
						})]
					}) }, d.id))
				})]
			}),
			selected ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				title: selected.name,
				description: `${selected.category} · uploaded ${selected.uploadedAt}${(selected.version ?? 1) > 1 ? ` · version ${selected.version}` : ""}${selected.uploadedBy ? ` by ${selected.uploadedBy}` : ""}`,
				actions: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DocStatusBadge, { status: selected.status }),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-4 lg:grid-cols-[1fr_320px]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-dashed border-border bg-muted/40 p-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-96 overflow-hidden rounded-lg border border-border bg-white shadow-sm",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Preview, {
									file,
									error: fileError,
									hasUrl: Boolean(selected.downloadUrl),
									name: selected.name
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-2 text-[11px] text-muted-foreground",
								children: [
									selected.originalName || selected.name,
									" · ",
									selected.type
								]
							}),
							reviewable ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-3 rounded-xl border border-border bg-white p-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-display text-xs font-semibold text-[var(--brand)]",
										children: "Verification record"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-0.5 mb-2 text-[11px] text-muted-foreground",
										children: "Required to verify: where you checked, how, and what you found. Uploads and applicant declarations never verify on their own."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid gap-2 sm:grid-cols-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												"aria-label": "Verification source",
												placeholder: "Source, e.g. CAC public search, FRSC portal",
												value: record.source,
												onChange: (e) => setField("source")(e.target.value),
												className: "rounded-lg border border-input bg-white px-2.5 py-1.5 text-xs outline-none focus:border-[var(--link)]"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
												"aria-label": "Verification method",
												value: record.method,
												onChange: (e) => setField("method")(e.target.value),
												className: "rounded-lg border border-input bg-white px-2.5 py-1.5 text-xs outline-none focus:border-[var(--link)]",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "",
													children: "Method…"
												}), VERIFICATION_METHODS.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: m,
													children: m
												}, m))]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
												"aria-label": "Findings",
												rows: 2,
												placeholder: "Findings",
												value: record.findings,
												onChange: (e) => setField("findings")(e.target.value),
												className: "rounded-lg border border-input bg-white px-2.5 py-1.5 text-xs outline-none focus:border-[var(--link)] sm:col-span-2"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
												"aria-label": "Decision",
												value: record.decision,
												onChange: (e) => setField("decision")(e.target.value),
												className: "rounded-lg border border-input bg-white px-2.5 py-1.5 text-xs outline-none focus:border-[var(--link)]",
												children: VERIFICATION_DECISIONS.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: d,
													children: d
												}, d))
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												"aria-label": "Scope",
												placeholder: "Scope, e.g. Full, or Plateau only",
												value: record.scope,
												onChange: (e) => setField("scope")(e.target.value),
												className: "rounded-lg border border-input bg-white px-2.5 py-1.5 text-xs outline-none focus:border-[var(--link)]"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "flex items-center gap-2 text-[11px] text-muted-foreground sm:col-span-2",
												children: ["Next review", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													"aria-label": "Next review",
													type: "date",
													value: record.nextReview,
													onChange: (e) => setField("nextReview")(e.target.value),
													className: "rounded-lg border border-input bg-white px-2.5 py-1 text-xs text-foreground outline-none focus:border-[var(--link)]"
												})]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
										rows: 2,
										value: reviewNote,
										onChange: (e) => setReviewNote(e.target.value),
										placeholder: "Rejection reason (required to reject)",
										className: "mt-2 w-full rounded-lg border border-input bg-white px-2.5 py-1.5 text-xs outline-none focus:border-[var(--link)]"
									})
								]
							}) : recorded ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-3 rounded-xl border border-border bg-white p-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mb-2 font-display text-xs font-semibold text-[var(--brand)]",
									children: "Verification record"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VerificationRecordView, {
									record: recorded,
									at: selected.reviewedAt
								})]
							}) : selected.reviewNotes ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-3 rounded-lg bg-muted px-3 py-2 text-xs text-[var(--brand)]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-muted-foreground",
									children: "Review note: "
								}), selected.reviewNotes]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-xs text-muted-foreground",
								children: "This document has already been reviewed."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-3 flex flex-wrap gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: view,
										className: "inline-flex items-center gap-1.5 rounded-lg border border-border bg-white px-3 py-2 text-xs font-medium text-[var(--brand)] hover:border-[var(--link)]/50",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "h-3.5 w-3.5" }), " View"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										disabled: !reviewable || busy !== null,
										onClick: () => void review("verified"),
										className: "inline-flex items-center gap-1.5 rounded-lg bg-[var(--success)] px-3 py-2 text-xs font-semibold text-[var(--success-foreground)] hover:brightness-95 disabled:opacity-40",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-3.5 w-3.5" }),
											" ",
											busy === "verified" ? "Verifying…" : "Verify"
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										disabled: !reviewable || busy !== null,
										onClick: () => void review("rejected"),
										className: "inline-flex items-center gap-1.5 rounded-lg bg-[var(--danger)] px-3 py-2 text-xs font-semibold text-white hover:brightness-95 disabled:opacity-40",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ban, { className: "h-3.5 w-3.5" }),
											" ",
											busy === "rejected" ? "Rejecting…" : "Reject"
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setRequesting(true),
										className: "inline-flex items-center gap-1.5 rounded-lg bg-[var(--warning)] px-3 py-2 text-xs font-semibold text-[var(--warning-foreground)] hover:brightness-95",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "h-3.5 w-3.5" }), " Request replacement"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: download,
										className: "inline-flex items-center gap-1.5 rounded-lg border border-border bg-white px-3 py-2 text-xs font-medium text-[var(--brand)] hover:border-[var(--link)]/50",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-3.5 w-3.5" }), " Download"]
									})
								]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-border p-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mb-3 font-display text-xs font-semibold text-[var(--brand)]",
									children: "Document metadata"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
									className: "space-y-2 text-xs",
									children: [
										["Issuer", selected.issuer],
										["Reference", selected.reference],
										["Issued", selected.issued],
										["Expires", selected.expires],
										["File type", selected.type],
										["File size", selected.size],
										["Uploaded", selected.uploadedAt],
										["Version", String(selected.version ?? 1)],
										...selected.fileDetails ?? []
									].map(([k, v]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex justify-between gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
											className: "text-muted-foreground",
											children: k
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
											className: "text-right font-medium text-[var(--brand)]",
											children: v
										})]
									}, k))
								})]
							}),
							selected.previousVersions?.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-border p-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-display text-xs font-semibold text-[var(--brand)]",
										children: "Earlier versions"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-0.5 mb-3 text-[11px] text-muted-foreground",
										children: "The company replaced these with the file above."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
										className: "space-y-2.5 text-xs",
										children: selected.previousVersions.map((old) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "font-medium text-[var(--brand)]",
												children: [
													"v",
													old.version,
													" · ",
													old.originalName || old.name
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DocStatusBadge, { status: old.status })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-muted-foreground",
											children: [
												"Uploaded ",
												old.uploadedAt,
												old.reviewNotes && old.status === "rejected" ? ` · rejected: ${old.reviewNotes}` : ""
											]
										})] }, old.id))
									})
								]
							}) : null,
							selected.reviewTags?.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-border p-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-display text-xs font-semibold text-[var(--brand)]",
										children: "File checks"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-0.5 mb-3 text-[11px] text-muted-foreground",
										children: "Read automatically from the file's metadata. Advisory only, and shown to reviewers only."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
										className: "space-y-2.5",
										children: selected.reviewTags.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "text-xs",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
												tone: t.tone,
												children: t.label
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mt-1 text-muted-foreground",
												children: t.detail
											})]
										}, t.code + t.detail))
									})
								]
							}) : null,
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-border p-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mb-2 font-display text-xs font-semibold text-[var(--brand)]",
										children: "Document notes"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
										className: "mb-3 space-y-2",
										children: notes.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
											className: "text-xs text-muted-foreground",
											children: "No notes recorded."
										}) : notes.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "rounded-lg bg-muted px-3 py-2 text-xs",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-muted-foreground",
												children: [n.created_at.slice(0, 16).replace("T", " "), n.internal ? " · internal" : ""]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mt-0.5 text-[var(--brand)]",
												children: n.body
											})]
										}, n.id))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
										rows: 3,
										value: note,
										onChange: (e) => setNote(e.target.value),
										placeholder: "Add a note for this document…",
										className: "w-full rounded-lg border border-input bg-white px-3 py-2 text-xs outline-none focus:border-[var(--link)] focus:ring-2 focus:ring-[var(--link)]/20"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										disabled: !note.trim() || busy !== null,
										onClick: () => {
											setBusy("note");
											addDocumentNote(company.id, selected.id, note.trim()).then(() => {
												setNote("");
												toast.success("Note added to document");
											}).catch((err) => toast.error("The note was not saved", { description: describe(err) })).finally(() => setBusy(null));
										},
										className: "mt-2 inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-[var(--brand)] disabled:opacity-40",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquarePlus, { className: "h-3.5 w-3.5" }), " Add note"]
									})
								]
							})
						]
					})]
				})
			}) : null,
			requesting ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RequestInfoModal, {
				companyId: company.id,
				onClose: () => setRequesting(false)
			}) : null
		]
	});
}
/** Everything on record that pulls this company's risk up, most serious first. */
function riskFactors(company, openRequests) {
	const factors = [];
	const today = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
	const soon = new Date(Date.now() + 2592e6).toISOString().slice(0, 10);
	for (const r of company.restrictions ?? []) factors.push({
		factor: `Service restricted: ${r.scope}`,
		impact: "High",
		mitigation: r.reason
	});
	for (const c of company.checks) {
		if (c.applicable === false) continue;
		if (c.status === "failed") factors.push({
			factor: `${c.label} failed sign-off (${c.score}%)`,
			impact: "High",
			mitigation: c.reviewNotes || "Resolve the findings, then review again"
		});
		else if (c.status === "attention") factors.push({
			factor: `${c.label} needs attention (${c.score}%)`,
			impact: "Medium",
			mitigation: c.reviewNotes || "Follow up before full approval"
		});
		else if (c.status === "pending") factors.push({
			factor: `${c.label} is not signed off`,
			impact: "Medium",
			mitigation: "Sign off on the Compliance checks tab"
		});
	}
	for (const d of company.documents) {
		const dated = d.expires !== "-";
		if (d.status === "rejected") factors.push({
			factor: `${d.name} was rejected`,
			impact: "High",
			mitigation: d.reviewNotes || "The company must upload a replacement"
		});
		else if (dated && d.expires < today) factors.push({
			factor: `${d.name} expired on ${d.expires}`,
			impact: "High",
			mitigation: "Request a renewed document"
		});
		else if (dated && d.expires <= soon) factors.push({
			factor: `${d.name} expires on ${d.expires}`,
			impact: "Medium",
			mitigation: "Renewal due within 30 days"
		});
		else if (d.status === "pending") factors.push({
			factor: `${d.name} is awaiting review`,
			impact: "Low",
			mitigation: "Verify on the Document review tab"
		});
	}
	for (const c of company.conditions ?? []) {
		if (c.cleared) continue;
		factors.push({
			factor: `Condition outstanding: ${c.title}`,
			impact: c.overdue ? "High" : "Medium",
			mitigation: c.overdue ? `Overdue since ${c.due}` : `Due ${c.due}`
		});
	}
	if (openRequests > 0) factors.push({
		factor: `${openRequests} information request${openRequests === 1 ? "" : "s"} open`,
		impact: "Medium",
		mitigation: "Awaiting the company's response"
	});
	const rank = {
		High: 0,
		Medium: 1,
		Low: 2
	};
	return factors.sort((a, b) => rank[a.impact] - rank[b.impact]);
}
function RiskTab({ company }) {
	const { requests } = useApp();
	const applicable = company.checks.filter((c) => c.applicable !== false);
	const radar = applicable.map((c) => ({
		domain: c.label.split(" ")[0],
		score: c.score
	}));
	const bars = applicable.map((c) => ({
		name: c.label,
		score: c.score
	}));
	const signedOff = applicable.filter((c) => c.status !== "pending");
	const lowest = [...signedOff].sort((a, b) => a.score - b.score).slice(0, 2);
	const openRequests = requests.filter((r) => r.companyId === company.id && r.status !== "Closed").length;
	const factors = riskFactors(company, openRequests);
	const summary = signedOff.length === 0 ? "No check has been signed off yet, so the score is 0. It rises as each check is signed off on the Compliance checks tab." : `${company.risk} risk. ${signedOff.length} of ${applicable.length} checks signed off` + (lowest.length > 0 ? `; lowest: ${lowest.map((c) => `${c.label} (${c.score}%)`).join(", ")}.` : ".");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 lg:grid-cols-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
					title: "Overall risk",
					description: "Average of the check scores, by weight",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-end gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-display text-5xl leading-none font-semibold text-[var(--brand)]",
								children: company.riskScore
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "pb-1.5 text-sm text-muted-foreground",
								children: "/ 100"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-3",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RiskBadge, { risk: company.risk })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-xs text-muted-foreground",
							children: summary
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-[11px] text-muted-foreground",
							children: "Low: 85 and above · Medium: 65 to 84 · High: below 65"
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
					title: "Domain radar",
					className: "lg:col-span-2",
					bodyClassName: "p-2",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-64",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
							width: "100%",
							height: "100%",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(RadarChart, {
								data: radar,
								outerRadius: "75%",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PolarGrid, { stroke: "#E2E8F2" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PolarAngleAxis, {
										dataKey: "domain",
										tick: {
											fontSize: 11,
											fill: "#5B6B85"
										}
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radar, {
										dataKey: "score",
										stroke: "#2563EB",
										fill: "#2563EB",
										fillOpacity: .25
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { contentStyle: {
										borderRadius: 12,
										border: "1px solid #E2E8F2",
										fontSize: 12
									} })
								]
							})
						})
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				title: "Domain breakdown",
				bodyClassName: "p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "h-80",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
						width: "100%",
						height: "100%",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
							data: bars,
							layout: "vertical",
							margin: {
								left: 60,
								right: 20
							},
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
									strokeDasharray: "3 3",
									stroke: "#E2E8F2",
									horizontal: false
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
									type: "number",
									domain: [0, 100],
									tick: {
										fontSize: 11,
										fill: "#5B6B85"
									}
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
									type: "category",
									dataKey: "name",
									width: 150,
									tick: {
										fontSize: 11,
										fill: "#5B6B85"
									}
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { contentStyle: {
									borderRadius: 12,
									border: "1px solid #E2E8F2",
									fontSize: 12
								} }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
									dataKey: "score",
									fill: "#101E3D",
									radius: [
										0,
										6,
										6,
										0
									],
									barSize: 16
								})
							]
						})
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				title: "Risk factors and mitigations",
				description: "From this company's checks, documents, conditions and requests",
				bodyClassName: "p-0",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "divide-y divide-border",
					children: factors.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
						className: "px-5 py-3 text-sm text-muted-foreground",
						children: "No risk factors on record."
					}) : factors.map((r, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex flex-wrap items-center gap-3 px-5 py-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "min-w-0 flex-1 text-sm text-[var(--brand)]",
								children: r.factor
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Pill, {
								tone: r.impact === "High" ? "danger" : r.impact === "Medium" ? "warning" : "neutral",
								children: [r.impact, " impact"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs text-muted-foreground",
								children: r.mitigation
							})
						]
					}, `${index}:${r.factor}`))
				})
			})
		]
	});
}
function RequestInfoModal({ companyId: fixedCompanyId, onClose }) {
	const { createRequest, companies } = useApp();
	const choices = companies.filter((c) => [
		"Under Review",
		"Awaiting Information",
		"Conditionally Approved"
	].includes(c.status));
	const [pickedCompanyId, setPickedCompanyId] = import_react.useState(choices[0]?.id ?? "");
	const companyId = fixedCompanyId ?? pickedCompanyId;
	const [reason, setReason] = import_react.useState(REQUEST_REASONS[0]);
	const [message, setMessage] = import_react.useState("");
	const [items, setItems] = import_react.useState("");
	const [sending, setSending] = import_react.useState(false);
	const send = async () => {
		setSending(true);
		try {
			await createRequest(companyId, reason ?? "Additional information required", message.trim(), items.split("\n").map((i) => i.trim()).filter(Boolean));
			toast.success("Information request sent to partner");
			onClose();
		} catch (err) {
			toast.error("The request was not sent", { description: describeError(err) });
		} finally {
			setSending(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 grid place-items-center bg-[var(--brand)]/40 p-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-lg rounded-2xl border border-border bg-card shadow-xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
					className: "flex items-center justify-between border-b border-border px-5 py-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-sm font-semibold text-[var(--brand)]",
						children: "Request additional information"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						"aria-label": "Close",
						className: "rounded-md p-1 text-muted-foreground hover:bg-muted",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-3.5 px-5 py-4",
					children: [
						fixedCompanyId ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "mb-1.5 block text-xs font-medium text-[var(--brand)]",
							children: "Company"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							value: pickedCompanyId,
							onChange: (e) => setPickedCompanyId(e.target.value),
							className: "w-full rounded-lg border border-input bg-white px-3 py-2 text-sm outline-none focus:border-[var(--link)]",
							children: [choices.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "",
								children: "No application under review"
							}) : null, choices.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
								value: c.id,
								children: [
									c.name,
									" (",
									c.id,
									")"
								]
							}, c.id))]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "mb-1.5 block text-xs font-medium text-[var(--brand)]",
							children: "Reason"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							value: reason,
							onChange: (e) => setReason(e.target.value),
							className: "w-full rounded-lg border border-input bg-white px-3 py-2 text-sm outline-none focus:border-[var(--link)]",
							children: REQUEST_REASONS.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: r }, r))
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "mb-1.5 block text-xs font-medium text-[var(--brand)]",
							children: "Required items (one per line)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							rows: 3,
							value: items,
							onChange: (e) => setItems(e.target.value),
							placeholder: "Mineral Transport Licence\nEscort arrangement letter",
							className: "w-full rounded-lg border border-input bg-white px-3 py-2 text-sm outline-none focus:border-[var(--link)]"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "mb-1.5 block text-xs font-medium text-[var(--brand)]",
							children: "Message to partner"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							rows: 4,
							value: message,
							onChange: (e) => setMessage(e.target.value),
							placeholder: "Explain exactly what is required and by when…",
							className: "w-full rounded-lg border border-input bg-white px-3 py-2 text-sm outline-none focus:border-[var(--link)]"
						})] })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
					className: "flex justify-end gap-2 border-t border-border px-5 py-3.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						className: "rounded-lg border border-border px-3 py-2 text-xs font-medium text-[var(--brand)]",
						children: "Cancel"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						disabled: !message.trim() || !companyId || sending,
						onClick: () => void send(),
						className: "rounded-lg bg-[var(--brand)] px-3 py-2 text-xs font-medium text-white disabled:opacity-40",
						children: sending ? "Sending…" : "Send request"
					})]
				})
			]
		})
	});
}
function RequestsTab({ company }) {
	const { requests, reviewResponse, withdrawRequest } = useApp();
	const [open, setOpen] = import_react.useState(false);
	const [notes, setNotes] = import_react.useState({});
	const [busy, setBusy] = import_react.useState(null);
	const list = requests.filter((r) => r.companyId === company.id);
	const act = (id, action) => {
		const note = (notes[id] ?? "").trim();
		if (!note) {
			toast.error("Add a note first: it is kept on the request and shown to the partner.");
			return;
		}
		setBusy(id);
		(action === "withdraw" ? withdrawRequest(id, note) : reviewResponse(id, action === "accept", note)).then(() => {
			toast.success(action === "accept" ? "Response accepted" : action === "return" ? "Sent back to the partner" : "Request closed");
			setNotes((n) => ({
				...n,
				[id]: ""
			}));
		}).catch((err) => toast.error("That could not be recorded", { description: describeError(err) })).finally(() => setBusy(null));
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
		title: "Information requests",
		description: "Requests raised against this application",
		bodyClassName: "p-0",
		actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			onClick: () => setOpen(true),
			className: "inline-flex items-center gap-1.5 rounded-lg bg-[var(--brand)] px-3 py-2 text-xs font-medium text-white hover:bg-[var(--brand)]/90",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquareWarning, { className: "h-3.5 w-3.5" }), " Request information"]
		}),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
			className: "divide-y divide-border",
			children: [list.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "px-5 py-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-display text-sm font-semibold text-[var(--brand)]",
								children: r.reason
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
								tone: r.status === "Open" ? "warning" : r.status === "Responded" ? "info" : "success",
								children: r.status
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "ml-auto text-xs text-muted-foreground",
								children: [
									"raised ",
									r.raisedAt,
									" · due ",
									r.due,
									r.overdue && r.status === "Open" ? " (overdue)" : ""
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-muted-foreground",
						children: r.message
					}),
					r.items.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-2 space-y-1",
						children: r.items.map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex items-center gap-2 text-xs text-[var(--brand)]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-1.5 w-1.5 rounded-full bg-[var(--warning)]" }),
								" ",
								i
							]
						}, i))
					}) : null,
					r.response ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 rounded-lg border border-[#b9d3fb] bg-[var(--brand-soft)]/50 px-3 py-2 text-xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "font-medium text-[var(--brand)]",
								children: ["Partner response · ", r.response.at]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-0.5 text-muted-foreground",
								children: r.response.message
							}),
							(r.response.fileNames ?? []).map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/logistics/operator/applications/$companyId",
								params: { companyId: company.id },
								search: {
									tab: "documents",
									doc: f.id
								},
								className: "mt-1 flex items-center gap-1.5 text-[var(--link)] hover:underline",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-3 w-3" }),
									" ",
									f.name
								]
							}, f.id))
						]
					}) : null,
					r.status !== "Closed" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							rows: 2,
							value: notes[r.id] ?? "",
							onChange: (e) => setNotes((n) => ({
								...n,
								[r.id]: e.target.value
							})),
							placeholder: r.status === "Responded" ? "Note on the response (shown to the partner)…" : "Why this request is no longer needed…",
							className: "w-full rounded-lg border border-input bg-white px-3 py-2 text-xs outline-none focus:border-[var(--link)]"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [
								r.status === "Responded" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: busy !== null,
									onClick: () => act(r.id, "accept"),
									className: "rounded-lg bg-[var(--brand)] px-3 py-1.5 text-xs font-medium text-white hover:bg-[var(--brand)]/90 disabled:opacity-40",
									children: "Accept response"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: busy !== null,
									onClick: () => act(r.id, "return"),
									className: "rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-[var(--brand)] hover:border-[var(--link)]/50 disabled:opacity-40",
									children: "Send back"
								})] }) : null,
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: busy !== null,
									onClick: () => act(r.id, "withdraw"),
									className: "rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-[var(--brand)] hover:border-[var(--link)]/50 disabled:opacity-40",
									children: "Close without a response"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] text-muted-foreground",
									children: r.status === "Responded" ? "Accepting needs the attached evidence verified in Document review first." : "The partner has not responded yet."
								})
							]
						})]
					}) : null
				]
			}, r.id)), list.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
				className: "px-5 py-10 text-center text-sm text-muted-foreground",
				children: "No requests raised."
			}) : null]
		})
	}), open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RequestInfoModal, {
		companyId: company.id,
		onClose: () => setOpen(false)
	}) : null] });
}
var EMPTY_DRAFT = {
	title: "",
	description: "",
	due: "",
	scope: "",
	documentType: "",
	instructions: ""
};
function DecisionTab({ company }) {
	const { recordDecision, decisions, requests } = useApp();
	const [summary, setSummary] = import_react.useState("");
	const [drafts, setDrafts] = import_react.useState([]);
	const [busy, setBusy] = import_react.useState(null);
	const existing = decisions[company.id];
	const [modal, setModal] = import_react.useState(false);
	const verified = company.documents.filter((d) => d.status === "verified").length;
	const openRequests = requests.filter((r) => r.companyId === company.id && r.status !== "Closed").length;
	const applicable = company.checks.filter((c) => c.applicable !== false);
	const notPassed = applicable.filter((c) => c.status !== "passed");
	const outstanding = (company.conditions ?? []).filter((c) => !c.cleared);
	const restrictions = company.restrictions ?? [];
	const blockers = [];
	if (notPassed.length > 0) blockers.push(`${notPassed.length} of ${applicable.length} checks are not passed (Compliance checks tab)`);
	if (verified < company.documents.length) blockers.push(`${company.documents.length - verified} document(s) are not verified (Document review tab)`);
	if (openRequests > 0) blockers.push(`${openRequests} information request(s) are still open: accept or close them in the Information requests tab`);
	if (outstanding.length > 0) blockers.push(`${outstanding.length} approval condition(s) are not cleared`);
	if (restrictions.length > 0) blockers.push(`${restrictions.length} service restriction(s) are active`);
	const setDraft = (index, patch) => setDrafts((rows) => rows.map((row, i) => i === index ? {
		...row,
		...patch
	} : row));
	const decide = async (decision) => {
		const rationale = summary.trim();
		if (!rationale) {
			toast.error("Write the decision rationale first.");
			return;
		}
		const conditional = decision === "Conditionally Approved";
		if (conditional) {
			if (drafts.some((d) => !d.title.trim() || !d.description.trim() || !d.due || !d.documentType)) {
				toast.error("Each condition needs a title, a description, the document requested and a due date.");
				return;
			}
			if (drafts.length === 0 && outstanding.length === 0) {
				toast.error("Conditional approval needs at least one condition. Add one below.");
				return;
			}
		}
		setBusy(decision);
		try {
			await recordDecision(company.id, decision, rationale, conditional ? drafts.map((d) => ({
				title: d.title.trim(),
				description: d.description.trim(),
				due_date: d.due,
				...d.scope ? { service_scope: d.scope } : {},
				...d.documentType ? { requested_document_type: d.documentType } : {},
				...d.instructions.trim() ? { instructions: d.instructions.trim() } : {}
			})) : void 0);
			toast.success(`${company.name}: ${decision}`);
			setDrafts([]);
		} catch (err) {
			toast.error(`${decision} was not recorded`, { description: describeError(err) });
		} finally {
			setBusy(null);
		}
	};
	const field = "rounded-lg border border-input bg-white px-3 py-2 text-xs outline-none focus:border-[var(--link)] focus:ring-2 focus:ring-[var(--link)]/20";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-4 xl:grid-cols-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-4 xl:col-span-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
					title: "Final review summary",
					description: "Confirm before recording a decision",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyValue, { items: [
							{
								label: "Company",
								value: company.name
							},
							{
								label: "Application",
								value: company.id
							},
							{
								label: "Reviewer",
								value: company.reviewer
							},
							{
								label: "Compliance score",
								value: `${company.riskScore} / 100 (${company.risk})`
							},
							{
								label: "Documents verified",
								value: `${verified} of ${company.documents.length}`
							},
							{
								label: "Open requests",
								value: String(openRequests)
							}
						] }),
						blockers.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-5 rounded-lg bg-[var(--warning)]/15 px-4 py-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-semibold text-[var(--brand)]",
								children: "Full approval is not possible yet"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-1.5 list-disc space-y-0.5 pl-4 text-xs text-[var(--brand)]",
								children: blockers.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: b }, b))
							})]
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "mb-1.5 block text-xs font-medium text-[var(--brand)]",
								children: "Decision rationale"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								rows: 4,
								value: summary,
								onChange: (e) => setSummary(e.target.value),
								placeholder: "Why this decision is being made (required)",
								className: "w-full rounded-lg border border-input bg-white px-3 py-2 text-sm outline-none focus:border-[var(--link)] focus:ring-2 focus:ring-[var(--link)]/20"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mb-1.5 text-xs font-medium text-[var(--brand)]",
									children: "Conditions (for conditional approval)"
								}),
								outstanding.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mb-2 text-xs text-muted-foreground",
									children: [outstanding.length, " open condition(s) below under Approval conditions. Add more here if the decision needs them."]
								}) : null,
								drafts.map((d, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mb-2 grid gap-2 rounded-lg border border-border p-3 sm:grid-cols-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											value: d.title,
											onChange: (e) => setDraft(i, { title: e.target.value }),
											placeholder: "Condition title",
											className: field
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "date",
											value: d.due,
											min: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10),
											onChange: (e) => setDraft(i, { due: e.target.value }),
											"aria-label": "Due date",
											className: field
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											value: d.description,
											onChange: (e) => setDraft(i, { description: e.target.value }),
											placeholder: "What the company must do",
											className: cn(field, "sm:col-span-2")
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
											value: d.documentType,
											onChange: (e) => setDraft(i, { documentType: e.target.value }),
											"aria-label": "Document requested",
											className: cn(field, "sm:col-span-2"),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "",
												children: "Document requested…"
											}), logisticsDocumentCatalogue.map((doc) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
												value: doc.type,
												children: [
													doc.title,
													" (",
													DOMAIN_LABEL[doc.domain],
													")"
												]
											}, doc.type))]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
											rows: 2,
											value: d.instructions,
											onChange: (e) => setDraft(i, { instructions: e.target.value }),
											placeholder: "Instructions for the applicant (optional)",
											className: cn(field, "sm:col-span-2")
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
											value: d.scope,
											onChange: (e) => setDraft(i, { scope: e.target.value }),
											"aria-label": "Service restricted until cleared",
											className: field,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "",
												children: "No service restricted"
											}), company.services.map((service) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
												value: service,
												children: ["Restrict: ", service]
											}, service))]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => setDrafts((rows) => rows.filter((_, index) => index !== i)),
											className: "inline-flex items-center justify-center gap-1.5 rounded-lg border border-border px-3 py-2 text-xs font-medium text-[var(--brand)]",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-3.5 w-3.5" }), " Remove"]
										})
									]
								}, i)),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setDrafts((rows) => [...rows, { ...EMPTY_DRAFT }]),
									className: "inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-[var(--brand)]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquarePlus, { className: "h-3.5 w-3.5" }), " Add condition"]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-5 flex flex-wrap gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									disabled: busy !== null,
									onClick: () => void decide("Approved"),
									className: "inline-flex items-center gap-1.5 rounded-lg bg-[var(--success)] px-4 py-2.5 text-xs font-semibold text-[var(--success-foreground)] hover:brightness-95 disabled:opacity-40",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4" }),
										" ",
										busy === "Approved" ? "Approving…" : "Approve"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									disabled: busy !== null,
									onClick: () => void decide("Conditionally Approved"),
									className: "inline-flex items-center gap-1.5 rounded-lg bg-[var(--brand)] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[var(--brand)]/90 disabled:opacity-40",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-4 w-4" }),
										" ",
										busy === "Conditionally Approved" ? "Recording…" : "Conditional approval"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									disabled: busy !== null,
									onClick: () => setModal(true),
									className: "inline-flex items-center gap-1.5 rounded-lg bg-[var(--warning)] px-4 py-2.5 text-xs font-semibold text-[var(--warning-foreground)] hover:brightness-95 disabled:opacity-40",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquareWarning, { className: "h-4 w-4" }), " Request more info"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									disabled: busy !== null,
									onClick: () => void decide("Rejected"),
									className: "inline-flex items-center gap-1.5 rounded-lg bg-[var(--danger)] px-4 py-2.5 text-xs font-semibold text-white hover:brightness-95 disabled:opacity-40",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ban, { className: "h-4 w-4" }),
										" ",
										busy === "Rejected" ? "Rejecting…" : "Reject"
									]
								})
							]
						})
					]
				}),
				existing ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
					title: "Recorded decision",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
							tone: existing.decision === "Approved" ? "success" : existing.decision === "Rejected" ? "danger" : existing.decision === "Conditionally Approved" ? "info" : "warning",
							children: existing.decision
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs text-muted-foreground",
							children: existing.at
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-muted-foreground",
						children: existing.summary
					})]
				}) : null,
				(company.conditions ?? []).length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
					title: "Approval conditions",
					description: "Review each condition's evidence, then resolve it. Uploading alone never clears a condition.",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConditionList, {
						company,
						mode: "reviewer"
					})
				}) : null
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				title: "Domain sign-off",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "space-y-2.5",
					children: [company.checks.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs text-[var(--brand)]",
							children: c.label
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckStatusBadge, { status: c.status })]
					}, c.key)), company.checks.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
						className: "text-xs text-muted-foreground",
						children: "Summary record only."
					}) : null]
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				title: "Sign-off notes",
				bodyClassName: "p-0",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "divide-y divide-border",
					children: company.checks.filter((c) => c.reviewNotes).length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
						className: "px-5 py-3 text-xs text-muted-foreground",
						children: "No check has been signed off yet."
					}) : company.checks.filter((c) => c.reviewNotes).map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "px-5 py-3 text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-muted-foreground",
							children: [c.label, c.reviewedAt ? ` · ${c.reviewedAt}` : ""]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-0.5 text-[var(--brand)]",
							children: c.reviewNotes
						})]
					}, c.key))
				})
			})]
		})]
	}), modal ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RequestInfoModal, {
		companyId: company.id,
		onClose: () => setModal(false)
	}) : null] });
}
var MILESTONE_LABEL = {
	submitted: "Application received",
	picked_up: "Picked up for review",
	verified: "Fully verified"
};
/** The milestone emails the applicant was sent, and whether each arrived (LC-02). */
function MilestoneEmails({ company }) {
	const emails = company.milestoneEmails ?? [];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
		title: "Applicant emails",
		description: "Sent once at each milestone. Failed sends are retried automatically.",
		bodyClassName: "p-0",
		children: emails.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "px-5 py-4 text-xs text-muted-foreground",
			children: "No milestone email yet."
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "divide-y divide-border",
			children: emails.map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "flex flex-wrap items-center gap-2 px-5 py-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-medium text-[var(--brand)]",
						children: MILESTONE_LABEL[e.event]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
						tone: e.status === "sent" ? "success" : e.status === "failed" ? "danger" : "info",
						children: e.status === "sent" ? "Delivered" : e.status === "failed" ? "Failed" : "Sending"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "ml-auto text-xs text-muted-foreground",
						children: e.sentAt || e.createdAt
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "w-full text-xs text-muted-foreground",
						children: [
							"To ",
							e.recipient || "no address on file",
							e.status === "failed" ? ` · ${e.attempts} attempt${e.attempts === 1 ? "" : "s"}${e.lastError ? ` · ${e.lastError}` : ""}` : ""
						]
					})
				]
			}, e.id))
		})
	});
}
function ActivityTab({ company }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MilestoneEmails, { company }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActivityLog, { company })]
	});
}
function ActivityLog({ company }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
		title: "Case activity",
		description: "Chronological record for this application",
		bodyClassName: "p-0",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "divide-y divide-border",
			children: [...company.activity].reverse().map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "flex gap-3 px-5 py-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[var(--brand-soft)] text-[var(--brand)]",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(History, { className: "h-4 w-4" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0 flex-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-medium text-[var(--brand)]",
								children: a.action
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
								tone: a.channel === "System" ? "info" : a.channel === "Partner" ? "neutral" : "success",
								children: a.channel
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "ml-auto text-xs text-muted-foreground",
								children: a.at
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-0.5 text-xs text-muted-foreground",
						children: [
							a.detail,
							": ",
							a.actor
						]
					})]
				})]
			}, a.id))
		})
	});
}
//#endregion
export { RequestInfoModal, CompanyReview as component };
