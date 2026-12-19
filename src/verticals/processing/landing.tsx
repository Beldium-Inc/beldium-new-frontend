import { Link, useNavigate } from "@tanstack/react-router";
import * as React from "react";
import {
  ArrowRight,
  BadgeCheck,
  ClipboardList,
  Cog,
  Factory,
  Lock,
  PackageOpen,
  ShieldCheck,
  Truck,
  Workflow,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { BeldiumLogo } from "@/components/beldium-logo";
import { complianceUrl } from "@/lib/hosts";
import { useSession } from "@/lib/session";
import { homeFor } from "@/lib/verticals";

const DAILY_WORK = [
  {
    icon: Factory,
    title: "Register facilities",
    body: "Each plant carries its own compliance record. Organisation verification does not verify every plant.",
  },
  {
    icon: Cog,
    title: "Declare equipment",
    body: "Crushers, screens, concentrators and weighing systems, with declared throughput and condition.",
  },
  {
    icon: ClipboardList,
    title: "Take assignments",
    body: "Assignments link a marketplace RFQ, mineral owner, origin, quality evidence and logistics movement to your facility.",
  },
  {
    icon: PackageOpen,
    title: "Record intake",
    body: "Received quantity on a wet or dry basis, with quality evidence and weighbridge references.",
  },
  {
    icon: Workflow,
    title: "Reconcile batches",
    body: "Input = outputs + residues + accounted losses + reconciliation difference. Differences are flagged.",
  },
  {
    icon: Truck,
    title: "Dispatch output",
    body: "Output lots with quality evidence, storage destination and logistics assignment for warehousing, logistics or export.",
  },
];

const STEPS = [
  "Create your account and verify your email.",
  "Register your processing company.",
  "Complete the eight-step processing operator application: organisation, representative, services, facilities, equipment, requirements, evidence, declarations.",
  "A Beldium processing compliance reviewer verifies your evidence requirement by requirement.",
  "Facilities with a final verified or conditionally eligible decision can record intake, batches and dispatch here.",
];

/**
 * The front door of processing.beldium.com, for mineral processing companies.
 * The compliance operators and regulators who verify them use the compliance
 * site, so their card here sends them there.
 */
export function ProcessingLanding() {
  const { session, hydrated } = useSession();
  const navigate = useNavigate();

  // A processing company already signed in goes straight back to its workspace.
  React.useEffect(() => {
    if (hydrated && session?.vertical === "processing" && session.role === "processor") {
      navigate({ to: homeFor(session.vertical, session.role), replace: true });
    }
  }, [hydrated, session, navigate]);

  return (
    <div data-vertical="processing" className="min-h-screen bg-muted/40">
      <header className="border-b border-border bg-surface">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <Link to="/" className="flex items-center gap-2.5">
            <BeldiumLogo className="size-9" />
            <span className="leading-tight">
              <span className="block font-display text-sm font-semibold">Beldium</span>
              <span className="block text-xs text-muted-foreground">Processing</span>
            </span>
          </Link>
          <div className="flex items-center gap-2">
            <Button asChild variant="ghost" size="sm">
              <Link to="/signin">Operator sign in</Link>
            </Button>
            <Button asChild size="sm">
              <Link to="/onboarding/sector">Create operator account</Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
        <section className="rounded-[24px] border border-border bg-surface p-7 shadow-panel sm:p-12">
          <p className="text-xs font-semibold tracking-[0.18em] text-brand uppercase">
            Welcome to Beldium Processing
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl leading-tight font-semibold tracking-tight sm:text-5xl">
            Verified mineral processing. Traceable industrial value.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">
            A connected environment for mineral processing operators and authorised compliance
            professionals supporting transparent, accountable and verifiable mineral beneficiation
            across the supply chain.
          </p>
        </section>

        <section className="mt-8 grid gap-5 md:grid-cols-2">
          <div className="rounded-[24px] border border-border bg-card p-7 shadow-panel">
            <span className="flex size-11 items-center justify-center rounded-2xl bg-brand-soft text-brand">
              <Factory className="size-5" />
            </span>
            <h2 className="mt-5 font-display text-xl font-semibold">Processing Operator Access</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Register your processing company, establish facility readiness, submit compliance
              evidence and manage your authorised mineral processing activities.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild>
                <Link to="/onboarding/sector">Create operator account</Link>
              </Button>
              <Button asChild variant="outline">
                <Link to="/signin">Operator sign in</Link>
              </Button>
            </div>
            <p className="mt-4 text-xs text-muted-foreground">
              Joining your company&apos;s team? Choose{" "}
              <span className="font-medium text-foreground">Create operator account</span>, then{" "}
              <span className="font-medium text-foreground">
                Join your company&apos;s processing team
              </span>{" "}
              and enter the code your administrator gave you.
            </p>
          </div>

          <div className="rounded-[24px] border border-primary/30 bg-card p-7 shadow-panel">
            <span className="flex size-11 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
              <Lock className="size-5" />
            </span>
            <h2 className="mt-5 font-display text-xl font-semibold">
              Processing Compliance Verification
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Restricted access for authorised professionals responsible for verifying processing
              companies, facilities, registrations, documentary evidence and applicable compliance
              requirements. They work on the compliance site.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild>
                <a href={complianceUrl("/signin")}>Compliance sign in</a>
              </Button>
              <Button asChild variant="outline">
                <a href={complianceUrl("/onboarding/sector")}>Join with an invitation</a>
              </Button>
            </div>
            <p className="mt-4 text-xs text-muted-foreground italic">
              Compliance verification access is restricted to authorised personnel.
            </p>
          </div>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-xl font-semibold">What you do here</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {DAILY_WORK.map(({ icon: Icon, title, body }) => (
              <div key={title} className="rounded-[18px] border border-border bg-card p-5">
                <Icon className="size-5 text-brand" />
                <p className="mt-3 font-display text-base font-semibold">{title}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-10 grid gap-6 lg:grid-cols-[1.2fr_1fr]">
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
          <div className="space-y-4">
            <div className="rounded-[18px] bg-brand-soft/60 p-6">
              <ShieldCheck className="size-5 text-brand" />
              <p className="mt-3 font-display text-base font-semibold text-brand">
                Independent review
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                A submitted document is not a verified document. Declared capacity is not verified
                capacity. Only Beldium reviewers record verification findings and decisions.
              </p>
            </div>
            <div className="rounded-[18px] bg-brand-soft/60 p-6">
              <BadgeCheck className="size-5 text-brand" />
              <p className="mt-3 font-display text-base font-semibold text-brand">
                Not a government permit
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                Beldium verification is not government licensing, statutory certification or
                regulatory approval.
              </p>
            </div>
          </div>
        </section>

        <p className="mt-10 text-center text-sm text-muted-foreground">
          A regulator following processing oversight?{" "}
          <a
            href={complianceUrl("/signin")}
            className="inline-flex items-center gap-1 font-semibold text-brand underline"
          >
            Go to the compliance site <ArrowRight className="size-3.5" />
          </a>
        </p>
      </main>
    </div>
  );
}
