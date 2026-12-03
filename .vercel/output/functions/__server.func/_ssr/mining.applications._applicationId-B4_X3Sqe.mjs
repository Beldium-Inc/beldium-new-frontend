import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as ApiError } from "./client-CU6z9Orn.mjs";
import { n as useAuth } from "./auth-Vm7pVrJ0.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { $t as CircleX, C as ShieldCheck, in as CircleCheck, ot as Lock, q as Mountain, vn as Building2 } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Textarea } from "./textarea-kko37XEX.mjs";
import { i as TabsTrigger, n as TabsContent, r as TabsList, t as Tabs } from "./tabs-CCJRliUM.mjs";
import { a as DialogHeader, i as DialogFooter, n as DialogContent, o as DialogTitle, r as DialogDescription, t as Dialog } from "./dialog-DIo89e4g.mjs";
import { A as useMiningApplications, B as useOrganisationVerification, M as useMiningCapabilities, U as useRejectApplication, W as useRejectApplicationOrganisation, X as useSiteFiles, l as useApproveApplication, st as useVerifyApplicationOrganisation, u as useClaimApplication } from "./mining-queries-CklOos_r.mjs";
import { i as useStore, r as useSiteDetail } from "./store-klygm7QU.mjs";
import { i as StatusChip } from "./chips-Bi7SYxYa.mjs";
import { a as PageHeader, n as EmptyState, o as Panel, r as Field } from "./primitives-7svkKvkz.mjs";
import { t as Route } from "./mining.applications._applicationId-CKuk8r-e.mjs";
import { a as isOrganisationDocumentName, i as buildSiteFiles, n as SiteDocumentViewer, o as isOrganisationFile, r as SiteReview, t as FileRow } from "./SiteReview-C_mZmqHv.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/mining.applications._applicationId-B4_X3Sqe.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var orgStatusLabel = {
	draft: "Under Review",
	under_review: "Under Review",
	verified: "Verified",
	rejected: "Rejected",
	suspended: "Suspended"
};
/**
* Stage one of a claimed application: the mining organisation and the papers
* that belong to it (incorporation, tax clearance). Every one has to be
* verified before the organisation can be, and the site stays locked until it is.
*/
function OrganisationReview({ siteId, siteIds, org }) {
	const { organisations, sites } = useStore();
	const { site } = useSiteDetail(siteId ?? siteIds[0] ?? null);
	const [openId, setOpenId] = (0, import_react.useState)(null);
	const siteFiles = useSiteFiles(siteIds);
	const profile = organisations.find((o) => o.id === org?.id);
	const files = (0, import_react.useMemo)(() => {
		if (!site) return [];
		const names = new Map(sites.map((s) => [s.id, s.name]));
		names.set(site.id, site.name);
		return buildSiteFiles({
			site,
			siteNames: names,
			documents: siteFiles.documents,
			licences: []
		}).filter(isOrganisationFile);
	}, [
		site,
		sites,
		siteFiles.documents
	]);
	const awaiting = files.filter((f) => f.status === "pending").length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				title: "Mining organisation",
				children: org ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Name",
							value: org.name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Beldium ID",
							value: org.beldium_id ?? "-"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Verification",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusChip, { value: orgStatusLabel[org.verification_status] })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Organisation documents verified",
							value: `${org.documents_verified}/${org.documents_total}`
						}),
						profile?.rcNumber ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "RC number",
							value: profile.rcNumber
						}) : null,
						profile?.hq ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Head office",
							value: profile.hq
						}) : null,
						profile?.contact ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Contact",
							value: profile.contact
						}) : null,
						profile?.email ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Email",
							value: profile.email
						}) : null,
						org.rejection_reason ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Rejection reason",
							value: org.rejection_reason
						}) : null
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground",
					children: "Organisation details unavailable."
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				title: `Organisation documents (${files.length})`,
				description: awaiting ? `${awaiting} awaiting your review. Verify each one against the organisation's records.` : "Incorporation and tax papers the organisation filed.",
				bodyClassName: "p-0",
				children: siteFiles.isLoading && files.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "px-5 py-6 text-sm text-muted-foreground",
					children: "Loading documents…"
				}) : files.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "px-5 py-6 text-sm text-muted-foreground",
					children: "The organisation has not filed any organisation documents yet."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "divide-y divide-border",
					children: files.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileRow, {
						file: f,
						showSection: false,
						onOpen: () => setOpenId(f.key)
					}, f.key))
				})
			}),
			site ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteDocumentViewer, {
				documents: files,
				documentId: openId,
				context: {
					siteName: site.name,
					siteCode: site.code,
					organisationName: org?.name ?? null,
					licence: null,
					location: `${site.lga}, ${site.state} State`
				},
				onNavigate: setOpenId,
				onClose: () => setOpenId(null)
			}) : null
		]
	});
}
var statusLabel = {
	pending: "Pending",
	under_review: "Under Review",
	approved: "Approved",
	rejected: "Rejected",
	info_requested: "Info Requested"
};
/** The three stages the miner moves through, shown to the reviewer as a progress rail. */
function Stage({ icon: Icon, title, note, state }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
		className: `flex flex-1 items-start gap-3 rounded-md border p-3 ${state === "done" ? "border-success/40 bg-success/10" : state === "current" ? "border-primary/40 bg-primary/5" : "border-border bg-muted/40 opacity-70"}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: `mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full ${state === "done" ? "bg-success text-success-foreground" : state === "current" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`,
			children: state === "done" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-4" }) : state === "locked" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "size-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-4" })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-w-0",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm font-semibold",
				children: title
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-muted-foreground",
				children: note
			})]
		})]
	});
}
/**
* The whole verification happens here, in two stages, by the one reviewer who
* claimed the application: first the mining organisation, then, once it is
* verified, the mining site. The miner's workspace opens in step: partly once
* the organisation is verified, fully once the site is.
*/
function ApplicationReview() {
	const { applicationId } = Route.useParams();
	const { user } = useAuth();
	const capabilities = useMiningCapabilities();
	const canDecide = Boolean(capabilities.data?.can_decide);
	const applications = useMiningApplications();
	const organisations = useOrganisationVerification();
	const { sites } = useStore();
	const claim = useClaimApplication();
	const verifyOrg = useVerifyApplicationOrganisation();
	const rejectOrg = useRejectApplicationOrganisation();
	const approve = useApproveApplication();
	const reject = useRejectApplication();
	const [rejecting, setRejecting] = (0, import_react.useState)(false);
	const [reason, setReason] = (0, import_react.useState)("");
	const [tab, setTab] = (0, import_react.useState)("organisation");
	const application = applications.data?.results.find((a) => a.id === applicationId) ?? null;
	const siteOrgId = sites.find((s) => s.id === application?.site)?.orgId ?? null;
	const orgId = application?.organisation ?? siteOrgId;
	const org = organisations.data?.results.find((o) => o.id === orgId) ?? null;
	const orgVerified = org?.verification_status === "verified";
	const siteIds = (0, import_react.useMemo)(() => {
		const ids = new Set(sites.filter((s) => orgId && s.orgId === orgId).map((s) => s.id));
		if (application?.site) ids.add(application.site);
		return [...ids].sort();
	}, [
		sites,
		orgId,
		application?.site
	]);
	const reviewSiteId = application?.site ?? siteIds[0] ?? null;
	const { documents, isLoading: documentsLoading } = useSiteFiles(siteIds);
	const filed = documents.filter((d) => d.file_url && d.status !== "superseded");
	const orgDocs = filed.filter((d) => isOrganisationDocumentName(d.name));
	const siteDocs = filed.filter((d) => !isOrganisationDocumentName(d.name));
	(0, import_react.useEffect)(() => {
		setTab(orgVerified ? "site" : "organisation");
	}, [orgVerified]);
	if (!application) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
		title: applications.isPending ? "Loading application…" : "Application not found",
		children: !applications.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			asChild: true,
			variant: "outline",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/mining/applications",
				children: "Back to applications"
			})
		}) : null
	});
	const claimedByMe = Boolean(user && application.assigned_to === user.id);
	const claimedByOther = Boolean(application.assigned_to && !claimedByMe);
	const decided = application.status === "approved" || application.status === "rejected";
	const canSeeDetails = claimedByMe || decided || !canDecide;
	const working = claimedByMe && !decided;
	const unverifiedOrg = orgDocs.filter((d) => d.status !== "verified");
	const unverifiedSite = siteDocs.filter((d) => d.status !== "verified");
	const orgBlockers = [];
	if (!documentsLoading && orgDocs.length === 0) orgBlockers.push("No organisation documents have been submitted.");
	else if (unverifiedOrg.length) orgBlockers.push(`${unverifiedOrg.length} of ${orgDocs.length} organisation document${orgDocs.length > 1 ? "s" : ""} still to verify.`);
	const siteBlockers = [];
	if (!reviewSiteId) siteBlockers.push("This application is not linked to a mine site.");
	else if (!documentsLoading && siteDocs.length === 0) siteBlockers.push("No mining site documents have been submitted.");
	else if (unverifiedSite.length) siteBlockers.push(`${unverifiedSite.length} of ${siteDocs.length} site document${siteDocs.length > 1 ? "s" : ""} still to verify.`);
	const orgReady = !documentsLoading && orgBlockers.length === 0;
	const siteReady = orgVerified && !documentsLoading && siteBlockers.length === 0;
	const siteVerified = application.status === "approved";
	const blockers = orgVerified ? siteBlockers : orgBlockers;
	const fail = (title) => (err) => toast.error(title, { description: err instanceof ApiError ? err.message : "Please try again." });
	const onClaim = async () => {
		try {
			await claim.mutateAsync(application.id);
			toast.success(`Claimed ${application.reference}`);
		} catch (err) {
			fail("Could not claim this application.")(err);
		}
	};
	const onVerifyOrg = async () => {
		try {
			await verifyOrg.mutateAsync(application.id);
			toast.success(`${org?.name ?? "Organisation"} verified`, { description: "The miner now has access to their organisation workspace. Verify the mining site to unlock the rest." });
		} catch (err) {
			fail("Could not verify this organisation")(err);
		}
	};
	const onApproveSite = async () => {
		try {
			await approve.mutateAsync(application.id);
			toast.success(`${application.site_name || "Mining site"} verified`, { description: "The site is operational and the miner now has full access to their dashboard." });
		} catch (err) {
			fail("Could not verify this mining site")(err);
		}
	};
	const onReject = async () => {
		try {
			if (orgVerified) await reject.mutateAsync({
				id: application.id,
				reason: reason.trim()
			});
			else await rejectOrg.mutateAsync({
				id: application.id,
				reason: reason.trim()
			});
			toast.success(`${application.reference} rejected`, { description: "The miner can see the reason." });
			setRejecting(false);
			setReason("");
		} catch (err) {
			fail("Could not reject this application")(err);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			eyebrow: "Application review",
			title: `${application.reference}: ${application.site_name || "Mine site"}`,
			description: decided ? "This application has been decided. Its record stays here as history." : "Verify the mining organisation first. Its mining site unlocks once the organisation is verified.",
			actions: working ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [orgVerified ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				disabled: !siteReady || approve.isPending,
				onClick: () => void onApproveSite(),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mountain, { className: "size-4" }), approve.isPending ? "Verifying…" : "Verify mining site"]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				disabled: !orgReady || verifyOrg.isPending,
				onClick: () => void onVerifyOrg(),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, { className: "size-4" }), verifyOrg.isPending ? "Verifying…" : "Verify organisation"]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				variant: "outline",
				onClick: () => setRejecting(true),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "size-4" }), " Reject"]
			})] }) : null
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
			className: "mb-5 flex flex-col gap-3 md:flex-row",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stage, {
					icon: Building2,
					title: "1 · Mining organisation",
					note: orgVerified ? "Verified. The miner can open their organisation workspace." : "Verify the organisation's incorporation and tax papers.",
					state: orgVerified ? "done" : "current"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stage, {
					icon: Mountain,
					title: "2 · Mining site",
					note: siteVerified ? "Verified. The site is operational." : orgVerified ? "Verify the site's licence, environmental and survey documents." : "Locked until the organisation is verified.",
					state: siteVerified ? "done" : orgVerified ? "current" : "locked"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stage, {
					icon: ShieldCheck,
					title: "3 · Full dashboard access",
					note: siteVerified ? "The miner has full access to their dashboard." : "Unlocks for the miner once the site is verified.",
					state: siteVerified ? "done" : "locked"
				})
			]
		}),
		working ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: `mb-5 rounded-md border p-4 text-sm ${blockers.length === 0 && !documentsLoading ? "border-success/40 bg-success/10" : "border-warning/40 bg-warning/10"}`,
			children: documentsLoading ? "Checking submitted documents…" : blockers.length === 0 ? orgVerified ? "Every site document is verified. You can verify the mining site." : "Every organisation document is verified. You can verify the organisation." : `${orgVerified ? "Verify mining site" : "Verify organisation"} unlocks once every document is verified: ${blockers.join(" ")}`
		}) : null,
		!canSeeDetails ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
			title: "Review",
			children: claimedByOther ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
				title: `Claimed by ${application.assigned_to_name ?? "another reviewer"}`,
				description: "Only the claiming reviewer works this application."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col items-start gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground",
					children: "Claim this application to open its organisation and mining site for review. Claiming locks it to you."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					disabled: claim.isPending,
					onClick: () => void onClaim(),
					children: "Claim application"
				})]
			})
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
			value: tab,
			onValueChange: (v) => setTab(v),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsList, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsTrigger, {
					value: "organisation",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, { className: "mr-1.5 size-4" }), " Mining organisation"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsTrigger, {
					value: "site",
					disabled: !orgVerified && !decided,
					children: [!orgVerified && !decided ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "mr-1.5 size-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mountain, { className: "mr-1.5 size-4" }), "Mining site documents"]
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsContent, {
					value: "organisation",
					className: "mt-4 space-y-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
						title: "Application",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Reference",
									value: application.reference
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Status",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusChip, { value: statusLabel[application.status] ?? application.status })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Type",
									value: application.type || "-"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Mineral",
									value: application.mineral || "-"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Submitted",
									value: application.submitted_on ?? "-"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Stage",
									value: application.stage || "-"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "SLA",
									value: application.sla_days ? `${application.sla_days} days` : "-"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Reviewer",
									value: claimedByMe ? "You" : application.assigned_to_name ?? "Unclaimed"
								})
							]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OrganisationReview, {
						siteId: application.site,
						siteIds,
						org
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
					value: "site",
					className: "mt-4",
					children: reviewSiteId ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteReview, {
						siteId: reviewSiteId,
						embedded: true,
						siteDocumentsOnly: true
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
						title: "Mining site",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
							title: "No site linked",
							description: "This application does not reference a mine site."
						})
					})
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
			open: rejecting,
			onOpenChange: setRejecting,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, { children: ["Reject ", application.reference] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: "The miner will see this reason." })] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
					rows: 4,
					value: reason,
					onChange: (e) => setReason(e.target.value)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "ghost",
					onClick: () => setRejecting(false),
					children: "Cancel"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					disabled: !reason.trim() || reject.isPending || rejectOrg.isPending,
					onClick: () => void onReject(),
					children: "Record rejection"
				})] })
			] })
		})
	] });
}
//#endregion
export { ApplicationReview as component };
