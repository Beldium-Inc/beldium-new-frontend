import { createFileRoute, Link, redirect, useNavigate } from "@tanstack/react-router";
import * as React from "react";
import { FileCheck2, MapPin, ShieldCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import { BeldiumLogo } from "@/components/beldium-logo";
import {
  exportUrl,
  financeUrl,
  insuranceUrl,
  manufacturingUrl,
  marketplaceUrl,
  isExportHost,
  isFinanceHost,
  isInsuranceHost,
  isManufacturingHost,
  isMarketplaceHost,
  isProcessingHost,
  isQcHost,
  isWarehouseHost,
  processingUrl,
  qcUrl,
  warehouseUrl,
} from "@/lib/hosts";
import { MINER_PORTAL_URL } from "@/lib/onboarding/options";
import { ProcessingLanding } from "@/verticals/processing/landing";
import { ExportLanding } from "@/verticals/export/landing";
import { FinanceLanding } from "@/verticals/finance/landing";
import { InsuranceLanding } from "@/verticals/insurance/landing";
import { ManufacturingLanding } from "@/verticals/manufacturing/hub/landing";
import { MarketplaceLanding } from "@/verticals/marketplace/hub/landing";
import { WarehouseLanding } from "@/verticals/warehousing/landing";
import { readStoredSession, useSession } from "@/lib/session";
import { COMPLIANCE_SITE_VERTICALS, homeFor } from "@/lib/verticals";
import { siteTitle } from "@/lib/site-title";

export const Route = createFileRoute("/")({
  ssr: false,
  // qualitycontrol.beldium.com is the Quality & Control site, not the sector
  // chooser. Redirect before anything renders (this route is client-only, so
  // beforeLoad runs in the browser), straight to where the person belongs, so
  // the compliance landing page never flashes up first.
  beforeLoad: () => {
    if (!isQcHost()) return;
    const session = readStoredSession();
    throw redirect({
      to: session?.vertical === "quality" ? "/quality/dashboard" : "/signin",
      replace: true,
    });
  },
  head: () => ({
    meta: [
      { title: siteTitle("Beldium Compliance Platform") },
      {
        name: "description",
        content:
          "Independent compliance verification across the Nigerian minerals value chain: mining, processing, quality, warehousing, logistics, export and marketplace.",
      },
      { property: "og:title", content: siteTitle("Beldium Compliance Platform") },
      {
        property: "og:description",
        content: "Register or sign in to the Beldium compliance platform.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: EntryPage,
});

const highlights = [
  {
    icon: ShieldCheck,
    title: "Verified partners",
    body: "Organisation verification, conflict of interest and independence checks.",
  },
  {
    icon: FileCheck2,
    title: "Document assurance",
    body: "Corporate, professional, governance and insurance documentation.",
  },
  {
    icon: MapPin,
    title: "Field inspection",
    body: "GPS-backed site inspection capability across Nigerian states.",
  },
];

function EntryPage() {
  // warehouse.beldium.com is the warehouse operators' own front door.
  if (isWarehouseHost()) return <WarehouseLanding />;
  // processing.beldium.com is the processing companies' own front door.
  if (isProcessingHost()) return <ProcessingLanding />;
  // export.beldium.com is the exporters' own front door (the Export Hub).
  if (isExportHost()) return <ExportLanding />;
  // finance.beldium.com is the financing institutions' own front door.
  if (isFinanceHost()) return <FinanceLanding />;
  // insurance.beldium.com is the insurance institutions' own front door.
  if (isInsuranceHost()) return <InsuranceLanding />;
  // manufacturing.beldium.com is the manufacturing institutions' own front door.
  if (isManufacturingHost()) return <ManufacturingLanding />;
  // marketplace.beldium.com is the buyer institutions' own front door.
  if (isMarketplaceHost()) return <MarketplaceLanding />;
  return <ComplianceEntryPage />;
}

function ComplianceEntryPage() {
  const { session, hydrated } = useSession();
  const navigate = useNavigate();

  // An existing session goes straight back to its workspace.
  React.useEffect(() => {
    if (hydrated && session) {
      navigate({ to: homeFor(session.vertical, session.role) });
    }
  }, [hydrated, session, navigate]);

  return (
    <div className="min-h-screen bg-muted/40 px-4 py-10 sm:px-6 sm:py-14">
      <div className="mx-auto w-full max-w-5xl">
        <div className="mb-8 flex items-center gap-3">
          <BeldiumLogo className="size-10" />
          <p className="text-xs font-semibold tracking-[0.18em] text-brand uppercase">
            Beldium · Compliance Platform
          </p>
        </div>

        <div className="rounded-[24px] border border-border bg-surface p-7 shadow-panel sm:p-12">
          <h1 className="max-w-2xl font-display text-4xl leading-tight font-semibold tracking-tight sm:text-5xl">
            Compliance assurance across the minerals value chain
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">
            Register your organisation to review, verify, monitor or provide compliance services
            across the Beldium compliance sectors, from pit to port.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-5">
            <Button asChild size="lg">
              <Link to="/onboarding/sector">Get started</Link>
            </Button>
            <p className="text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link to="/signin" className="font-semibold text-brand underline">
                Sign in
              </Link>
            </p>
          </div>

          <p className="mt-4 text-sm text-muted-foreground">
            Invited as a compliance reviewer? Activate your invitation for{" "}
            <Link to="/warehousing/partner/activate" className="font-semibold text-brand underline">
              warehousing
            </Link>{" "}
            or{" "}
            <Link to="/processing/activate" className="font-semibold text-brand underline">
              processing
            </Link>
            .
          </p>

          <p className="mt-2 text-sm text-muted-foreground">
            Registering as a miner or mining organisation?{" "}
            <a href={MINER_PORTAL_URL} className="font-semibold text-brand underline">
              Go to the Miner Portal
            </a>{" "}
            A separate, standalone workspace for your organisation, sites and compliance.
          </p>

          <p className="mt-2 text-sm text-muted-foreground">
            A laboratory or Quality &amp; Control professional?{" "}
            <a href={qcUrl("/")} className="font-semibold text-brand underline">
              Go to the Quality &amp; Control site
            </a>{" "}
            Sample custody, testing and certificates have their own site.
          </p>

          <p className="mt-2 text-sm text-muted-foreground">
            Run a mineral warehouse, depot or bonded store?{" "}
            <a href={warehouseUrl("/")} className="font-semibold text-brand underline">
              Go to the warehouse operator site
            </a>{" "}
            Receiving, inventory and releases have their own site.
          </p>

          <p className="mt-2 text-sm text-muted-foreground">
            A mineral processing company or plant?{" "}
            <a href={processingUrl("/")} className="font-semibold text-brand underline">
              Go to the processing site
            </a>{" "}
            Facilities, intake, production batches and dispatch have their own site.
          </p>

          <p className="mt-2 text-sm text-muted-foreground">
            An exporting organisation?{" "}
            <a href={exportUrl("/")} className="font-semibold text-brand underline">
              Go to the Export Hub
            </a>{" "}
            Exporters register and prepare shipments on their own site.
          </p>

          <p className="mt-2 text-sm text-muted-foreground">
            A bank, DFI or financing institution?{" "}
            <a href={financeUrl("/")} className="font-semibold text-brand underline">
              Go to the Finance Hub
            </a>{" "}
            Financing institutions apply and work on their own site.
          </p>

          <p className="mt-2 text-sm text-muted-foreground">
            An insurer, broker or insurance professional?{" "}
            <a href={insuranceUrl("/")} className="font-semibold text-brand underline">
              Go to the Insurance Hub
            </a>{" "}
            Insurance institutions apply and work on their own site.
          </p>

          <p className="mt-2 text-sm text-muted-foreground">
            A manufacturer or institutional mineral buyer?{" "}
            <a href={manufacturingUrl("/")} className="font-semibold text-brand underline">
              Go to the Manufacturing Hub
            </a>{" "}
            Manufacturing institutions apply and work on their own site.
          </p>

          <p className="mt-2 text-sm text-muted-foreground">
            An industrial buyer sourcing minerals?{" "}
            <a href={marketplaceUrl("/")} className="font-semibold text-brand underline">
              Go to the Marketplace
            </a>{" "}
            Buyer institutions apply and procure on their own site.
          </p>

          <div className="mt-12 grid gap-4 sm:grid-cols-3">
            {highlights.map(({ icon: Icon, title, body }) => (
              <div key={title} className="rounded-[18px] bg-brand-soft/60 p-5">
                <Icon className="size-5 text-brand" />
                <p className="mt-3 font-display text-base font-semibold text-brand">{title}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{body}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 border-t border-border pt-8">
            <p className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
              Compliance sectors
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {COMPLIANCE_SITE_VERTICALS.map((v) => (
                <span
                  key={v.slug}
                  className="rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium"
                >
                  {v.name}
                </span>
              ))}
            </div>
          </div>
        </div>

        <p className="mt-8 text-center text-[11px] text-muted-foreground">
          Accounts and email verification are live. Compliance review steps are still simulated in
          your browser.
        </p>
      </div>
    </div>
  );
}
