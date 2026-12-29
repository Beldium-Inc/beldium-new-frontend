import { Link, useNavigate } from "@tanstack/react-router";
import * as React from "react";
import { Building2, CheckCircle2, FileCheck2, Layers, ShieldCheck } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BeldiumLogo } from "@/components/beldium-logo";
import { useSession } from "@/lib/session";
import { homeFor } from "@/lib/verticals";
import { CLASSIFICATIONS, PRODUCTS, PROFESSIONS } from "@/shared/sectors/insurance/domain";

const GROUPS = [
  {
    title: "Cargo and transit",
    kind: "Logistics and export",
    items: ["Marine cargo", "Goods in transit"],
  },
  {
    title: "Property and stock",
    kind: "Warehousing and processing",
    items: ["Property & stock", "Industrial all risks", "Equipment breakdown"],
  },
  {
    title: "Credit and political",
    kind: "Marketplace and finance",
    items: ["Trade credit", "Political risk"],
  },
  { title: "Liability", kind: "Mining", items: ["Mining liability"] },
].filter((g) => g.items.every((i) => (PRODUCTS as readonly string[]).includes(i)));

const STEPS = [
  "Create your account and verify your email.",
  "Complete the institution application, or the professional one if you work on your own.",
  "Beldium's independent insurance compliance desk checks your licence, capacity, competency and governance.",
  "Answer any information requests, with evidence.",
  "Once eligible, underwrite, issue cover and handle claims for the classes you were approved for.",
];

/**
 * The front door of insurance.beldium.com: for insurers, reinsurers, brokers,
 * agents and insurance professionals. The insurance compliance reviewers and
 * regulators use the compliance site.
 */
export function InsuranceLanding() {
  const { session, hydrated } = useSession();
  const navigate = useNavigate();

  // An institution already signed in goes straight back to its workspace.
  React.useEffect(() => {
    if (hydrated && session?.vertical === "insurance" && session.role === "operator") {
      navigate({ to: homeFor(session.vertical, session.role), replace: true });
    }
  }, [hydrated, session, navigate]);

  return (
    <div data-vertical="insurance" className="min-h-screen bg-muted/40">
      <header className="border-b border-border bg-surface">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <Link to="/" className="flex items-center gap-2.5">
            <BeldiumLogo className="size-9" />
            <span className="leading-tight">
              <span className="block font-display text-sm font-semibold">Beldium</span>
              <span className="block text-xs text-muted-foreground">Insurance Hub</span>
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
            For insurers, reinsurers, brokers and insurance professionals
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl leading-tight font-semibold tracking-tight sm:text-5xl">
            Insurance for verified mineral risk, from pit to port
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">
            Underwrite cargo, stock, plant and trade credit risk with evidence from every Beldium
            sector, issue cover and settle claims, once Beldium&apos;s independent insurance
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
          <h2 className="font-display text-xl font-semibold">Insurance classes on Beldium</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            You may only offer the classes the compliance desk approves for you. Asking for a class
            in your application is a request, not an approval.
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
                  {CLASSIFICATIONS.length} institution classifications, {PROFESSIONS.length}{" "}
                  professions
                </span>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">
                Your classification decides your application fields, the evidence asked for and the
                roles your people can hold. Brokers and agents are never treated as risk carriers.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {CLASSIFICATIONS.map((cls) => (
                  <Badge key={cls} variant="outline" className="bg-surface font-normal">
                    {cls}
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
                Every institution is checked for its licence, capital, underwriting and claims
                competency and governance before it can quote or bind. Regulators see the outcome
                read-only.
              </p>
            </div>
            <div className="rounded-[18px] bg-brand-soft/60 p-6">
              <FileCheck2 className="size-5 text-brand" />
              <p className="mt-3 font-display text-base font-semibold text-brand">
                Your records stay yours
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                Other institutions never see your underwriting, quotes, policies or claims. Shared
                opportunities show only what your eligibility allows.
              </p>
            </div>
            <div className="rounded-[18px] bg-brand-soft/60 p-6">
              <Layers className="size-5 text-brand" />
              <p className="mt-3 font-display text-base font-semibold text-brand">
                Evidence from every sector
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                Each opportunity carries a risk passport with evidence from mining, quality,
                logistics, warehousing, processing, export and finance, each keeping its source.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
