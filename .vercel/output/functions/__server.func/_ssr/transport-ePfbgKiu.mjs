import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { En as ArrowRight, G as PackageCheck, O as Search, Qt as Circle, d as TriangleAlert, h as Timer, in as CircleCheck, tt as MapPin, u as Truck } from "../_libs/lucide-react.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-Dg1urBTx.mjs";
import { g as useLogisticsCompanies } from "./logistics-queries-B4RY_B5Z.mjs";
import { a as KeyValue, c as Pill, o as PageHeader, p as StatCard, s as Panel } from "./AppShell-Bs0XCgDv.mjs";
import { a as MOVEMENT_STATUS_LABEL, c as useIncidents, i as MOVEMENT_STAGES, l as useMovement, n as DELIVERY_STATUS_LABEL, r as INCIDENT_STATUS_LABEL, s as useDeliveries, u as useMovements } from "./logistics-operations-CgJ9tQ3o.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/transport-ePfbgKiu.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var STATUS_TONE = {
	scheduled: "neutral",
	assigned: "info",
	loading: "info",
	in_transit: "info",
	delayed: "warning",
	arrived: "info",
	delivered: "success",
	cancelled: "danger"
};
var ACTIVE = [
	"assigned",
	"loading",
	"in_transit",
	"delayed",
	"arrived"
];
function fmtDateTime(value) {
	if (!value) return "—";
	const t = Date.parse(value);
	if (Number.isNaN(t)) return value;
	return new Date(t).toLocaleString("en-GB", {
		day: "numeric",
		month: "short",
		year: "numeric",
		hour: "2-digit",
		minute: "2-digit"
	});
}
function useCompanyName() {
	const companies = useLogisticsCompanies();
	return (0, import_react.useMemo)(() => {
		const map = new Map((companies.data?.results ?? []).map((c) => [c.id, c.name]));
		return (id) => map.get(id) ?? "Unknown company";
	}, [companies.data]);
}
/** Cargo details still kept in metadata until the backend promotes them (BE-L4). */
function cargoField(m, ...keys) {
	for (const key of keys) {
		const v = m.metadata?.[key];
		if (v !== void 0 && v !== null && String(v).trim() !== "") return String(v);
	}
	return null;
}
function MovementList({ basePath }) {
	const movements = useMovements();
	const companyName = useCompanyName();
	const [search, setSearch] = (0, import_react.useState)("");
	const [status, setStatus] = (0, import_react.useState)("active");
	const all = movements.data?.results ?? [];
	const q = search.trim().toLowerCase();
	const rows = all.filter((m) => (status === "all" || (status === "active" ? ACTIVE.includes(m.status) : m.status === status)) && (!q || [
		m.reference,
		m.mineral,
		m.origin,
		m.destination,
		m.miner,
		m.buyer,
		m.vehicle_registration ?? "",
		m.driver_name ?? "",
		companyName(m.company)
	].some((h) => h.toLowerCase().includes(q))));
	const count = (s) => all.filter((m) => m.status === s).length;
	const now = Date.now();
	const late = all.filter((m) => ACTIVE.includes(m.status) && m.eta_at && Date.parse(m.eta_at) < now).length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Transport oversight",
			description: "Mineral movements across logistics companies: who is carrying what, where it is and whether it arrived as expected."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					label: "On the road",
					value: count("in_transit") + count("loading"),
					icon: Truck,
					tone: "info"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					label: "Delayed",
					value: count("delayed"),
					icon: TriangleAlert,
					tone: "warning"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					label: "Past ETA",
					value: late,
					icon: Timer,
					tone: late ? "danger" : "success"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					label: "Delivered",
					value: count("delivered"),
					icon: PackageCheck,
					tone: "success"
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-4 flex flex-col gap-2 sm:flex-row",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative sm:w-80",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					className: "pl-8",
					value: search,
					onChange: (e) => setSearch(e.target.value),
					placeholder: "Reference, mineral, route, vehicle or company",
					"aria-label": "Search movements"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
				value: status,
				onValueChange: (v) => setStatus(v),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
					className: "sm:w-52",
					"aria-label": "Filter by status",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
						value: "active",
						children: "Active trips"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
						value: "all",
						children: "All trips"
					}),
					Object.entries(MOVEMENT_STATUS_LABEL).map(([value, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
						value,
						children: label
					}, value))
				] })]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
			bodyClassName: "p-0",
			children: movements.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "p-6 text-center text-sm text-muted-foreground",
				children: "Loading…"
			}) : movements.error ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "p-6 text-center text-sm text-muted-foreground",
				children: ["Could not load movements: ", movements.error.message]
			}) : rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "p-6 text-center text-sm text-muted-foreground",
				children: "No movements match."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "overflow-x-auto",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
					className: "w-full text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
						className: "bg-muted/50 text-left text-xs text-muted-foreground",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-4 py-2.5 font-medium",
								children: "Movement"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-4 py-2.5 font-medium",
								children: "Company"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-4 py-2.5 font-medium",
								children: "Route"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-4 py-2.5 font-medium",
								children: "Cargo"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-4 py-2.5 font-medium",
								children: "Vehicle & driver"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-4 py-2.5 font-medium",
								children: "Pickup / ETA"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-4 py-2.5 font-medium",
								children: "Status"
							})
						] })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
						className: "divide-y divide-border",
						children: rows.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							className: "hover:bg-muted/30",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
									className: "px-4 py-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: `${basePath}/$movementId`,
										params: { movementId: m.id },
										className: "font-mono text-xs font-medium text-[var(--link)] hover:underline",
										children: m.reference
									}), m.batch_id && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs text-muted-foreground",
										children: ["Batch ", m.batch_id]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-4 py-3",
									children: companyName(m.company)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
									className: "px-4 py-3 text-xs",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: m.origin }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "mx-1 inline size-3 text-muted-foreground" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: m.destination })
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
									className: "px-4 py-3",
									children: [m.mineral || "—", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted-foreground",
										children: m.quantity_display || `${m.quantity} ${m.quantity_unit}`
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
									className: "px-4 py-3 text-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-mono",
										children: m.vehicle_registration ?? "No vehicle"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-muted-foreground",
										children: m.driver_name ?? "No driver"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
									className: "px-4 py-3 text-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: fmtDateTime(m.pickup_at) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-muted-foreground",
										children: ["ETA ", fmtDateTime(m.eta_at)]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-4 py-3",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
										tone: STATUS_TONE[m.status],
										children: MOVEMENT_STATUS_LABEL[m.status]
									})
								})
							]
						}, m.id))
					})]
				})
			})
		})
	] });
}
function StageStrip({ status }) {
	const reached = status === "delayed" ? MOVEMENT_STAGES.indexOf("in_transit") : MOVEMENT_STAGES.indexOf(status);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
		className: "flex flex-wrap items-center gap-2",
		children: [MOVEMENT_STAGES.map((stage, i) => {
			const done = status !== "cancelled" && i <= reached;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "flex items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: cn("inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium", done ? "border-[var(--success)] bg-[var(--success)]/40 text-[var(--success-foreground)]" : "border-border text-muted-foreground"),
					children: [done ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Circle, { className: "size-3.5" }), MOVEMENT_STATUS_LABEL[stage]]
				}), i < MOVEMENT_STAGES.length - 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-px w-3 bg-border" })]
			}, stage);
		}), (status === "delayed" || status === "cancelled") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
			tone: STATUS_TONE[status],
			children: MOVEMENT_STATUS_LABEL[status]
		})]
	});
}
function MovementDetail({ movementId, readOnly }) {
	const movement = useMovement(movementId);
	const deliveries = useDeliveries({
		movement: movementId,
		page_size: 50
	});
	const incidents = useIncidents({
		movement: movementId,
		page_size: 50
	});
	const companyName = useCompanyName();
	const m = movement.data;
	if (movement.isPending) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "p-6 text-center text-sm text-muted-foreground",
		children: "Loading movement…"
	});
	if (!m) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
		className: "text-sm text-muted-foreground",
		children: ["This movement could not be loaded", movement.error ? `: ${movement.error.message}` : "."]
	}) });
	const seal = cargoField(m, "seal_number", "seal");
	const weighbridge = cargoField(m, "weighbridge_ticket", "weighbridge");
	const loaded = cargoField(m, "loaded_quantity");
	const hasGps = m.last_latitude && m.last_longitude;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: `Movement ${m.reference}`,
			description: `${companyName(m.company)} · ${m.mineral || "Cargo"} from ${m.origin} to ${m.destination}`,
			actions: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
				tone: STATUS_TONE[m.status],
				children: MOVEMENT_STATUS_LABEL[m.status]
			})
		}),
		readOnly && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mb-4 text-xs text-muted-foreground",
			children: "Read-only oversight view. Trips are run by the carrier in the Logistics Portal."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
			title: "Progress",
			className: "mb-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StageStrip, { status: m.status }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-xs text-muted-foreground",
				children: "A timestamped history of each stage, with evidence, arrives with the trip milestone record (backend task BE-L3)."
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-4 lg:grid-cols-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				title: "Cargo",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyValue, { items: [
					{
						label: "Mineral",
						value: m.mineral || "—"
					},
					{
						label: "Declared quantity",
						value: m.quantity_display || `${m.quantity} ${m.quantity_unit}`
					},
					{
						label: "Loaded quantity",
						value: loaded ?? "Not recorded"
					},
					{
						label: "Seal number",
						value: seal ?? "Not recorded"
					},
					{
						label: "Weighbridge ticket",
						value: weighbridge ?? "Not recorded"
					},
					{
						label: "Batch",
						value: m.batch_id || "—"
					},
					{
						label: "Miner",
						value: m.miner || "—"
					},
					{
						label: "Buyer",
						value: m.buyer || "—"
					},
					{
						label: "Transaction / RFQ",
						value: [m.transaction_id, m.rfq_id].filter(Boolean).join(" · ") || "—"
					}
				] })
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				title: "Carrier and timing",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyValue, { items: [
					{
						label: "Company",
						value: companyName(m.company)
					},
					{
						label: "Vehicle",
						value: m.vehicle_registration ?? "Not assigned"
					},
					{
						label: "Driver",
						value: m.driver_name ?? "Not assigned"
					},
					{
						label: "Movement type",
						value: m.movement_type || "—"
					},
					{
						label: "Pickup",
						value: fmtDateTime(m.pickup_at)
					},
					{
						label: "ETA",
						value: fmtDateTime(m.eta_at)
					},
					{
						label: "Delivered",
						value: fmtDateTime(m.delivered_at)
					},
					{
						label: "Last GPS",
						value: hasGps ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "size-3.5" }),
								Number(m.last_latitude).toFixed(4),
								", ",
								Number(m.last_longitude).toFixed(4),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-xs font-normal text-muted-foreground",
									children: [
										"(",
										fmtDateTime(m.last_gps_at),
										")"
									]
								})
							]
						}) : "No fix yet"
					}
				] })
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
			title: "Deliveries",
			description: "What the receiver recorded on arrival",
			className: "mt-4",
			bodyClassName: "p-0",
			children: deliveries.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "p-5 text-sm text-muted-foreground",
				children: "Loading…"
			}) : (deliveries.data?.results ?? []).length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "p-5 text-sm text-muted-foreground",
				children: "No delivery recorded yet."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "overflow-x-auto",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
					className: "w-full text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
						className: "bg-muted/50 text-left text-xs text-muted-foreground",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-4 py-2.5 font-medium",
								children: "Delivery"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-4 py-2.5 font-medium",
								children: "Destination"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-4 py-2.5 font-medium",
								children: "Expected"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-4 py-2.5 font-medium",
								children: "Received"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-4 py-2.5 font-medium",
								children: "Variance"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-4 py-2.5 font-medium",
								children: "Custody transferred"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-4 py-2.5 font-medium",
								children: "Status"
							})
						] })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
						className: "divide-y divide-border",
						children: (deliveries.data?.results ?? []).map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
								className: "px-4 py-3 font-mono text-xs",
								children: [d.reference, d.receipt_reference && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-muted-foreground",
									children: ["Receipt ", d.receipt_reference]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
								className: "px-4 py-3",
								children: [d.destination, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted-foreground",
									children: d.destination_type
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
								className: "px-4 py-3 tabular-nums",
								children: [
									d.expected_quantity,
									" ",
									d.quantity_unit
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-4 py-3 tabular-nums",
								children: d.received_quantity ? `${d.received_quantity} ${d.quantity_unit}` : "—"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-4 py-3 tabular-nums",
								children: d.variance ?? "—"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-4 py-3 text-xs",
								children: fmtDateTime(d.custody_transferred_at)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-4 py-3",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
									tone: d.status === "completed" ? "success" : d.status === "variance_flagged" ? "danger" : "info",
									children: DELIVERY_STATUS_LABEL[d.status]
								})
							})
						] }, d.id))
					})]
				})
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
			title: "Incidents and exceptions",
			className: "mt-4",
			bodyClassName: "p-0",
			children: incidents.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "p-5 text-sm text-muted-foreground",
				children: "Loading…"
			}) : (incidents.data?.results ?? []).length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "p-5 text-sm text-muted-foreground",
				children: "No incident reported on this trip."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "divide-y divide-border",
				children: (incidents.data?.results ?? []).map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "px-5 py-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-mono text-xs text-muted-foreground",
									children: i.reference
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
									tone: i.severity === "critical" || i.severity === "high" ? "danger" : i.severity === "medium" ? "warning" : "neutral",
									children: i.severity
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
									tone: i.status === "closed" || i.status === "resolved" ? "success" : "warning",
									children: INCIDENT_STATUS_LABEL[i.status]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-xs text-muted-foreground",
									children: [
										i.incident_type,
										" · ",
										fmtDateTime(i.occurred_at),
										i.location ? ` · ${i.location}` : ""
									]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1.5 text-sm",
							children: i.description
						}),
						i.immediate_action && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 text-xs text-muted-foreground",
							children: ["Action taken: ", i.immediate_action]
						}),
						i.resolution && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 text-xs text-muted-foreground",
							children: ["Resolution: ", i.resolution]
						})
					]
				}, i.id))
			})
		})
	] });
}
//#endregion
export { MovementList as n, MovementDetail as t };
