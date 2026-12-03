import { i as __toESM } from "../_runtime.mjs";
import { a as homeFor, t as COMPLIANCE_SITE_VERTICALS } from "./verticals-qj1aJwpj.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { r as useSession } from "./session-kMVJ3CWi.mjs";
import { S as useNavigate, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import { t as BeldiumLogo } from "./beldium-logo-Ct9i_Opf.mjs";
import { C as ShieldCheck, Lt as FileCheckCorner, W as PackagePlus, Zt as ClipboardCheck, b as Siren, tt as MapPin, u as Truck, wn as BadgeCheck, yn as Boxes } from "../_libs/lucide-react.mjs";
import { d as qcUrl, f as warehouseUrl, l as isWarehouseHost, t as complianceUrl } from "./hosts-Drzi0nGq.mjs";
import { t as MINER_PORTAL_URL } from "./options-ytCdyKm-.mjs";
//#region ../../../node_modules/.nitro/vite/services/ssr/assets/routes-bcJHv9-N.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var DAILY_WORK = [
	{
		icon: PackagePlus,
		title: "Receive",
		body: "Log every inbound consignment against its waybill, weighbridge ticket and seal numbers."
	},
	{
		icon: MapPin,
		title: "Store",
		body: "Put each lot in a named zone or bay so custody is clear at any moment."
	},
	{
		icon: Boxes,
		title: "Track inventory",
		body: "Quantities, owners, quarantine and holds on one register for every facility."
	},
	{
		icon: Truck,
		title: "Release",
		body: "Request releases against the owner's instruction and keep the authorisation trail."
	},
	{
		icon: Siren,
		title: "Report incidents",
		body: "Record losses, damage, security breaches and spills, and close them with evidence."
	},
	{
		icon: ClipboardCheck,
		title: "Stay accredited",
		body: "Keep licences, insurance and facility documents current and answer reviewer requests."
	}
];
var STEPS = [
	"Create your account and verify your email.",
	"Register your company and its warehouses.",
	"Upload your operating licence, insurance and facility documents.",
	"A Beldium compliance partner reviews and inspects the facility.",
	"Once accredited, run receiving, inventory and releases here."
];
/**
* The front door of warehouse.beldium.com: for operators of mineral
* warehouses, depots and bonded stores. The compliance partners and
* regulators who review them use the compliance site.
*/
function WarehouseLanding() {
	const { session, hydrated } = useSession();
	const navigate = useNavigate();
	import_react.useEffect(() => {
		if (hydrated && session?.vertical === "warehousing" && session.role === "operator") navigate({
			to: homeFor(session.vertical, session.role),
			replace: true
		});
	}, [
		hydrated,
		session,
		navigate
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-vertical": "warehousing",
		className: "min-h-screen bg-muted/40",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
			className: "border-b border-border bg-surface",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/",
					className: "flex items-center gap-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BeldiumLogo, { className: "size-9" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "leading-tight",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block font-display text-sm font-semibold",
							children: "Beldium"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block text-xs text-muted-foreground",
							children: "Warehouse Operators"
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						variant: "ghost",
						size: "sm",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/signin",
							children: "Sign in"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						size: "sm",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/onboarding/sector",
							children: "Register"
						})
					})]
				})]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			className: "mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-14",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "rounded-[24px] border border-border bg-surface p-7 shadow-panel sm:p-12",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-semibold tracking-[0.18em] text-brand uppercase",
							children: "For mineral warehouses, depots and bonded stores"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "mt-4 max-w-3xl font-display text-4xl leading-tight font-semibold tracking-tight sm:text-5xl",
							children: "Run your warehouse with a custody record buyers and regulators trust"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground",
							children: "Record every lot you receive, where it sits and when it leaves. Keep your facility accredited with Beldium's independent compliance partners, all in one workspace."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-8 flex flex-wrap items-center gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								size: "lg",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/onboarding/sector",
									children: "Register your warehouse"
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								size: "lg",
								variant: "outline",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/signin",
									children: "Sign in"
								})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-4 text-sm text-muted-foreground",
							children: [
								"Joining your company's team? Choose",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-medium text-foreground",
									children: "Register"
								}),
								", then",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-medium text-foreground",
									children: "Join your company's warehouse team"
								}),
								" ",
								"and enter the code your administrator gave you."
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "mt-10",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-xl font-semibold",
						children: "What you do here"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
						children: DAILY_WORK.map(({ icon: Icon, title, body }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-[18px] border border-border bg-card p-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-5 text-brand" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-3 font-display text-base font-semibold",
									children: title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1.5 text-sm leading-relaxed text-muted-foreground",
									children: body
								})
							]
						}, title))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "mt-10 grid gap-6 lg:grid-cols-[1.2fr_1fr]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-[18px] border border-border bg-card p-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-xl font-semibold",
							children: "How accreditation works"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
							className: "mt-4 space-y-3",
							children: STEPS.map((step, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex gap-3 text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "grid size-6 shrink-0 place-items-center rounded-full bg-brand-soft font-semibold text-brand",
									children: i + 1
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "pt-0.5 text-muted-foreground",
									children: step
								})]
							}, step))
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-[18px] bg-brand-soft/60 p-6",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "size-5 text-brand" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-3 font-display text-base font-semibold text-brand",
									children: "Independent review"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1.5 text-sm leading-relaxed text-muted-foreground",
									children: "Your application is reviewed by an accredited compliance partner, not by Beldium sales or by you. Regulators see the outcome read-only."
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-[18px] bg-brand-soft/60 p-6",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BadgeCheck, { className: "size-5 text-brand" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-3 font-display text-base font-semibold text-brand",
									children: "Not a government permit"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1.5 text-sm leading-relaxed text-muted-foreground",
									children: "Beldium accreditation is an independent verification record. It does not replace your operating licence or any statutory approval."
								})
							]
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-10 text-center text-sm text-muted-foreground",
					children: [
						"A compliance firm or regulator reviewing warehouses?",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: complianceUrl("/signin"),
							className: "font-semibold text-brand underline",
							children: "Go to the compliance site"
						})
					]
				})
			]
		})]
	});
}
var highlights = [
	{
		icon: ShieldCheck,
		title: "Verified partners",
		body: "Organisation verification, conflict of interest and independence checks."
	},
	{
		icon: FileCheckCorner,
		title: "Document assurance",
		body: "Corporate, professional, governance and insurance documentation."
	},
	{
		icon: MapPin,
		title: "Field inspection",
		body: "GPS-backed site inspection capability across Nigerian states."
	}
];
function EntryPage() {
	if (isWarehouseHost()) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WarehouseLanding, {});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ComplianceEntryPage, {});
}
function ComplianceEntryPage() {
	const { session, hydrated } = useSession();
	const navigate = useNavigate();
	import_react.useEffect(() => {
		if (hydrated && session) navigate({ to: homeFor(session.vertical, session.role) });
	}, [
		hydrated,
		session,
		navigate
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "min-h-screen bg-muted/40 px-4 py-10 sm:px-6 sm:py-14",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto w-full max-w-5xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-8 flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BeldiumLogo, { className: "size-10" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-semibold tracking-[0.18em] text-brand uppercase",
						children: "Beldium · Compliance Platform"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-[24px] border border-border bg-surface p-7 shadow-panel sm:p-12",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "max-w-2xl font-display text-4xl leading-tight font-semibold tracking-tight sm:text-5xl",
							children: "Compliance assurance across the minerals value chain"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground",
							children: "Register your organisation to review, verify, monitor or provide compliance services across the Beldium compliance sectors, from pit to port."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-8 flex flex-wrap items-center gap-5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								size: "lg",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/onboarding/sector",
									children: "Get started"
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm text-muted-foreground",
								children: [
									"Already have an account?",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/signin",
										className: "font-semibold text-brand underline",
										children: "Sign in"
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-4 text-sm text-muted-foreground",
							children: [
								"Registering as a miner or mining organisation?",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: MINER_PORTAL_URL,
									className: "font-semibold text-brand underline",
									children: "Go to the Miner Portal"
								}),
								" ",
								"A separate, standalone workspace for your organisation, sites and compliance."
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-2 text-sm text-muted-foreground",
							children: [
								"A laboratory or Quality & Control professional?",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: qcUrl("/"),
									className: "font-semibold text-brand underline",
									children: "Go to the Quality & Control site"
								}),
								" ",
								"Sample custody, testing and certificates have their own site."
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-2 text-sm text-muted-foreground",
							children: [
								"Run a mineral warehouse, depot or bonded store?",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: warehouseUrl("/"),
									className: "font-semibold text-brand underline",
									children: "Go to the warehouse operator site"
								}),
								" ",
								"Receiving, inventory and releases have their own site."
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-12 grid gap-4 sm:grid-cols-3",
							children: highlights.map(({ icon: Icon, title, body }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-[18px] bg-brand-soft/60 p-5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-5 text-brand" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-3 font-display text-base font-semibold text-brand",
										children: title
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1.5 text-sm leading-relaxed text-muted-foreground",
										children: body
									})
								]
							}, title))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-10 border-t border-border pt-8",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-semibold tracking-wider text-muted-foreground uppercase",
								children: "Compliance sectors"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-4 flex flex-wrap gap-2",
								children: COMPLIANCE_SITE_VERTICALS.map((v) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium",
									children: v.name
								}, v.slug))
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-8 text-center text-[11px] text-muted-foreground",
					children: "Accounts and email verification are live. Compliance review steps are still simulated in your browser."
				})
			]
		})
	});
}
//#endregion
export { EntryPage as component };
