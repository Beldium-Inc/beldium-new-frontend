import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { O as Search, S as ShieldX, c as UserCheck, d as TriangleAlert, in as CircleCheck, rn as CircleDashed, u as Truck } from "../_libs/lucide-react.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { t as Textarea } from "./textarea-kko37XEX.mjs";
import { i as TabsTrigger, n as TabsContent, r as TabsList, t as Tabs } from "./tabs-CCJRliUM.mjs";
import { a as DialogHeader, i as DialogFooter, n as DialogContent, o as DialogTitle, r as DialogDescription, t as Dialog } from "./dialog-DIo89e4g.mjs";
import { T as useLogisticsVehicles, g as useLogisticsCompanies, y as useLogisticsDrivers } from "./logistics-queries-B4RY_B5Z.mjs";
import { c as Pill, o as PageHeader, p as StatCard, s as Panel, t as AppShell } from "./AppShell-Bs0XCgDv.mjs";
import { t as ExpiryBadge } from "./expiry-badge-Q9EkiL1S.mjs";
import { d as useReviewAsset, o as hasAssetReview, t as ASSET_REVIEW_LABEL } from "./logistics-operations-CgJ9tQ3o.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/logistics.operator.readiness-DdR3zZAe.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var CREDENTIAL = {
	current: {
		label: "Credentials current",
		tone: "success"
	},
	expiring: {
		label: "Expiring soon",
		tone: "warning"
	},
	expired: {
		label: "Expired",
		tone: "danger"
	},
	undeclared: {
		label: "Not declared",
		tone: "neutral"
	}
};
var REVIEW_TONE = {
	eligible: "success",
	restricted: "danger",
	info_requested: "warning",
	under_review: "info",
	submitted: "info",
	draft: "neutral"
};
function ReadinessPage() {
	const vehicles = useLogisticsVehicles();
	const drivers = useLogisticsDrivers();
	const companies = useLogisticsCompanies();
	const [search, setSearch] = (0, import_react.useState)("");
	const [credential, setCredential] = (0, import_react.useState)("all");
	const [reviewing, setReviewing] = (0, import_react.useState)(null);
	const companyName = (0, import_react.useMemo)(() => {
		const map = new Map((companies.data?.results ?? []).map((c) => [c.id, c.name]));
		return (id) => map.get(id) ?? "Unknown company";
	}, [companies.data]);
	const vehicleRows = vehicles.data?.results ?? [];
	const driverRows = drivers.data?.results ?? [];
	const reviewLive = hasAssetReview([...vehicleRows, ...driverRows]);
	const q = search.trim().toLowerCase();
	const keep = (status, hay) => (credential === "all" || status === credential) && (!q || hay.some((h) => h.toLowerCase().includes(q)));
	const shownVehicles = vehicleRows.filter((v) => keep(v.credential_status, [
		v.registration,
		v.make,
		v.model,
		v.vehicle_type,
		companyName(v.company)
	]));
	const shownDrivers = driverRows.filter((d) => keep(d.credential_status, [
		d.full_name,
		d.licence_number,
		d.licence_class,
		companyName(d.company)
	]));
	const count = (status) => vehicleRows.filter((v) => v.credential_status === status).length + driverRows.filter((d) => d.credential_status === status).length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, {
		role: "operator",
		breadcrumbs: [{
			label: "Compliance Operations",
			to: "/logistics/operator"
		}, { label: "Fleet & drivers" }],
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
				title: "Fleet & driver readiness",
				description: "Every vehicle and driver across applicants, checked on its own. Only an eligible vehicle and driver can be put on a trip."
			}),
			!reviewLive && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mb-5 rounded-xl border border-[var(--warning)]/60 bg-[var(--warning)]/10 px-4 py-3 text-sm",
				children: "Per-vehicle and per-driver decisions switch on when the backend review endpoint is live (task BE-L1). Until then this page shows each asset's credential status from its declared dates."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Current",
						value: count("current"),
						icon: CircleCheck,
						tone: "success",
						active: credential === "current",
						onClick: () => setCredential(credential === "current" ? "all" : "current")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Expiring soon",
						value: count("expiring"),
						icon: TriangleAlert,
						tone: "warning",
						active: credential === "expiring",
						onClick: () => setCredential(credential === "expiring" ? "all" : "expiring")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Expired",
						value: count("expired"),
						icon: ShieldX,
						tone: "danger",
						active: credential === "expired",
						onClick: () => setCredential(credential === "expired" ? "all" : "expired")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Not declared",
						value: count("undeclared"),
						icon: CircleDashed,
						tone: "neutral",
						active: credential === "undeclared",
						onClick: () => setCredential(credential === "undeclared" ? "all" : "undeclared")
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative mb-4 sm:w-80",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					className: "pl-8",
					value: search,
					onChange: (e) => setSearch(e.target.value),
					placeholder: "Registration, name, licence or company",
					"aria-label": "Search vehicles and drivers"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
				defaultValue: "vehicles",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsList, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsTrigger, {
						value: "vehicles",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Truck, { className: "mr-1.5 size-4" }),
							" Vehicles (",
							shownVehicles.length,
							")"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsTrigger, {
						value: "drivers",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, { className: "mr-1.5 size-4" }),
							" Drivers (",
							shownDrivers.length,
							")"
						]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
						value: "vehicles",
						className: "mt-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
							bodyClassName: "p-0",
							children: vehicles.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "p-6 text-center text-sm text-muted-foreground",
								children: "Loading…"
							}) : shownVehicles.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "p-6 text-center text-sm text-muted-foreground",
								children: "No vehicles match."
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "overflow-x-auto",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
									className: "w-full text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
										className: "bg-muted/50 text-left text-xs text-muted-foreground",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "px-4 py-2.5 font-medium",
												children: "Vehicle"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "px-4 py-2.5 font-medium",
												children: "Company"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "px-4 py-2.5 font-medium",
												children: "Insurance"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "px-4 py-2.5 font-medium",
												children: "Roadworthiness"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "px-4 py-2.5 font-medium",
												children: "Declared"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "px-4 py-2.5 font-medium",
												children: "Status"
											}),
											reviewLive && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "px-4 py-2.5 text-right font-medium",
												children: "Decision"
											})
										] })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
										className: "divide-y divide-border",
										children: shownVehicles.map((v) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
												className: "px-4 py-3",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "font-mono font-medium",
													children: v.registration
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-xs text-muted-foreground",
													children: [
														v.year,
														" ",
														v.make,
														" ",
														v.model,
														" · ",
														v.vehicle_type,
														" · ",
														v.capacity,
														" ",
														v.capacity_unit
													]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "px-4 py-3",
												children: companyName(v.company)
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
												className: "px-4 py-3",
												children: [v.insurance_expiry ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExpiryBadge, {
													date: v.insurance_expiry,
													compact: true
												}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, { children: "Not dated" }), v.insurer && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "mt-1 text-xs text-muted-foreground",
													children: v.insurer
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "px-4 py-3",
												children: v.roadworthiness_expiry ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExpiryBadge, {
													date: v.roadworthiness_expiry,
													compact: true
												}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, { children: "Not dated" })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
												className: "px-4 py-3 text-xs",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Declared, {
														ok: v.insurance_declared,
														label: "Insurance"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Declared, {
														ok: v.roadworthiness_declared,
														label: "Roadworthiness"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Declared, {
														ok: v.safety_equipment_declared,
														label: "Safety equipment"
													})
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "px-4 py-3",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusCell, {
													credential: v.credential_status,
													review: v.review_status,
													reason: v.review_reason
												})
											}),
											reviewLive && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "px-4 py-3 text-right",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
													size: "sm",
													onClick: () => setReviewing({
														kind: "vehicles",
														row: v
													}),
													children: "Review"
												})
											})
										] }, v.id))
									})]
								})
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
						value: "drivers",
						className: "mt-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
							bodyClassName: "p-0",
							children: drivers.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "p-6 text-center text-sm text-muted-foreground",
								children: "Loading…"
							}) : shownDrivers.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "p-6 text-center text-sm text-muted-foreground",
								children: "No drivers match."
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "overflow-x-auto",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
									className: "w-full text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
										className: "bg-muted/50 text-left text-xs text-muted-foreground",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "px-4 py-2.5 font-medium",
												children: "Driver"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "px-4 py-2.5 font-medium",
												children: "Company"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "px-4 py-2.5 font-medium",
												children: "Licence"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "px-4 py-2.5 font-medium",
												children: "Medical"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "px-4 py-2.5 font-medium",
												children: "Experience"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "px-4 py-2.5 font-medium",
												children: "Status"
											}),
											reviewLive && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "px-4 py-2.5 text-right font-medium",
												children: "Decision"
											})
										] })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
										className: "divide-y divide-border",
										children: shownDrivers.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
												className: "px-4 py-3",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "font-medium",
													children: d.full_name
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs text-muted-foreground",
													children: d.employment_relationship || "—"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "px-4 py-3",
												children: companyName(d.company)
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
												className: "px-4 py-3",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "font-mono text-xs",
														children: d.licence_number
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "mb-1 text-xs text-muted-foreground",
														children: ["Class ", d.licence_class]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExpiryBadge, {
														date: d.licence_expiry,
														compact: true
													})
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "px-4 py-3",
												children: d.medical_expiry ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExpiryBadge, {
													date: d.medical_expiry,
													compact: true
												}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, { children: "Not dated" })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
												className: "px-4 py-3 text-xs",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [d.years_experience, " years"] }),
													d.mineral_haulage_experience && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-muted-foreground",
														children: ["Minerals: ", d.mineral_haulage_experience]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Declared, {
														ok: d.safety_training_declared,
														label: "Safety training"
													})
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "px-4 py-3",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusCell, {
													credential: d.credential_status,
													review: d.review_status,
													reason: d.review_reason
												})
											}),
											reviewLive && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "px-4 py-3 text-right",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
													size: "sm",
													onClick: () => setReviewing({
														kind: "drivers",
														row: d
													}),
													children: "Review"
												})
											})
										] }, d.id))
									})]
								})
							})
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReviewDialog, {
				target: reviewing,
				onClose: () => setReviewing(null)
			})
		]
	});
}
function Declared({ ok, label }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
		className: "flex items-center gap-1",
		children: [ok ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-3.5 text-[var(--success-foreground)]" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleDashed, { className: "size-3.5 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: ok ? "" : "text-muted-foreground",
			children: label
		})]
	});
}
function StatusCell({ credential, review, reason }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-1",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
				tone: CREDENTIAL[credential].tone,
				children: CREDENTIAL[credential].label
			}),
			review && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
				tone: REVIEW_TONE[review] ?? "neutral",
				children: ASSET_REVIEW_LABEL[review] ?? review
			}),
			reason && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-[14rem] text-xs text-muted-foreground",
				children: reason
			})
		]
	});
}
function ReviewDialog({ target, onClose }) {
	const review = useReviewAsset();
	const [reason, setReason] = (0, import_react.useState)("");
	const label = target ? target.kind === "vehicles" ? target.row.registration : target.row.full_name : "";
	const decide = async (decision) => {
		if (!target) return;
		if (decision !== "eligible" && !reason.trim()) {
			toast.error("Give a reason", { description: "The company is told why." });
			return;
		}
		if (decision === "eligible" && target.row.credential_status === "expired") {
			toast.error("This asset has an expired credential", { description: "It cannot be made eligible until a current document is on file." });
			return;
		}
		try {
			await review.mutateAsync({
				kind: target.kind,
				id: target.row.id,
				decision,
				reason: reason.trim()
			});
			toast.success(`${label} marked ${ASSET_REVIEW_LABEL[decision].toLowerCase()}`);
			setReason("");
			onClose();
		} catch (err) {
			toast.error("Could not record the decision", { description: err instanceof Error ? err.message : "Please try again." });
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open: target !== null,
		onOpenChange: (o) => !o && onClose(),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, { children: ["Review ", label] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: "Eligible means it can be assigned to a trip. Restricted blocks assignment until the issue is fixed." })] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-1.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
					htmlFor: "asset-reason",
					children: "Reason"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
					id: "asset-reason",
					value: reason,
					onChange: (e) => setReason(e.target.value),
					placeholder: "Required for restricted or information requested"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, {
				className: "gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "outline",
						disabled: review.isPending,
						onClick: () => decide("info_requested"),
						children: "Request information"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "outline",
						disabled: review.isPending,
						onClick: () => decide("restricted"),
						children: "Restrict"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						disabled: review.isPending,
						onClick: () => decide("eligible"),
						children: "Mark eligible"
					})
				]
			})
		] })
	});
}
//#endregion
export { ReadinessPage as component };
