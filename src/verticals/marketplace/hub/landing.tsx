import { Link, useNavigate } from "@tanstack/react-router";
import * as React from "react";
import {
  Building2,
  CheckCircle2,
  ClipboardList,
  Cog,
  Factory,
  FileCheck2,
  FlaskConical,
  Landmark,
  LineChart,
  Pickaxe,
  Scale,
  Ship,
  ShieldCheck,
  Truck,
  Warehouse,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { BeldiumLogo } from "@/components/beldium-logo";
import { useSession } from "@/lib/session";
import { homeFor } from "@/lib/verticals";
import { ONB_STAGES, SECTORS, SERVICES, type Sector } from "./domain";
import { PracticeBanner } from "./ui";

const SECTOR_ICONS: Record<Sector, typeof Pickaxe> = {
  Mining: Pickaxe,
  "Quality and Control": FlaskConical,
  Logistics: Truck,
  Warehousing: Warehouse,
  Processing: Cog,
  Export: Ship,
  Finance: Landmark,
  Insurance: ShieldCheck,
  Manufacturing: Factory,
};

const GATES = [
  [
    "Verify the institution",
    "Marketplace Compliance Hub assesses legal identity, beneficial ownership and representative authority.",
  ],
  [
    "Assess purchasing capacity",
    "An eligible financial institution independently assesses purchasing power and permitted limits through the Finance Hub.",
  ],
  [
    "Activate participation",
    "Marketplace access activates only after both records and participation terms are satisfied.",
  ],
] as const;

const PROCUREMENT = [
  [
    "Discover mineral supply",
    "Review site capacity, quality evidence and benchmark-based mineral references.",
  ],
  ["Submit one RFQ", "Coordinate requirements across nine sectors through a single request."],
  [
    "Execute with confidence",
    "Review the consolidated quotation and monitor the integrated transaction.",
  ],
] as const;

const ESTABLISHES = [
  [
    "Individual account",
    "Corporate email verification, secure access and an institutional role.",
    Building2,
  ],
  [
    "Institutional application",
    "Corporate identity, ownership, legal standing, procurement profile and supporting evidence.",
    ClipboardList,
  ],
  [
    "Independent assessment",
    "Compliance eligibility and purchasing capacity are separate decisions with separate record owners.",
    Scale,
  ],
] as const;

/**
 * The front door of marketplace.beldium.com, ported from the prototype's
 * public pages (dist/onboarding.js onbPublicPage and dist/app.js publicPage).
 * Buyer institutions sign in here; joining an existing institution or
 * accepting an invitation is chosen inside the hub after sign-in.
 */
export function MarketplaceLanding() {
  const { session, hydrated } = useSession();
  const navigate = useNavigate();

  // An institution already signed in goes straight back to its workspace.
  React.useEffect(() => {
    if (hydrated && session?.vertical === "marketplace" && session.role === "institution") {
      navigate({ to: homeFor(session.vertical, session.role), replace: true });
    }
  }, [hydrated, session, navigate]);

  return (
    <div data-vertical="marketplace" className="min-h-screen bg-muted/40">
      <header className="border-b border-border bg-surface">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <Link to="/" className="flex items-center gap-2.5">
            <BeldiumLogo className="size-9" />
            <span className="leading-tight">
              <span className="block font-display text-sm font-semibold">Beldium</span>
              <span className="block text-xs text-muted-foreground">Marketplace</span>
            </span>
          </Link>
          <div className="flex items-center gap-2">
            <Button asChild variant="ghost" size="sm">
              <Link to="/signin">Sign in</Link>
            </Button>
            <Button asChild size="sm">
              <Link to="/onboarding">Register</Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
        <PracticeBanner>
          The Marketplace is not live yet. Supply, prices, partners, quotations and eligibility
          decisions shown after sign-in are fictional practice records. No real procurement, payment
          or contract is created.
        </PracticeBanner>

        <section className="mt-6 grid gap-8 rounded-[24px] border border-border bg-surface p-7 shadow-panel sm:p-12 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-brand uppercase">
              For institutional mineral buyers
            </p>
            <h1 className="mt-4 max-w-3xl font-display text-4xl leading-tight font-semibold tracking-tight sm:text-5xl">
              Institutional access to Africa&apos;s mineral supply.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">
              Beldium Marketplace connects verified industrial demand to Africa&apos;s mineral
              supply chain through benchmark-based pricing, unified RFQs and coordinated transaction
              execution.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button asChild size="lg">
                <Link to="/onboarding">Register a buyer institution</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/signin">Sign in</Link>
              </Button>
            </div>
            <p className="mt-4 text-xs text-muted-foreground">
              Joining an existing institution or accepting an invitation? Create your account, then
              choose that path in the hub.
            </p>
          </div>
          <div className="rounded-[18px] border border-border bg-card p-6">
            <h2 className="font-display text-lg font-semibold">
              Commercial access has two independent gates.
            </h2>
            <ol className="mt-4 space-y-4">
              {GATES.map(([title, body], i) => (
                <li key={title} className="flex gap-3 text-sm">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-brand-soft font-semibold text-brand">
                    {i + 1}
                  </span>
                  <span>
                    <span className="block font-medium">{title}</span>
                    <span className="text-muted-foreground">{body}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-xl font-semibold">What registration establishes</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {ESTABLISHES.map(([title, body, Icon]) => (
              <div key={title} className="rounded-[18px] border border-border bg-card p-5">
                <Icon className="size-6 text-brand" />
                <p className="mt-3 font-display text-base font-semibold">{title}</p>
                <p className="mt-1.5 text-sm text-muted-foreground">{body}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 rounded-lg border border-border bg-muted/60 px-4 py-3 text-sm">
            Creating an account does not grant mineral purchasing privileges, RFQ distribution
            rights, payment guarantees or financing approval.
          </div>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-xl font-semibold">One connected supply chain</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Mineral supply and eight service sectors, coordinated through a single request.
          </p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SECTORS.map((s) => {
              const Icon = SECTOR_ICONS[s];
              return (
                <div key={s} className="rounded-[18px] border border-border bg-card p-5">
                  <Icon className="size-6 text-brand" />
                  <p className="mt-3 font-display text-base font-semibold">{s}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{SERVICES[s]}</p>
                </div>
              );
            })}
          </div>
        </section>

        <section className="mt-10 grid gap-6 lg:grid-cols-[1.2fr_1fr]">
          <div className="space-y-6">
            <div className="rounded-[18px] border border-border bg-card p-6">
              <h2 className="font-display text-xl font-semibold">Institutional procurement</h2>
              <ol className="mt-4 space-y-3">
                {PROCUREMENT.map(([title, body], i) => (
                  <li key={title} className="flex gap-3 text-sm">
                    <span className="grid size-6 shrink-0 place-items-center rounded-full bg-brand-soft font-semibold text-brand">
                      {i + 1}
                    </span>
                    <span>
                      <span className="block font-medium">{title}</span>
                      <span className="text-muted-foreground">{body}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
            <div className="rounded-[18px] border border-border bg-card p-6">
              <h2 className="font-display text-xl font-semibold">Before you begin</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                The application has {ONB_STAGES.length} stages and can be saved and resumed. Prepare
                corporate registration records, representative authority, ownership information,
                procurement requirements, financial reporting and controlled banking evidence. Never
                provide online banking passwords, PINs or one-time passwords.
              </p>
              <ul className="mt-4 space-y-1.5 text-sm text-muted-foreground">
                {[
                  "Certificate of incorporation and registry extract",
                  "Beneficial ownership declaration and directors register",
                  "Representative identity and board authority",
                  "Financial statements and a bank reference",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-brand" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="space-y-4">
            <div className="rounded-[18px] bg-brand-soft/60 p-6">
              <LineChart className="size-5 text-brand" />
              <p className="mt-3 font-display text-base font-semibold text-brand">
                One pricing reference
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                The initial pricing architecture uses Shanghai Metals Market as its single approved
                external benchmark source. The practice hub uses fictional data, not live or
                licensed SMM prices.
              </p>
            </div>
            <div className="rounded-[18px] bg-brand-soft/60 p-6">
              <FileCheck2 className="size-5 text-brand" />
              <p className="mt-3 font-display text-base font-semibold text-brand">
                One coordinated transaction
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                Beldium coordinates commercial procurement. Independent participant compliance and
                operational decisions remain with the relevant institutions.
              </p>
            </div>
            <div className="rounded-[18px] bg-brand-soft/60 p-6">
              <ShieldCheck className="size-5 text-brand" />
              <p className="mt-3 font-display text-base font-semibold text-brand">
                No direct miner contact
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                Commercial communication runs through authorised Beldium workflows. Competing bids
                and confidential participant records stay private.
              </p>
            </div>
          </div>
        </section>
      </main>
      <footer className="border-t border-border bg-surface">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-6 text-xs text-muted-foreground sm:px-6">
          <span>© 2026 Beldium Inc.</span>
          <span>
            Eligibility, privacy and participation terms are provided through Beldium&apos;s
            authorised institutional channels.
          </span>
        </div>
      </footer>
    </div>
  );
}
