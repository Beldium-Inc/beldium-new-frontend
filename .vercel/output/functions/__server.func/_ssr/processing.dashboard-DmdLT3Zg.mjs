import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { Rt as FileChartColumnIncreasing, Tn as ArrowUpRight, Vt as Factory, Zt as ClipboardCheck, _n as CalendarClock, b as Siren, d as TriangleAlert, jt as FileStack, ut as Leaf, w as ShieldAlert, xt as Gauge } from "../_libs/lucide-react.mjs";
import { _ as useAppState, a as Panel, c as RegisterState, d as ScoreBar, f as StatCard, g as statusTone, i as PageHeader, l as RiskBadge, m as processingTypeLabel, o as PanelHeader, s as Pill } from "./store-CaqYDyqU.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/processing.dashboard-DmdLT3Zg.js
var import_jsx_runtime = require_jsx_runtime();
function DashboardPage() {
	const { user } = useAppState();
	if (user?.role === "processor") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ApplicantDashboard, {});
	return user?.role === "operator" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OperatorDashboard, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RegulatorDashboard, {});
}
/**
* The applicant's own position: how far their submission has got, what is
* still outstanding, and what the desk has asked of them.
*/
function ApplicantDashboard() {
	const { myApplication, nonConformities, inspections, isLoading, error } = useAppState();
	const openFindings = nonConformities.filter((n) => n.status !== "Closed");
	const upcoming = inspections.filter((i) => i.status !== "Completed");
	if (!myApplication) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		eyebrow: "Applicant",
		title: "Your processing compliance application",
		description: "Register your facility with the Beldium compliance desk: ten evidence sections, reviewed one at a time."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RegisterState, {
		isLoading,
		error,
		empty: {
			title: "You have not started an application",
			body: "Starting one lays down the ten evidence sections and shows exactly what to supply."
		}
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "border-t border-border px-5 py-4 text-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/processing/onboarding",
			className: "rounded-xl bg-primary px-4 py-2 text-sm font-medium text-primary-foreground",
			children: "Start an application"
		})
	})] })] });
	const submittable = myApplication.completeness === 100;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			eyebrow: "Applicant",
			title: myApplication.company,
			description: `${myApplication.id} · ${myApplication.facility || "Facility not named"}`,
			actions: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/processing/application",
				className: "rounded-xl bg-primary px-4 py-2 text-sm font-medium text-primary-foreground",
				children: "Open my application"
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					label: "Completeness",
					value: `${myApplication.completeness}%`,
					hint: submittable ? "Ready to submit" : "Evidence still outstanding",
					tone: submittable ? "success" : "warning",
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gauge, { className: "size-4" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					label: "Stage",
					value: myApplication.stage,
					hint: myApplication.decision ?? "No decision yet",
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipboardCheck, { className: "size-4" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					label: "Open findings",
					value: openFindings.length,
					hint: "Awaiting corrective action",
					tone: openFindings.length ? "danger" : "success",
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "size-4" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					label: "Inspections",
					value: upcoming.length,
					hint: "Requested or scheduled",
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarClock, { className: "size-4" })
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 grid gap-4 lg:grid-cols-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelHeader, {
				title: "What the desk is waiting for",
				subtitle: "Findings raised against your application",
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "size-4" })
			}), openFindings.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "px-5 py-6 text-center text-xs text-muted-foreground",
				children: "Nothing outstanding. Any finding raised during review will appear here."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "divide-y divide-border",
				children: openFindings.map((finding) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/processing/nonconformities",
					className: "block px-5 py-3 hover:bg-accent/60",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
							tone: statusTone(finding.severity),
							children: finding.severity
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-[11px] text-muted-foreground",
							children: ["due ", finding.due]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-xs font-medium",
						children: finding.title
					})]
				}, finding.id))
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelHeader, {
				title: "Inspection record",
				subtitle: "Site visits linked to your facility",
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipboardCheck, { className: "size-4" })
			}), upcoming.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "px-5 py-6 text-center text-xs text-muted-foreground",
				children: "No inspection is currently scheduled."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "divide-y divide-border",
				children: upcoming.map((inspection) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-5 py-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-medium",
						children: inspection.facility
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-0.5 text-[11px] text-muted-foreground",
						children: [
							inspection.type,
							" · ",
							inspection.scheduled,
							" · ",
							inspection.inspector
						]
					})]
				}, inspection.id))
			})] })]
		})
	] });
}
function TrendBars() {
	const { kpiTrend } = useAppState();
	const max = Math.max(1, ...kpiTrend.map((k) => k.inspections));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex items-end pt-40 gap-4 px-5 py-5",
		children: kpiTrend.map((k) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-1 flex-col items-center gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex h-32 w-full items-end justify-center gap-1",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-2.5 rounded-t bg-primary",
						style: { height: `${k.approvals / max * 100}%` },
						title: `${k.approvals} approvals`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-2.5 rounded-t bg-warning",
						style: { height: `${k.nonconformities / max * 100}%` },
						title: `${k.nonconformities} non-conformities`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-2.5 rounded-t bg-secondary",
						style: { height: `${k.inspections / max * 100}%` },
						title: `${k.inspections} inspections`
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-[11px] text-muted-foreground",
				children: k.month
			})]
		}, k.month))
	});
}
function Legend() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-wrap gap-4 border-t border-border px-5 py-3 text-[11px] text-muted-foreground",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "flex items-center gap-1.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-2 rounded-full bg-primary" }), " Approvals"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "flex items-center gap-1.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-2 rounded-full bg-warning" }), " Non-conformities"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "flex items-center gap-1.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-2 rounded-full bg-secondary" }), " Inspections"]
			})
		]
	});
}
function OperatorDashboard() {
	const { applications, nonConformities, inspections, user, processors, envAlerts, incidents, expiringDocs } = useAppState();
	const pending = applications.filter((a) => a.stage !== "Decided");
	const openNCs = nonConformities.filter((n) => n.status !== "Closed");
	const openInspections = inspections.filter((i) => i.status !== "Completed");
	const avgRisk = applications.length ? Math.round(applications.reduce((s, a) => s + a.riskScore, 0) / applications.length) : 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			eyebrow: "Compliance operations",
			title: `Good morning, ${user?.name.split(" ")[0]}`,
			description: "Applications assigned to the Beldium compliance desk, with risk posture, expiring documentation and open corrective actions.",
			actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/processing/onboarding",
				className: "rounded-xl border border-border bg-card px-4 py-2 text-sm font-medium hover:bg-accent",
				children: "Start application"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/processing/applications",
				className: "rounded-xl bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90",
				children: "Review queue"
			})] })
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					label: "Applications",
					value: applications.length,
					hint: `${pending.length} awaiting a decision`,
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileStack, { className: "size-4" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					label: "Pending reviews",
					value: pending.length,
					hint: "Assigned to your desk",
					tone: "info",
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipboardCheck, { className: "size-4" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					label: "Portfolio risk score",
					value: avgRisk,
					hint: "Weighted mean across active applications",
					tone: avgRisk >= 55 ? "danger" : avgRisk >= 30 ? "warning" : "success",
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gauge, { className: "size-4" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					label: "Open non-conformities",
					value: openNCs.length,
					hint: `${nonConformities.filter((n) => n.status === "Evidence Submitted").length} awaiting evidence review`,
					tone: "danger",
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "size-4" })
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-6 xl:grid-cols-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
				className: "xl:col-span-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelHeader, {
					title: "Active review queue",
					subtitle: "Applications requiring operator action",
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileStack, { className: "size-4" }),
					action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/processing/applications",
						className: "text-xs font-medium text-primary hover:underline",
						children: "View all"
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "divide-y divide-border",
					children: pending.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/processing/applications/$id",
						params: { id: a.id },
						className: "flex flex-wrap items-center gap-3 px-5 py-4 hover:bg-accent/60",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 basis-full sm:flex-1 sm:basis-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "truncate text-sm font-medium",
										children: a.company
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
										tone: statusTone(a.stage),
										children: a.stage
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-0.5 text-[11px] text-muted-foreground",
									children: [
										a.id,
										" · ",
										processingTypeLabel(a.processingType),
										" · ",
										a.lga,
										" LGA, ",
										a.state,
										" State"
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-32 flex-1 sm:w-32 sm:flex-none",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mb-1 text-[10px] text-muted-foreground",
									children: [
										"Completeness ",
										a.completeness,
										"%"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScoreBar, {
									value: a.completeness,
									tone: a.completeness > 85 ? "success" : "warning"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RiskBadge, { score: a.riskScore }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "size-4 text-muted-foreground" })
						]
					}, a.id))
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelHeader, {
					title: "Expiring documentation",
					subtitle: "Next 90 days",
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarClock, { className: "size-4" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "divide-y divide-border",
					children: expiringDocs.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "px-5 py-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-medium",
								children: d.doc
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
								tone: d.days < 0 ? "danger" : d.days < 60 ? "warning" : "neutral",
								children: d.days < 0 ? `${Math.abs(d.days)}d overdue` : `${d.days}d`
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-0.5 text-[11px] text-muted-foreground",
							children: [
								d.company,
								" · ",
								d.ref
							]
						})]
					}, d.ref))
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelHeader, {
					title: "Inspection activity",
					subtitle: "Flagged and scheduled site visits",
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipboardCheck, { className: "size-4" }),
					action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/processing/inspections",
						className: "text-xs font-medium text-primary hover:underline",
						children: "Open"
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "divide-y divide-border",
					children: openInspections.slice(0, 4).map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "px-5 py-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-medium",
								children: i.company
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
								tone: statusTone(i.status),
								children: i.status
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-0.5 text-[11px] text-muted-foreground",
							children: [
								i.id,
								" · ",
								i.type,
								" · ",
								i.scheduled
							]
						})]
					}, i.id))
				})] })]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-6 xl:grid-cols-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
				className: "xl:col-span-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelHeader, {
						title: "Desk throughput",
						subtitle: "Approvals, non-conformities and inspections, last 6 months",
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gauge, { className: "size-4" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendBars, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Legend, {})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelHeader, {
				title: "Open non-conformities",
				subtitle: "Corrective actions in flight",
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "size-4" }),
				action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/processing/nonconformities",
					className: "text-xs font-medium text-primary hover:underline",
					children: "Manage"
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "divide-y divide-border",
				children: openNCs.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-5 py-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-medium",
								children: n.id
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
								tone: statusTone(n.severity),
								children: n.severity
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-0.5 text-[11px] text-muted-foreground",
							children: n.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 text-[11px] text-muted-foreground",
							children: [
								n.company,
								" · due ",
								n.due
							]
						})
					]
				}, n.id))
			})] })]
		})
	] });
}
function RegulatorDashboard() {
	const { nonConformities, inspections, processors, envAlerts, incidents, regionalCompliance, totals } = useAppState();
	const openAlerts = envAlerts.filter((a) => a.status !== "Resolved");
	const facilities = processors.reduce((sum, p) => sum + p.facilities, 0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			eyebrow: "Regulatory oversight",
			title: "National processing compliance overview",
			description: "Read-only oversight of registered processors, regional compliance posture, inspections, environmental exceedances and incidents. Approval and configuration controls are not available to this role.",
			actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Pill, {
				tone: "info",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gauge, { className: "size-3" }), " Oversight permissions · read-only"]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					label: "Registered processors",
					value: totals?.processors ?? processors.length,
					hint: `${facilities} ${facilities === 1 ? "facility" : "facilities"} nationally`,
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Factory, { className: "size-4" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					label: "National compliance",
					value: `${totals?.average_compliance_score ?? 0}%`,
					hint: `Mean across ${regionalCompliance.length} ${regionalCompliance.length === 1 ? "region" : "regions"}`,
					tone: "success",
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gauge, { className: "size-4" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					label: "Open environmental alerts",
					value: openAlerts.length,
					hint: `${envAlerts.filter((a) => a.severity === "Critical").length} critical exceedance`,
					tone: "warning",
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Leaf, { className: "size-4" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					label: "Incidents under investigation",
					value: incidents.filter((i) => i.status === "Under Investigation").length,
					hint: "Reported in the last 30 days",
					tone: "danger",
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Siren, { className: "size-4" })
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-6 xl:grid-cols-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
				className: "xl:col-span-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelHeader, {
					title: "Regional compliance status",
					subtitle: "Processor standing by geopolitical zone",
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Factory, { className: "size-4" }),
					action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/processing/monitoring",
						className: "text-xs font-medium text-primary hover:underline",
						children: "Compliance monitoring"
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "divide-y divide-border",
					children: regionalCompliance.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "px-5 py-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm font-medium",
										children: r.region
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-[11px] text-muted-foreground",
										children: [r.processors, " processors"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Pill, {
										tone: r.avgScore >= 78 ? "success" : r.avgScore >= 70 ? "warning" : "danger",
										className: "ml-auto",
										children: ["Avg score ", r.avgScore]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-2",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScoreBar, {
									value: r.avgScore,
									tone: r.avgScore >= 78 ? "success" : r.avgScore >= 70 ? "warning" : "danger"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-2 flex flex-wrap gap-3 text-[11px] text-muted-foreground",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [r.compliant, " compliant"] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [r.conditional, " conditional"] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [r.suspended, " suspended"] })
								]
							})
						]
					}, r.region))
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelHeader, {
					title: "Environmental alerts",
					subtitle: "Threshold exceedances",
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Leaf, { className: "size-4" }),
					action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/processing/environmental",
						className: "text-xs font-medium text-primary hover:underline",
						children: "Open"
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "divide-y divide-border",
					children: envAlerts.slice(0, 3).map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "px-5 py-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-medium",
								children: a.parameter
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
								tone: statusTone(a.severity),
								children: a.severity
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-0.5 text-[11px] text-muted-foreground",
							children: [
								a.facility,
								" · ",
								a.reading,
								" vs ",
								a.threshold
							]
						})]
					}, a.id))
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelHeader, {
					title: "Inspection queue",
					subtitle: "Scheduled and requested",
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipboardCheck, { className: "size-4" }),
					action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/processing/inspections",
						className: "text-xs font-medium text-primary hover:underline",
						children: "Open"
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "divide-y divide-border",
					children: inspections.slice(0, 4).map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "px-5 py-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-medium",
								children: i.facility
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
								tone: statusTone(i.status),
								children: i.status
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-0.5 text-[11px] text-muted-foreground",
							children: [
								i.id,
								" · ",
								i.state,
								" State · ",
								i.scheduled
							]
						})]
					}, i.id))
				})] })]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-6 xl:grid-cols-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
				className: "xl:col-span-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelHeader, {
						title: "National activity trend",
						subtitle: "Approvals, non-conformities and inspections",
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileChartColumnIncreasing, { className: "size-4" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendBars, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Legend, {})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelHeader, {
				title: "Non-conformity register",
				subtitle: "Across all registered processors",
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "size-4" }),
				action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/processing/nonconformities",
					className: "text-xs font-medium text-primary hover:underline",
					children: "Open"
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "divide-y divide-border",
				children: nonConformities.slice(0, 4).map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-5 py-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-medium",
								children: n.id
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
								tone: statusTone(n.status),
								children: n.status
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-0.5 text-[11px] text-muted-foreground",
							children: n.company
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-muted-foreground",
							children: n.title
						})
					]
				}, n.id))
			})] })]
		})
	] });
}
//#endregion
export { DashboardPage as component };
