import { createFileRoute, useNavigate } from "@tanstack/react-router";
import * as React from "react";
import { AuthShell, OptionCard, ProgressHeader } from "@/components/onboarding/ui";
import { Button } from "@/components/ui/button";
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
import { useOnboarding } from "@/lib/onboarding/store";
import { COMPLIANCE_SITE_VERTICALS } from "@/lib/verticals";

export const Route = createFileRoute("/onboarding/sector")({ component: SectorPage });

function SectorPage() {
  const { sector, setSector } = useOnboarding();
  const navigate = useNavigate();
  const selected = sector ?? "mining";

  // qualitycontrol.beldium.com only onboards Quality & Control accounts,
  // warehousing.beldium.com only warehouse operators, processing.beldium.com only
  // processing companies, export.beldium.com only exporters and
  // finance.beldium.com only financing institutions, insurance.beldium.com
  // only insurance institutions and manufacturing.beldium.com only
  // manufacturing institutions: skip the chooser on all seven.
  const siteSector = isQcHost()
    ? "quality"
    : isWarehouseHost()
      ? "warehousing"
      : isProcessingHost()
        ? "processing"
        : isExportHost()
          ? "export"
          : isFinanceHost()
            ? "finance"
            : isInsuranceHost()
              ? "insurance"
              : isManufacturingHost()
                ? "manufacturing"
                : isMarketplaceHost()
                  ? "marketplace"
                  : null;
  React.useEffect(() => {
    if (siteSector) {
      setSector(siteSector);
      navigate({ to: "/onboarding/role", replace: true });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // On a one-sector site the effect above moves straight on; draw nothing
  // meanwhile so the sector chooser never flashes up. Onboarding is client-only.
  if (siteSector) return null;

  return (
    <AuthShell
      title="Which sector are you joining?"
      description="Choose the one your organisation or practice operates in; this scopes the application you complete next."
    >
      <ProgressHeader step={1} total={6} onBack={() => navigate({ to: "/" })} />

      <div className="space-y-4">
        {COMPLIANCE_SITE_VERTICALS.map((v) => (
          <OptionCard
            key={v.slug}
            active={selected === v.slug}
            title={v.name}
            description={v.tagline}
            onClick={() => setSector(v.slug)}
            meta={
              <span className="text-[11px] text-muted-foreground">
                {v.roles.length} roles · {v.roles.map((r) => r.label).join(", ")}
              </span>
            }
          />
        ))}
        {/* Regulators sit above Quality & Control, so they request Q&C access
            here on the compliance site. Labs apply on the Q&C site. */}
        <OptionCard
          active={selected === "quality"}
          title="Quality & Control oversight"
          description="For government regulators and oversight agencies: request read-only access to Quality & Control, or join your agency's regulator account."
          onClick={() => setSector("quality")}
          meta={
            <span className="text-[11px] text-muted-foreground">
              Regulators only · Regulatory access, Join your agency
            </span>
          }
        />
      </div>

      <div className="mt-7 flex flex-wrap gap-3">
        <Button
          size="lg"
          onClick={() => {
            setSector(selected);
            navigate({ to: "/onboarding/role" });
          }}
        >
          Continue
        </Button>
        <Button size="lg" variant="ghost" onClick={() => navigate({ to: "/signin" })}>
          I already have an account
        </Button>
      </div>

      <p className="mt-5 text-sm text-muted-foreground">
        Registering a laboratory or joining as a Q&amp;C professional?{" "}
        <a href={qcUrl("/onboarding/sector")} className="font-semibold text-brand underline">
          Apply on the Quality &amp; Control site
        </a>
      </p>
      <p className="mt-2 text-sm text-muted-foreground">
        Running a warehouse, depot or bonded store?{" "}
        <a href={warehouseUrl("/onboarding/sector")} className="font-semibold text-brand underline">
          Register on the warehouse operator site
        </a>
      </p>
      <p className="mt-2 text-sm text-muted-foreground">
        Registering a processing company or plant?{" "}
        <a
          href={processingUrl("/onboarding/sector")}
          className="font-semibold text-brand underline"
        >
          Register on the processing site
        </a>
      </p>
      <p className="mt-2 text-sm text-muted-foreground">
        Registering an exporting organisation?{" "}
        <a href={exportUrl("/onboarding/sector")} className="font-semibold text-brand underline">
          Register on the Export Hub
        </a>
      </p>
      <p className="mt-2 text-sm text-muted-foreground">
        Registering a bank or financing institution?{" "}
        <a href={financeUrl("/onboarding/sector")} className="font-semibold text-brand underline">
          Apply on the Finance Hub
        </a>
      </p>
      <p className="mt-2 text-sm text-muted-foreground">
        Registering an insurer, broker or other insurance institution?{" "}
        <a href={insuranceUrl("/onboarding/sector")} className="font-semibold text-brand underline">
          Apply on the Insurance Hub
        </a>
      </p>
      <p className="mt-2 text-sm text-muted-foreground">
        Registering a manufacturer or institutional mineral buyer?{" "}
        <a
          href={manufacturingUrl("/onboarding/sector")}
          className="font-semibold text-brand underline"
        >
          Apply on the Manufacturing Hub
        </a>
      </p>
      <p className="mt-2 text-sm text-muted-foreground">
        Registering an industrial buyer sourcing minerals?{" "}
        <a
          href={marketplaceUrl("/onboarding/sector")}
          className="font-semibold text-brand underline"
        >
          Apply on the Marketplace
        </a>
      </p>
    </AuthShell>
  );
}
