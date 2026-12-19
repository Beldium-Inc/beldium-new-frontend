import { Link, useNavigate } from "@tanstack/react-router";
import * as React from "react";
import { Building2, CheckCircle2, FileCheck2, Layers, ShieldCheck } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BeldiumLogo } from "@/components/beldium-logo";
import { complianceUrl } from "@/lib/hosts";
import { useSession } from "@/lib/session";
import { homeFor } from "@/lib/verticals";
import {
  FINANCING_PRODUCT_CATEGORIES,
  INSTITUTION_CLASSIFICATIONS,
} from "@/verticals/finance/data";

const STEPS = [
  "Create your account and verify your email.",
  "Complete the twelve-section institution application.",
  "A Beldium finance compliance partner reviews your licensing, capital and AML/CFT evidence.",
  "Answer any conditions they set, with evidence.",
  "Once verified, assess opportunities, draft offers and manage collateral here.",
];

/**
 * The front door of finance.beldium.com: for banks, DFIs, credit funds and
 * commodity financiers. The finance compliance partners and regulators who
 * verify them use the compliance site.
 */
export function FinanceLanding() {
  const { session, hydrated } = useSession();
  const navigate = useNavigate();

  // An institution already signed in goes straight back to its workspace.
  React.useEffect(() => {
    if (hydrated && session?.vertical === "finance" && session.role === "operator") {
      navigate({ to: homeFor(session.vertical, session.role), replace: true });
    }
  }, [hydrated, session, navigate]);

  return (
    <div data-vertical="finance" className="min-h-screen bg-muted/40">
      <header className="border-b border-border bg-surface">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <Link to="/" className="flex items-center gap-2.5">
            <BeldiumLogo className="size-9" />
            <span className="leading-tight">
              <span className="block font-display text-sm font-semibold">Beldium</span>
              <span className="block text-xs text-muted-foreground">Finance Hub</span>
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
            For banks, DFIs, credit funds and commodity financiers
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl leading-tight font-semibold tracking-tight sm:text-5xl">
            Connecting verified mineral transactions to institutional capital
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">
            Assess verified mineral collateral, run due diligence and structure bankable facilities,
            with independent verification by Beldium&apos;s finance compliance partners.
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
          <h2 className="font-display text-xl font-semibold">Supported financing products</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Each instrument has its own assessment, approval and monitoring steps. Equity, royalty
            and streaming agreements are never shown as conventional loans.
          </p>
          <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {FINANCING_PRODUCT_CATEGORIES.map((group) => (
              <div key={group.category} className="rounded-[18px] border border-border bg-card p-5">
                <Badge variant="secondary" className="mb-3">
                  {group.instrumentType}
                </Badge>
                <p className="font-display text-base font-semibold">{group.category}</p>
                <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
                  {group.products.map((item) => (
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
                  {INSTITUTION_CLASSIFICATIONS.length} institution classifications
                </span>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">
                Your classification decides your application fields, the regulatory evidence asked
                for and the products you may offer. Intermediaries are never treated as principal
                capital providers.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {INSTITUTION_CLASSIFICATIONS.map((cls) => (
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
                Every institution is checked for legal standing, licensing, financial capability and
                AML/CFT by an accredited finance compliance partner before it can issue a binding
                offer. Regulators see the outcome read-only.
              </p>
            </div>
            <div className="rounded-[18px] bg-brand-soft/60 p-6">
              <FileCheck2 className="size-5 text-brand" />
              <p className="mt-3 font-display text-base font-semibold text-brand">
                Confidential borrower records
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                Borrower records are never public. Verified institutions see them in a due diligence
                data room.
              </p>
            </div>
            <div className="rounded-[18px] bg-brand-soft/60 p-6">
              <Layers className="size-5 text-brand" />
              <p className="mt-3 font-display text-base font-semibold text-brand">
                Evidence from every sector
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                Mining, quality, logistics, warehousing, processing, export, commercial and
                financial evidence each keep the Beldium sector they came from.
              </p>
            </div>
          </div>
        </section>

        <p className="mt-10 text-center text-sm text-muted-foreground">
          A finance compliance firm or regulator?{" "}
          <a href={complianceUrl("/signin")} className="font-semibold text-brand underline">
            Go to the compliance site
          </a>
        </p>
      </main>
    </div>
  );
}
