//#region ../../../node_modules/.nitro/vite/services/ssr/assets/data-CUA4ob17.js
var roleCatalogue = [
	{
		role: "compliance-org",
		title: "Compliance Organisation",
		blurb: "An independent organisation providing compliance, verification, inspection, environmental, regulatory or technical assessment services in your sector.",
		permissions: [
			"Register organisation & personnel",
			"Run compliance reviews",
			"File inspection reports",
			"Raise non-conformities"
		],
		needsOrganisation: true
	},
	{
		role: "compliance-officer",
		title: "Compliance Officer",
		blurb: "An authorised professional working under an existing organisation.",
		permissions: [
			"Work assigned reviews",
			"Upload evidence",
			"Track corrective actions"
		],
		needsOrganisation: true,
		joinOnly: true
	},
	{
		role: "regulator-org",
		title: "Regulatory / Oversight Organisation",
		blurb: "A government agency or authorised institution participating in oversight.",
		permissions: [
			"View compliance register",
			"Request information",
			"Acknowledge submissions"
		],
		needsOrganisation: true,
		oversight: true
	},
	{
		role: "regulator-officer",
		title: "Regulatory / Oversight Officer",
		blurb: "An authorised user operating under an approved regulatory organisation.",
		permissions: [
			"View assigned register",
			"Request information",
			"Flag sites"
		],
		needsOrganisation: true,
		joinOnly: true,
		oversight: true
	},
	{
		role: "independent",
		title: "Independent Compliance Professional",
		blurb: "An individual professional providing eligible compliance services independently.",
		permissions: [
			"Accept assignments",
			"Upload accreditation evidence",
			"File findings"
		],
		needsOrganisation: false
	}
];
/** Quality & Control names its account types after its own trade. */
var qualityRoleCatalogue = [
	{
		role: "compliance-org",
		title: "Quality & Control Organisation",
		blurb: "Laboratories, assay, inspection and conformity assessment organisations operating one or more facilities.",
		permissions: [],
		needsOrganisation: true,
		registersOnly: true,
		note: "Organisation · 11 application steps"
	},
	{
		role: "compliance-officer",
		title: "Quality & Control Officer / Inspector",
		blurb: "Individual inspectors and sampling officers working for a Q&C organisation.",
		permissions: [],
		needsOrganisation: true,
		joinOnly: true,
		note: "Individual · 8 application steps"
	},
	{
		role: "laboratory-analyst",
		title: "Laboratory Analyst",
		blurb: "Bench analysts running accredited methods inside a registered laboratory.",
		permissions: [],
		needsOrganisation: true,
		joinOnly: true,
		note: "Individual"
	},
	{
		role: "regulator-org",
		title: "Regulatory / Oversight Organisation",
		blurb: "Ministries, agencies and standards bodies supervising mineral quality and trade.",
		permissions: [],
		needsOrganisation: true,
		oversight: true,
		note: "Organisation"
	},
	{
		role: "regulator-officer",
		title: "Regulatory / Oversight Officer",
		blurb: "An authorised user operating under an approved regulatory organisation.",
		permissions: [],
		needsOrganisation: true,
		joinOnly: true,
		oversight: true,
		note: "Individual"
	},
	{
		role: "independent",
		title: "Independent Quality Professional",
		blurb: "An individual professional providing eligible quality and control services independently.",
		permissions: [],
		needsOrganisation: false,
		note: "Individual"
	}
];
/**
* Logistics Compliance roles, worded as in the Logistics Compliance onboarding
* specification (section A). Operators, carriers, fleet owners and drivers
* register separately on the Logistics Portal, not here.
*/
var logisticsRoleCatalogue = [
	{
		role: "compliance-org",
		title: "Compliance Organisation",
		blurb: "Independent organisation applying to provide verification, inspection, technical, environmental or regulatory assessment services.",
		permissions: [],
		needsOrganisation: true
	},
	{
		role: "compliance-officer",
		title: "Compliance Officer",
		blurb: "Authorised professional joining an approved compliance organisation.",
		permissions: [],
		needsOrganisation: true,
		joinOnly: true
	},
	{
		role: "regulator-org",
		title: "Regulatory / Oversight Organisation",
		blurb: "Government agency or other authorised oversight institution.",
		permissions: [],
		needsOrganisation: true,
		oversight: true
	},
	{
		role: "regulator-officer",
		title: "Regulatory / Oversight Officer",
		blurb: "Invited staff member of an approved oversight organisation.",
		permissions: [],
		needsOrganisation: true,
		joinOnly: true,
		oversight: true
	},
	{
		role: "independent",
		title: "Independent Compliance Professional",
		blurb: "Individual applying for independent verification assignments, subject to approval.",
		permissions: [],
		needsOrganisation: false
	}
];
/** Logistics also onboards the haulage companies the partners review. */
var logisticsCompanyRole = {
	role: "logistics-company",
	title: "Logistics Company",
	blurb: "A haulage or transport company registering its organisation, fleet and drivers for compliance review.",
	permissions: [
		"Register organisation, fleet & drivers",
		"Upload compliance evidence",
		"Respond to information requests"
	],
	needsOrganisation: true,
	registersOnly: true,
	hiddenOnSignup: true
};
function roleCatalogueFor(sector) {
	if (sector === "quality") return qualityRoleCatalogue;
	return sector === "logistics" ? [...logisticsRoleCatalogue, logisticsCompanyRole] : roleCatalogue;
}
/**
* Whether someone joining an existing organisation enters its join code
* before creating an account. A Q&C officer finds their organisation inside
* their own application instead, and an independent professional joins none.
*/
function joinsWithCode(sector, role) {
	if (role === "independent") return false;
	return !(sector === "quality" && role === "compliance-officer");
}
var nigerianStates = [
	"Nasarawa",
	"Kogi",
	"Kwara",
	"Plateau",
	"Oyo",
	"Ekiti",
	"Kaduna",
	"FCT Abuja"
];
/** Every state, for a haulier declaring where it operates. */
var allNigerianStates = [
	"Abia",
	"Adamawa",
	"Akwa Ibom",
	"Anambra",
	"Bauchi",
	"Bayelsa",
	"Benue",
	"Borno",
	"Cross River",
	"Delta",
	"Ebonyi",
	"Edo",
	"Ekiti",
	"Enugu",
	"FCT Abuja",
	"Gombe",
	"Imo",
	"Jigawa",
	"Kaduna",
	"Kano",
	"Katsina",
	"Kebbi",
	"Kogi",
	"Kwara",
	"Lagos",
	"Nasarawa",
	"Niger",
	"Ogun",
	"Ondo",
	"Osun",
	"Oyo",
	"Plateau",
	"Rivers",
	"Sokoto",
	"Taraba",
	"Yobe",
	"Zamfara"
];
var mineralOptions = [
	"Lithium (Spodumene)",
	"Lithium (Lepidolite)",
	"Tin",
	"Columbite",
	"Tantalite",
	"Feldspar"
];
var complianceServiceOptions = [
	"Mining Licence Verification",
	"Mineral Title Review",
	"Permit Verification",
	"Regulatory Compliance Review",
	"Mine Site Inspection",
	"Environmental Compliance",
	"EIA / Environmental Documentation Review",
	"HSE / Safety Assessment",
	"Mining Operations Review",
	"Production Compliance",
	"Geological / Technical Review",
	"GPS / Site Verification",
	"Document Verification",
	"Incident Investigation",
	"Other"
];
/** Services a Logistics Compliance organisation can offer. */
var logisticsComplianceServiceOptions = [
	"Transport Licence / Permit Verification",
	"Fleet & Vehicle Inspection",
	"Roadworthiness Verification",
	"Driver Licence & Credential Verification",
	"Driver Training & Competency Review",
	"Insurance Verification",
	"HSE / Road Safety Assessment",
	"Mineral Haulage Authorization Review",
	"Cargo Handling & Load Compliance",
	"GPS / Telematics Verification",
	"Regulatory Compliance Review",
	"Document Verification",
	"Incident / Accident Investigation",
	"Other"
];
var miningOrgApplicationCopy = {
	services: complianceServiceOptions,
	yearsExperienceLabel: "Years of Mining Experience",
	specialistLabels: {
		mining_engineers: "Mining Engineers",
		geologists: "Geologists"
	},
	inspectionLabel: "Conducts physical site inspections",
	conflict: {
		owns_assets: "Does your organisation own mining assets or titles?",
		serves_companies: "Do you provide services to mining companies?",
		trades: "Do you trade in minerals?"
	}
};
var logisticsOrgApplicationCopy = {
	services: logisticsComplianceServiceOptions,
	yearsExperienceLabel: "Years of Logistics / Transport Experience",
	specialistLabels: {
		mining_engineers: "Fleet / Vehicle Inspectors",
		geologists: "Transport Safety Specialists"
	},
	inspectionLabel: "Conducts physical fleet and depot inspections",
	conflict: {
		owns_assets: "Does your organisation own or operate a haulage fleet?",
		serves_companies: "Do you provide services to logistics or haulage companies?",
		trades: "Do you trade in minerals or the cargo you would inspect?"
	}
};
function orgApplicationCopyFor(sector) {
	return sector === "logistics" ? logisticsOrgApplicationCopy : miningOrgApplicationCopy;
}
var reviewCapabilityOptions = [
	"Mining Licence / Mineral Title Verification",
	"Mine Site Verification",
	"Mine Location / GPS Verification",
	"Environmental Compliance",
	"EIA / Environmental Documentation Review",
	"HSE / Safety Compliance",
	"Mining Operations Review",
	"Production Capacity Review",
	"Geological Documentation Review",
	"Technical Mining Assessment",
	"Regulatory Documentation Review",
	"Mine Site Inspection",
	"Supporting Document Verification"
];
var professionalDocumentCatalogue = [
	"Government ID",
	"CV",
	"Academic Qualifications",
	"Professional Certificates",
	"Professional Registration / Licence",
	"Evidence of Relevant Mining Experience",
	"Evidence of Previous Inspection / Compliance Work",
	"Other Supporting Documents"
];
var professionalDeclarationItems = [
	{
		key: "accurate",
		label: "Information provided is accurate."
	},
	{
		key: "genuine",
		label: "Documents submitted are genuine."
	},
	{
		key: "independent",
		label: "Reviews will be conducted independently."
	},
	{
		key: "disclose",
		label: "Conflicts of interest will be disclosed."
	},
	{
		key: "confidential",
		label: "Miner information will remain confidential."
	},
	{
		key: "evidence",
		label: "Inspection and review findings will be evidence based."
	},
	{
		key: "verify",
		label: "Beldium may verify credentials and submitted information."
	}
];
var independenceQuestions = [
	{
		key: "ownsMining",
		label: "Do you own or have a financial interest in a mining company?"
	},
	{
		key: "tradesMinerals",
		label: "Do you trade minerals?"
	},
	{
		key: "worksForMiner",
		label: "Do you work for a miner you may be assigned to review?"
	},
	{
		key: "otherRelationship",
		label: "Do you have any relationship that could affect independent judgement?"
	}
];
var professionOptions = [
	"Mining Engineer",
	"Geologist",
	"Environmental Scientist",
	"HSE Professional",
	"Metallurgist",
	"Surveyor",
	"Legal / Regulatory Specialist",
	"Compliance Specialist"
];
var regulatoryRoleOptions = [
	"Regulatory Administrator",
	"Regulatory Compliance Manager",
	"Senior Regulatory Officer",
	"Regulatory Compliance Officer",
	"Mining Inspector",
	"Environmental Compliance Officer",
	"Licensing and Permits Officer",
	"Technical / Mining Officer",
	"Health and Safety Officer",
	"Enforcement Officer",
	"Monitoring and Evaluation Officer",
	"Legal / Regulatory Officer",
	"Data and Reporting Analyst",
	"Audit / Investigation Officer",
	"Read Only / Oversight User",
	"Other"
];
var regulatorInstitutionTypes = [
	"Federal Ministry",
	"Federal Agency / Parastatal",
	"State Ministry",
	"State Agency",
	"Regulatory Commission",
	"Statutory Oversight Institution",
	"Other Authorised Institution"
];
var regulatoryResponsibilityOptions = [
	"Mineral titles & licensing",
	"Mines inspectorate",
	"Environmental regulation",
	"Health & safety regulation",
	"Mines surveillance & enforcement",
	"Royalty & production monitoring",
	"Community & social compliance",
	"Data, statistics & reporting"
];
var miningOversightFunctionOptions = [
	"Licence and permit oversight",
	"Mine site inspection",
	"Environmental monitoring",
	"Health and safety enforcement",
	"Production and royalty verification",
	"Incident investigation",
	"Regulatory reporting"
];
var regulatorDocumentCatalogue = [
	"Establishment / Enabling Document",
	"Official Registration Evidence",
	"Regulatory Mandate Evidence",
	"Authorisation Document",
	"Organisation Profile",
	"Other Supporting Documents"
];
var oversightCapabilityOptions = [
	"Mining licence oversight",
	"Permit verification",
	"Mine site inspection",
	"Environmental oversight",
	"Health and safety oversight",
	"Production monitoring",
	"Regulatory document review",
	"Compliance enforcement",
	"Incident review",
	"Compliance reporting",
	"Data / regulatory oversight"
];
var regulatorDeclarationItems = [
	{
		key: "authority",
		label: "Organisation Authority",
		detail: "This organisation holds lawful authority to carry out the regulatory functions declared."
	},
	{
		key: "accuracy",
		label: "Accuracy of Information",
		detail: "All information and documents submitted are accurate and complete."
	},
	{
		key: "representative",
		label: "Authorised Representative",
		detail: "I am authorised to submit this application on behalf of the institution."
	},
	{
		key: "terms",
		label: "Beldium Terms & Data Requirements",
		detail: "The institution accepts Beldium's platform terms and data handling requirements."
	}
];
var authorisationLevels = [
	"Administrator",
	"Approver",
	"Officer",
	"Read Only"
];
/**
* Sector wording for the independent-professional application. Logistics
* reviewers assess haulage companies, fleets and drivers, not mines.
*/
/** Wording for the independent-professional flow in the sectors that review companies, not mines. */
var PROFESSIONAL_SECTOR_COPY = {
	processing: {
		noun: "Processing",
		company: "processing company",
		specialisation: "Processing specialisation",
		professions: [
			"Metallurgist / Process Engineer",
			"Chemical Engineer",
			"Environmental Specialist",
			"HSE Professional",
			"Mineral Traceability Auditor",
			"Legal / Regulatory Specialist",
			"Compliance Specialist"
		],
		expertise: [
			"Corporate & Registration Review",
			"Processing Licence Verification",
			"Plant & Process Inspection",
			"Feedstock Sourcing & Traceability Review",
			"Environmental Permit & Tailings Review",
			"HSE / Occupational Safety Review",
			"Mass Balance & Output Reconciliation",
			"Supporting Document Verification"
		]
	},
	warehousing: {
		noun: "Warehousing",
		company: "warehouse operator",
		specialisation: "Storage specialisation",
		professions: [
			"Warehouse / Inventory Auditor",
			"Security & Custody Specialist",
			"Fire Safety Professional",
			"HSE Professional",
			"Insurance / Risk Specialist",
			"Compliance Specialist"
		],
		expertise: [
			"Corporate & Registration Review",
			"Facility & Storage Inspection",
			"Inventory & Stock Reconciliation",
			"Custody & Release Control Review",
			"Fire Safety & HSE Review",
			"Insurance Verification",
			"Bonded Warehouse Compliance",
			"Supporting Document Verification"
		]
	},
	export: {
		noun: "Export",
		company: "exporter",
		specialisation: "Export specialisation",
		professions: [
			"Trade Compliance Specialist",
			"Customs / Export Documentation Specialist",
			"Mineral Traceability Auditor",
			"AML / KYC Analyst",
			"Legal / Regulatory Specialist",
			"Compliance Specialist"
		],
		expertise: [
			"Corporate & Registration Review",
			"Export Permit & NEPC Verification",
			"Consignment Document Review",
			"Origin & Traceability Verification",
			"Royalty Payment Verification",
			"AML / KYC Review",
			"Supporting Document Verification"
		]
	},
	marketplace: {
		noun: "Marketplace",
		company: "buyer, offtaker or OEM",
		specialisation: "Trade specialisation",
		professions: [
			"KYC / AML Analyst",
			"Sanctions Screening Specialist",
			"Supply Chain Due Diligence Specialist",
			"Commercial / Contracts Specialist",
			"Legal / Regulatory Specialist",
			"Compliance Specialist"
		],
		expertise: [
			"Corporate & Registration Review",
			"Beneficial Ownership Verification",
			"Sanctions & PEP Screening",
			"Responsible Sourcing (OECD) Review",
			"Contract & Offtake Review",
			"Supporting Document Verification"
		]
	}
};
function professionalCopyFor(sector) {
	const sectorCopy = sector ? PROFESSIONAL_SECTOR_COPY[sector] : void 0;
	if (sectorCopy) {
		const { noun, company, specialisation } = sectorCopy;
		return {
			steps: [
				"Personal Details",
				"Professional Profile",
				"Qualifications & Certifications",
				"Review Expertise",
				specialisation,
				"Field Inspection Capability",
				"Supporting Documents",
				"Independence & Declaration"
			],
			professions: sectorCopy.professions,
			yearsSectorLabel: `Years of ${noun} Industry Experience`,
			yearsSectorReview: `${noun} experience`,
			expertiseLabel: `${noun} Compliance Review Expertise`,
			expertiseHint: `Select exactly what ${company} submissions you are qualified to review. Beldium uses these approved capabilities when assigning applications.`,
			expertise: sectorCopy.expertise,
			specialisationBanner: specialisation,
			specialisationValue: `${noun} compliance`,
			specialisationFields: {
				years: `Years of ${noun} Compliance Experience`,
				review: `${noun} Compliance Review Experience`,
				inspection: `${noun} Site / Facility Inspection Experience`,
				projects: `Relevant ${noun} Projects or Assignments`
			},
			documents: professionalDocumentCatalogue.map((d) => d === "Evidence of Relevant Mining Experience" ? `Evidence of Relevant ${noun} Experience` : d),
			declarations: professionalDeclarationItems.map((d) => d.key === "confidential" ? {
				...d,
				label: `${noun} applicant information will remain confidential.`
			} : d),
			independence: [
				{
					key: "ownsMining",
					label: `Do you own or have a financial interest in a ${company} you may review?`
				},
				{
					key: "tradesMinerals",
					label: "Do you trade in minerals or the material you may inspect?"
				},
				{
					key: "worksForMiner",
					label: `Do you work for a ${company} you may be assigned to review?`
				},
				independenceQuestions[3]
			]
		};
	}
	if (sector !== "logistics") return {
		steps: [
			"Personal Details",
			"Professional Profile",
			"Qualifications & Certifications",
			"Review Expertise",
			"Mineral Specialisation",
			"Field Inspection Capability",
			"Supporting Documents",
			"Independence & Declaration"
		],
		professions: professionOptions,
		yearsSectorLabel: "Years of Mining Industry Experience",
		yearsSectorReview: "Mining experience",
		expertiseLabel: "Mining Compliance Review Expertise",
		expertiseHint: "Select exactly what miner submissions you are qualified to review. Beldium uses these approved capabilities when assigning miner applications.",
		expertise: reviewCapabilityOptions,
		specialisationBanner: "Mineral specialisation",
		specialisationValue: "Lithium",
		specialisationFields: {
			years: "Years of Lithium / Hard Rock Mining Experience",
			review: "Lithium Mining Review Experience",
			inspection: "Lithium Mine Inspection Experience",
			projects: "Relevant Lithium Projects or Assignments"
		},
		documents: professionalDocumentCatalogue,
		declarations: professionalDeclarationItems,
		independence: independenceQuestions
	};
	return {
		steps: [
			"Personal Details",
			"Professional Profile",
			"Qualifications & Certifications",
			"Review Expertise",
			"Haulage Specialisation",
			"Field Inspection Capability",
			"Supporting Documents",
			"Independence & Declaration"
		],
		professions: [
			"Transport / Fleet Engineer",
			"Vehicle Inspector",
			"HSE / Road Safety Professional",
			"Logistics / Fleet Manager",
			"Insurance / Risk Specialist",
			"Legal / Regulatory Specialist",
			"Compliance Specialist"
		],
		yearsSectorLabel: "Years of Logistics / Transport Experience",
		yearsSectorReview: "Logistics experience",
		expertiseLabel: "Logistics Compliance Review Expertise",
		expertiseHint: "Select exactly what logistics company submissions you are qualified to review. Beldium uses these approved capabilities when assigning logistics applications.",
		expertise: [
			"Corporate & Registration Review",
			"Transport Licence / Permit Verification",
			"Fleet & Vehicle Inspection",
			"Roadworthiness Verification",
			"Driver Licence & Credential Verification",
			"Insurance Verification",
			"HSE / Road Safety Review",
			"Operational Procedures Review",
			"Mineral Haulage Authorization Review",
			"GPS / Telematics Verification",
			"Supporting Document Verification"
		],
		specialisationBanner: "Haulage specialisation",
		specialisationValue: "Fleet & haulage compliance",
		specialisationFields: {
			years: "Years of Fleet / Haulage Compliance Experience",
			review: "Fleet Compliance Review Experience",
			inspection: "Fleet / Depot Inspection Experience",
			projects: "Relevant Logistics Projects or Assignments"
		},
		documents: professionalDocumentCatalogue.map((d) => d === "Evidence of Relevant Mining Experience" ? "Evidence of Relevant Logistics Experience" : d),
		declarations: professionalDeclarationItems.map((d) => d.key === "confidential" ? {
			...d,
			label: "Logistics company information will remain confidential."
		} : d),
		independence: [
			{
				key: "ownsMining",
				label: "Do you own or have a financial interest in a logistics or haulage company?"
			},
			{
				key: "tradesMinerals",
				label: "Do you trade in minerals or the cargo you may inspect?"
			},
			{
				key: "worksForMiner",
				label: "Do you work for a logistics company you may be assigned to review?"
			},
			independenceQuestions[3]
		]
	};
}
/** Sector wording for the regulatory / oversight application. */
function regulatorCopyFor(sector) {
	if (sector !== "logistics") return {
		responsibilities: regulatoryResponsibilityOptions,
		functionsLabel: "Mining Oversight Functions",
		functions: miningOversightFunctionOptions,
		showMinerals: true,
		inspectLabel: "Authority to inspect mining operations",
		capabilities: oversightCapabilityOptions
	};
	return {
		responsibilities: [
			"Transport licensing & permits",
			"Vehicle inspection & roadworthiness",
			"Driver licensing",
			"Road safety regulation",
			"Haulage & cargo enforcement",
			"Environmental regulation",
			"Data, statistics & reporting"
		],
		functionsLabel: "Transport Oversight Functions",
		functions: [
			"Transport licence and permit oversight",
			"Fleet and vehicle inspection",
			"Driver licensing oversight",
			"Road safety enforcement",
			"Mineral haulage authorization",
			"Incident investigation",
			"Regulatory reporting"
		],
		showMinerals: false,
		inspectLabel: "Authority to inspect fleets and transport operations",
		capabilities: [
			"Transport licence oversight",
			"Permit verification",
			"Fleet and vehicle inspection",
			"Driver credential oversight",
			"Health and safety oversight",
			"Regulatory document review",
			"Compliance enforcement",
			"Incident review",
			"Compliance reporting",
			"Data / regulatory oversight"
		]
	};
}
//#endregion
export { nigerianStates as a, regulatorCopyFor as c, regulatorInstitutionTypes as d, regulatoryRoleOptions as f, mineralOptions as i, regulatorDeclarationItems as l, authorisationLevels as n, orgApplicationCopyFor as o, roleCatalogueFor as p, joinsWithCode as r, professionalCopyFor as s, allNigerianStates as t, regulatorDocumentCatalogue as u };
