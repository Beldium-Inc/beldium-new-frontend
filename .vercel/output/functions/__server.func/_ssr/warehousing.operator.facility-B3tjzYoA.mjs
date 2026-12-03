import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { V as Pencil } from "../_libs/lucide-react.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { t as Textarea } from "./textarea-kko37XEX.mjs";
import { a as DialogHeader, i as DialogFooter, n as DialogContent, o as DialogTitle, s as DialogTrigger, t as Dialog } from "./dialog-DIo89e4g.mjs";
import { c as useUpdateWarehouse, l as useUpdateWarehousingFacility, o as useDemo } from "./store-BuE0O-XR.mjs";
import { n as labelStatus, t as AppShell } from "./app-shell-cUK8DRlo.mjs";
import { a as toneForStatus, i as StatusPill, n as Panel, t as Field } from "./compliance-ui-Dowmjn2B.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/warehousing.operator.facility-B3tjzYoA.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function FacilityPage() {
	const { myWarehouse, myApplication, state } = useDemo();
	const facilities = state.facilities.filter((f) => f.warehouse === myWarehouse?.id);
	if (!myWarehouse) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		role: "operator",
		title: "Facility profile",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
			title: "No warehouse on file",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted-foreground",
				children: "Your account has no registered warehouse yet."
			})
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		role: "operator",
		title: "Facility profile",
		subtitle: myWarehouse.name,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
					title: "Operating company",
					description: "Registered particulars held on file.",
					actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, {
							tone: toneForStatus(myApplication?.status ?? "not_started"),
							children: labelStatus(myApplication?.status ?? "not_started")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OperatorEditDialog, { warehouse: myWarehouse })]
					}),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-3 md:grid-cols-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Reference",
									value: myWarehouse.reference
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Registration number",
									value: myWarehouse.registration_number
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Trading name",
									value: myWarehouse.trading_name || "-"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Company type",
									value: myWarehouse.company_type || "-"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Incorporated on",
									value: myWarehouse.incorporated_on ?? "-"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Mineral title",
									value: myWarehouse.mineral_title || "-"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Contact",
									value: myWarehouse.contact_name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Email",
									value: myWarehouse.contact_email
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Phone",
									value: myWarehouse.contact_phone
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Licence number",
									value: myWarehouse.warehouse_license_number || "-"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Licence expiry",
									value: myWarehouse.license_expires_on ?? "-"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Services",
									value: myWarehouse.services.join(", ") || "-"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Storage categories",
									value: myWarehouse.storage_categories.join(", ") || "-"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Head office address",
									value: myWarehouse.head_office_address || "-"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Bankers",
									value: myWarehouse.bankers || "-"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Annual turnover",
									value: myWarehouse.annual_turnover || "-"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Staff count",
									value: myWarehouse.staff_count ?? "-"
								})
							]
						}),
						myWarehouse.directors.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs uppercase tracking-wide text-muted-foreground",
								children: "Directors"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-2 space-y-1",
								children: myWarehouse.directors.map((d, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "text-sm text-foreground",
									children: [
										d.name,
										" (",
										d.role,
										") ",
										d.bvn_verified ? "(BVN verified)" : "(BVN unverified)"
									]
								}, i))
							})]
						}),
						myWarehouse.shareholding.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs uppercase tracking-wide text-muted-foreground",
								children: "Shareholding"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-2 space-y-1",
								children: myWarehouse.shareholding.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "text-sm text-foreground",
									children: [
										s.holder,
										" (",
										s.percent,
										"%)"
									]
								}, i))
							})]
						})
					]
				}),
				facilities.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
					title: f.name,
					description: `${f.state}, ${f.country}`,
					actions: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FacilityEditDialog, { facility: f }),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-3 md:grid-cols-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Type",
								value: f.facility_type
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Address",
								value: f.address
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Capacity",
								value: `${Number(f.capacity).toLocaleString()} ${f.capacity_unit}`
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Coordinates",
								value: f.coordinates || "-"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Land title",
								value: f.land_title || "-"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Built area",
								value: f.built_area || "-"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Bays",
								value: f.bay_count ?? "-"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Loading docks",
								value: f.loading_dock_count ?? "-"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Facility contact",
								value: f.facility_contact || "-"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Fire certificate expiry",
								value: f.fire_certificate_expires_on ?? "-"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Insurance expiry",
								value: f.insurance_expires_on ?? "-"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Active",
								value: f.is_active ? "Yes" : "No"
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 grid gap-3 md:grid-cols-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Weighbridge",
								value: f.weighbridge_details || "-"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Laboratory",
								value: f.laboratory_details || "-"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Security",
								value: f.security_details || "-"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Fire system",
								value: f.fire_system_details || "-"
							})
						]
					})]
				}, f.id)),
				facilities.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
					title: "No facilities registered",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted-foreground",
						children: "Add a facility to begin recording storage zones and lots."
					})
				})
			]
		})
	});
}
function OperatorEditDialog({ warehouse }) {
	const [open, setOpen] = (0, import_react.useState)(false);
	const updateWarehouse = useUpdateWarehouse();
	const [form, setForm] = (0, import_react.useState)({
		contact_name: warehouse.contact_name,
		contact_email: warehouse.contact_email,
		contact_phone: warehouse.contact_phone,
		warehouse_license_number: warehouse.warehouse_license_number,
		license_expires_on: warehouse.license_expires_on ?? "",
		trading_name: warehouse.trading_name,
		company_type: warehouse.company_type,
		incorporated_on: warehouse.incorporated_on ?? "",
		mineral_title: warehouse.mineral_title,
		head_office_address: warehouse.head_office_address,
		bankers: warehouse.bankers,
		annual_turnover: warehouse.annual_turnover,
		staff_count: warehouse.staff_count?.toString() ?? ""
	});
	const set = (k) => (e) => setForm((f) => ({
		...f,
		[k]: e.target.value
	}));
	const submit = () => {
		updateWarehouse.mutateAsync({
			id: warehouse.id,
			patch: {
				contact_name: form.contact_name,
				contact_email: form.contact_email,
				contact_phone: form.contact_phone,
				warehouse_license_number: form.warehouse_license_number || void 0,
				license_expires_on: form.license_expires_on || null
			}
		}).then(() => {
			toast.success("Operating company profile updated");
			setOpen(false);
		}).catch(() => toast.error("Could not update the profile"));
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
		open,
		onOpenChange: setOpen,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTrigger, {
			asChild: true,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				variant: "outline",
				size: "sm",
				className: "gap-2 rounded-lg",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "size-3.5" }), " Edit"]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "max-h-[85vh] max-w-2xl overflow-y-auto",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Edit operating company" }) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-4 py-2 sm:grid-cols-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Contact name" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: form.contact_name,
								onChange: set("contact_name")
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Contact email" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: form.contact_email,
								onChange: set("contact_email")
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Contact phone" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: form.contact_phone,
								onChange: set("contact_phone")
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Licence number" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: form.warehouse_license_number,
								onChange: set("warehouse_license_number")
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Licence expiry" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								type: "date",
								value: form.license_expires_on,
								onChange: set("license_expires_on")
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "col-span-full text-xs text-muted-foreground",
							children: "Trading name, incorporation, mineral title and financial particulars are set during registration and reviewed by the compliance partner; contact your reviewer to amend them."
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "outline",
					onClick: () => setOpen(false),
					children: "Cancel"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					onClick: submit,
					disabled: updateWarehouse.isPending,
					className: "bg-link text-link-foreground hover:bg-link/90",
					children: "Save changes"
				})] })
			]
		})]
	});
}
function FacilityEditDialog({ facility }) {
	const [open, setOpen] = (0, import_react.useState)(false);
	const updateFacility = useUpdateWarehousingFacility();
	const [form, setForm] = (0, import_react.useState)({
		coordinates: facility.coordinates,
		land_title: facility.land_title,
		built_area: facility.built_area,
		bay_count: facility.bay_count?.toString() ?? "",
		loading_dock_count: facility.loading_dock_count?.toString() ?? "",
		facility_contact: facility.facility_contact,
		weighbridge_details: facility.weighbridge_details,
		laboratory_details: facility.laboratory_details,
		security_details: facility.security_details,
		fire_system_details: facility.fire_system_details,
		fire_certificate_expires_on: facility.fire_certificate_expires_on ?? "",
		insurance_expires_on: facility.insurance_expires_on ?? ""
	});
	const set = (k) => (e) => setForm((f) => ({
		...f,
		[k]: e.target.value
	}));
	const submit = () => {
		updateFacility.mutateAsync({
			id: facility.id,
			patch: {
				coordinates: form.coordinates,
				land_title: form.land_title,
				built_area: form.built_area,
				bay_count: form.bay_count ? Number(form.bay_count) : null,
				loading_dock_count: form.loading_dock_count ? Number(form.loading_dock_count) : null,
				facility_contact: form.facility_contact,
				weighbridge_details: form.weighbridge_details,
				laboratory_details: form.laboratory_details,
				security_details: form.security_details,
				fire_system_details: form.fire_system_details,
				fire_certificate_expires_on: form.fire_certificate_expires_on || null,
				insurance_expires_on: form.insurance_expires_on || null
			}
		}).then(() => {
			toast.success("Facility profile updated");
			setOpen(false);
		}).catch(() => toast.error("Could not update the facility"));
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
		open,
		onOpenChange: setOpen,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTrigger, {
			asChild: true,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				variant: "outline",
				size: "sm",
				className: "gap-2 rounded-lg",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "size-3.5" }), " Edit"]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "max-h-[85vh] max-w-2xl overflow-y-auto",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, { children: ["Edit facility: ", facility.name] }) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-4 py-2 sm:grid-cols-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Coordinates" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: form.coordinates,
								onChange: set("coordinates"),
								placeholder: "lat, lng"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Land title" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: form.land_title,
								onChange: set("land_title")
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Built area" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: form.built_area,
								onChange: set("built_area"),
								placeholder: "e.g. 4,500 sqm"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Facility contact" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: form.facility_contact,
								onChange: set("facility_contact")
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Bay count" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								type: "number",
								value: form.bay_count,
								onChange: set("bay_count")
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Loading dock count" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								type: "number",
								value: form.loading_dock_count,
								onChange: set("loading_dock_count")
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Fire certificate expiry" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								type: "date",
								value: form.fire_certificate_expires_on,
								onChange: set("fire_certificate_expires_on")
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Insurance expiry" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								type: "date",
								value: form.insurance_expires_on,
								onChange: set("insurance_expires_on")
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "col-span-full space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Weighbridge details" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
								value: form.weighbridge_details,
								onChange: set("weighbridge_details"),
								rows: 2
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "col-span-full space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Laboratory details" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
								value: form.laboratory_details,
								onChange: set("laboratory_details"),
								rows: 2
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "col-span-full space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Security details" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
								value: form.security_details,
								onChange: set("security_details"),
								rows: 2
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "col-span-full space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Fire system details" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
								value: form.fire_system_details,
								onChange: set("fire_system_details"),
								rows: 2
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "outline",
					onClick: () => setOpen(false),
					children: "Cancel"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					onClick: submit,
					disabled: updateFacility.isPending,
					className: "bg-link text-link-foreground hover:bg-link/90",
					children: "Save changes"
				})] })
			]
		})]
	});
}
//#endregion
export { FacilityPage as component };
