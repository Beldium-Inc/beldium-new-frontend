import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { an as CircleAlert, in as CircleCheck, rn as CircleDashed } from "../_libs/lucide-react.mjs";
import { N as useMiningChecklist } from "./mining-queries-CklOos_r.mjs";
import { i as useStore, r as useSiteDetail } from "./store-klygm7QU.mjs";
import { i as StatusChip, n as RiskChip, r as ScorePill } from "./chips-Bi7SYxYa.mjs";
import { a as PageHeader, n as EmptyState, o as Panel } from "./primitives-7svkKvkz.mjs";
import { t as ListState } from "./listkit-pJapplLv.mjs";
import { t as Progress } from "./progress-DOIEKRJF.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/mining.compliance-BTFz3IRM.js
var import_jsx_runtime = require_jsx_runtime();
var NEEDS_YOU = [
	"Rejected",
	"Info Requested",
	"Flagged"
];
function CompliancePage() {
	const { sites, isLoading, error } = useStore();
	const checklist = useMiningChecklist();
	const labels = new Map((checklist.data?.sections ?? []).map((sec) => [sec.key, sec.label]));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			eyebrow: "Compliance",
			title: "My compliance",
			description: "Where each of your sites stands in review: section by section, what is verified and what still needs you."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListState, {
			loading: isLoading,
			error,
			empty: sites.length === 0,
			emptyTitle: "No sites registered yet",
			emptyDescription: "Register a site from the Miner Portal to start its compliance review.",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-5",
				children: sites.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteCompliance, {
					site: s,
					labels
				}, s.id))
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
			title: "What the review asks for",
			description: "The evidence the compliance desk checks in each section.",
			className: "mt-5",
			children: checklist.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted-foreground",
				children: "Loading…"
			}) : !checklist.data?.sections.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { title: "The checklist is not available" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-4 md:grid-cols-2",
				children: checklist.data.sections.map((section) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-md border border-border p-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-sm font-semibold",
							children: section.label
						}),
						(section.documents ?? []).length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-2 space-y-1 text-xs",
							children: (section.documents ?? []).map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: d.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-muted-foreground",
									children: [d.issuer, d.expires ? " · expires" : ""]
								})]
							}, d.name))
						}),
						section.prompts.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-2 space-y-0.5 text-xs",
							children: section.prompts.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: p.label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-muted-foreground",
									children: p.required ? "Required" : "Optional"
								})]
							}, p.label))
						})
					]
				}, section.key))
			})
		})
	] });
}
function SectionIcon({ status }) {
	if (status === "Verified") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-4 text-success-foreground" });
	if (NEEDS_YOU.includes(status)) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "size-4 text-danger-foreground" });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleDashed, { className: "size-4 text-muted-foreground" });
}
function SiteCompliance({ site, labels }) {
	const { site: detail, isLoading } = useSiteDetail(site.id);
	const sections = detail?.sections ?? [];
	const verified = sections.filter((s) => s.status === "Verified").length;
	const needsYou = sections.filter((s) => NEEDS_YOU.includes(s.status));
	const checks = Object.entries(site.verification);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
		title: site.name,
		description: `${site.code} · ${site.mineral} · ${site.lga}, ${site.state}`,
		actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusChip, { value: site.status }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScorePill, { score: site.complianceScore }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RiskChip, { value: site.risk }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				asChild: true,
				size: "sm",
				variant: "outline",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/mining/sites/$siteId",
					params: { siteId: site.id },
					children: "Open site"
				})
			})
		] }),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-1 flex justify-between text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-muted-foreground",
							children: "Sections verified"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold tabular-nums",
							children: isLoading ? "…" : `${verified} of ${sections.length}`
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Progress, { value: sections.length ? verified / sections.length * 100 : 0 })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "space-y-1.5 text-sm",
						children: checks.map(([key, ok]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex items-center gap-2",
							children: [ok ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-4 text-success-foreground" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleDashed, { className: "size-4 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "capitalize",
								children: [key === "gps" ? "GPS location" : key, " verified"]
							})]
						}, key))
					}),
					needsYou.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "rounded-md border border-danger/50 bg-danger/10 px-3 py-2 text-xs",
						children: [
							needsYou.length,
							" section",
							needsYou.length === 1 ? " needs" : "s need",
							" your attention. See Action Required."
						]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-2 sm:grid-cols-2",
				children: [isLoading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground",
					children: "Loading sections…"
				}), sections.map((sec) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start gap-2 rounded-md border border-border p-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionIcon, { status: sec.status }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 flex-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "truncate text-sm font-medium",
									children: sec.title && sec.title !== sec.key ? sec.title : labels.get(sec.key) ?? sec.title
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs tabular-nums text-muted-foreground",
									children: sec.score
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusChip, {
								value: sec.status,
								className: "mt-1"
							}),
							sec.decisionNote && NEEDS_YOU.includes(sec.status) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-xs text-muted-foreground",
								children: sec.decisionNote
							})
						]
					})]
				}, sec.key))]
			})]
		})
	});
}
//#endregion
export { CompliancePage as component };
