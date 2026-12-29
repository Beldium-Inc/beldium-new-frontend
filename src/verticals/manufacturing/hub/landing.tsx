import { Link, useNavigate } from "@tanstack/react-router";
import * as React from "react";
import { Building2, CheckCircle2, FileCheck2, Layers, ShieldCheck } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BeldiumLogo } from "@/components/beldium-logo";
import { useSession } from "@/lib/session";
import { homeFor } from "@/lib/verticals";
import {
  CLASSIFICATIONS,
  INSTITUTION_STAGES,
  PARTICIPATION_MODELS,
  PROFESSIONAL_STAGES,
} from "./domain";

const GROUPS = [
  {
    title: "Marketplace",
    kind: "Buy and win work",
    items: ["Manufacturing opportunities and bids", "Mineral procurement RFQs and quotations"],
  },
  {
    title: "Production",
    kind: "Make it",
    items: ["Production planning and batches", "Quality testing and release"],
  },
  {
    title: "Inventory",
    kind: "Hold and ship it",
    items: ["Receiving and custody", "Material passports and dispatch"],
  },
  {
    title: "Intelligence",
    kind: "See the whole chain",
    items: ["Capacity, yield and recovery", "Finance and insurance readiness"],
  },
];

const STEPS = [
  "Create your account and verify your email.",
  `Complete the ${INSTITUTION_STAGES.length} stage institution application, or the ${PROFESSIONAL_STAGES.length} stage professional one if you join as an individual.`,
  "Beldium's independent manufacturing compliance desk inspects your facilities and checks capacity, competency and governance.",
  "Answer any information requests, with evidence.",
  "Once eligible, procure verified minerals, run production and release qualified output, within the capacity you were approved for.",
];

/**
 * The front door of manufacturing.beldium.com: for manufacturers and
 * institutional mineral buyers. The manufacturing compliance professionals and
 * regulators use the compliance site.
 */
export function ManufacturingLanding() {
  const { session, hydrated } = useSession();
  const navigate = useNavigate();

  // An institution already signed in goes straight back to its workspace.
  React.useEffect(() => {
    if (hydrated && session?.vertical === "manufacturing" && session.role === "operator") {
      navigate({ to: homeFor(session.vertical, session.role), replace: true });
    }
  }, [hydrated, session, navigate]);

  return (
    <div data-vertical="manufacturing" className="min-h-screen bg-muted/40">
      <header className="border-b border-border bg-surface">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <Link to="/" className="flex items-center gap-2.5">
            <BeldiumLogo className="size-9" />
            <span className="leading-tight">
              <span className="block font-display text-sm font-semibold">Beldium</span>
              <span className="block text-xs text-muted-foreground">Manufacturing Hub</span>
            </span>
          </Link>
          <div className="flex items-center gap-2">
            <Button asChild variant="ghost" size="sm">
              <Link to="/signin">Sign in</Link>
            </Button>
            <Button asChild size="sm">
              <Link to="/onboarding/sector">Register</Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
        <section className="rounded-[24px] border border-border bg-surface p-7 shadow-panel sm:p-12">
          <p className="text-xs font-semibold tracking-[0.18em] text-brand uppercase">
            For manufacturers and institutional mineral buyers
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl leading-tight font-semibold tracking-tight sm:text-5xl">
            Verified minerals into qualified industrial production
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">
            Procure verified mineral feedstock, run production, release qualified output and
            dispatch it with a material passport, once Beldium&apos;s independent manufacturing
            compliance desk confirms your eligibility.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button asChild size="lg">
              <Link to="/onboarding/sector">Register your institution</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to="/signin">Sign in</Link>
            </Button>
          </div>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-xl font-semibold">What you can do on the hub</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            What opens for you depends on your participation model and on the compliance desk&apos;s
            decision. Asking for a capability in your application is a request, not an approval.
          </p>
          <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {GROUPS.map((group) => (
              <div key={group.title} className="rounded-[18px] border border-border bg-card p-5">
                <Badge variant="secondary" className="mb-3">
                  {group.kind}
                </Badge>
                <p className="font-display text-base font-semibold">{group.title}</p>
                <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-brand" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-10 grid gap-6 lg:grid-cols-[1.2fr_1fr]">
          <div className="space-y-6">
            <div className="rounded-[18px] border border-border bg-card p-6">
              <h2 className="font-display text-xl font-semibold">How verification works</h2>
              <ol className="mt-4 space-y-3">
                {STEPS.map((step, i) => (
                  <li key={step} className="flex gap-3 text-sm">
                    <span className="grid size-6 shrink-0 place-items-center rounded-full bg-brand-soft font-semibold text-brand">
                      {i + 1}
                    </span>
                    <span className="pt-0.5 text-muted-foreground">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div className="rounded-[18px] border border-border bg-card p-6">
              <div className="flex items-center gap-2 text-brand">
                <Building2 className="size-5" />
                <span className="text-xs font-semibold tracking-wider uppercase">
                  {CLASSIFICATIONS.length} manufacturing classifications,{" "}
                  {PARTICIPATION_MODELS.length} participation models
                </span>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">
                Your classification decides your application fields and the evidence asked for. Your
                participation model decides whether you manufacture, buy, or both.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {[...CLASSIFICATIONS, ...PARTICIPATION_MODELS].map((item) => (
                  <Badge key={item} variant="outline" className="bg-surface font-normal">
                    {item}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
          <div className="space-y-4">
            <div className="rounded-[18px] bg-brand-soft/60 p-6">
              <ShieldCheck className="size-5 text-brand" />
              <p className="mt-3 font-display text-base font-semibold text-brand">
                Independent review
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                Every institution is checked for its facilities, verified capacity, technical
                competency and governance before it can bid, procure or release output. Regulators
                see the outcome read-only.
              </p>
            </div>
            <div className="rounded-[18px] bg-brand-soft/60 p-6">
              <FileCheck2 className="size-5 text-brand" />
              <p className="mt-3 font-display text-base font-semibold text-brand">
                Your records stay yours
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                Other institutions never see your bids, production records or costs. Shared
                opportunities show only what your eligibility allows.
              </p>
            </div>
            <div className="rounded-[18px] bg-brand-soft/60 p-6">
              <Layers className="size-5 text-brand" />
              <p className="mt-3 font-display text-base font-semibold text-brand">
                Evidence from every sector
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                Each lot keeps its trail from mining, quality, logistics, warehousing and
                processing, and leaves with a material passport that finance, insurance and export
                can rely on.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
