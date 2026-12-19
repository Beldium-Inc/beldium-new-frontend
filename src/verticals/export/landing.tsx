import { Link, useNavigate } from "@tanstack/react-router";
import * as React from "react";
import {
  BadgeCheck,
  Building2,
  ClipboardCheck,
  FileSearch,
  MessageSquareText,
  Ship,
  ShieldCheck,
  Users,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { BeldiumLogo } from "@/components/beldium-logo";
import { complianceUrl } from "@/lib/hosts";
import { useSession } from "@/lib/session";
import { homeFor } from "@/lib/verticals";

const WHAT_YOU_DO = [
  {
    icon: Users,
    title: "Organisation access",
    body: "Role-based access for your exporting organisation and the people who work for it.",
  },
  {
    icon: Building2,
    title: "Register your organisation",
    body: "Eight-step exporter onboarding with saved progress: identity, registration, sourcing and operations.",
  },
  {
    icon: Ship,
    title: "Declare shipments",
    body: "Record each mineral consignment with its product, buyer, destination and port of exit.",
  },
  {
    icon: ClipboardCheck,
    title: "Evidence readiness",
    body: "See, shipment by shipment, which declarations and documents are supplied and which are missing.",
  },
  {
    icon: MessageSquareText,
    title: "Reviews and requests",
    body: "Follow review timelines and answer information requests from Beldium's compliance operators.",
  },
  {
    icon: FileSearch,
    title: "One record",
    body: "Your organisation verification and each consignment's evidence sit on one Beldium record.",
  },
];

const STEPS = [
  "Create your account and verify your email.",
  "Register your exporting organisation and complete the exporter application.",
  "Complete your organisation's eight-step onboarding and evidence readiness checklist.",
  "Create a shipment for each consignment and supply its evidence.",
  "Beldium's compliance operators verify the organisation and each consignment.",
];

/**
 * The front door of export.beldium.com, the Export Hub: for exporting
 * organisations. The compliance operators and regulators who verify them use
 * the compliance site.
 */
export function ExportLanding() {
  const { session, hydrated } = useSession();
  const navigate = useNavigate();

  // An exporter already signed in goes straight back to the workspace.
  React.useEffect(() => {
    if (hydrated && session?.vertical === "export" && session.role === "exporter") {
      navigate({ to: homeFor(session.vertical, session.role), replace: true });
    }
  }, [hydrated, session, navigate]);

  return (
    <div data-vertical="export" className="min-h-screen bg-muted/40">
      <header className="border-b border-border bg-surface">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <Link to="/" className="flex items-center gap-2.5">
            <BeldiumLogo className="size-9" />
            <span className="leading-tight">
              <span className="block font-display text-sm font-semibold">Beldium</span>
              <span className="block text-xs text-muted-foreground">Export Hub</span>
            </span>
          </Link>
          <div className="flex items-center gap-2">
            <Button asChild variant="ghost" size="sm">
              <Link to="/signin">Sign in</Link>
            </Button>
            <Button asChild size="sm">
              <Link to="/onboarding/sector">Create an exporter account</Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
        <section className="rounded-[24px] border border-border bg-surface p-7 shadow-panel sm:p-12">
          <p className="text-xs font-semibold tracking-[0.18em] text-brand uppercase">
            For exporting organisations
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl leading-tight font-semibold tracking-tight sm:text-5xl">
            Verified mineral exports, on one record.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">
            Register your exporting organisation, establish compliance readiness, declare mineral
            consignments and manage export verification from a single Beldium workspace.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button asChild size="lg">
              <Link to="/onboarding/sector">Create your Beldium Export account</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to="/signin">Sign in to the Export Hub</Link>
            </Button>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            Joining your organisation&apos;s team? Choose{" "}
            <span className="font-medium text-foreground">Create an exporter account</span>, then{" "}
            <span className="font-medium text-foreground">
              Join your organisation&apos;s export team
            </span>{" "}
            and enter the code your administrator gave you.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-xl font-semibold">What you do here</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {WHAT_YOU_DO.map(({ icon: Icon, title, body }) => (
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
            <h2 className="font-display text-xl font-semibold">How export verification works</h2>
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
                Organisation and shipment are separate
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                Your organisation is verified once. Every shipment then has its own evidence and
                readiness record.
              </p>
            </div>
            <div className="rounded-[18px] bg-brand-soft/60 p-6">
              <BadgeCheck className="size-5 text-brand" />
              <p className="mt-3 font-display text-base font-semibold text-brand">
                Not a government permit
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                Beldium issues an independent compliance verification record. It is not a mineral
                export permit, customs clearance or official certification.
              </p>
            </div>
          </div>
        </section>

        <p className="mt-10 text-center text-sm text-muted-foreground">
          A compliance operator or regulator verifying exporters?{" "}
          <a href={complianceUrl("/signin")} className="font-semibold text-brand underline">
            Go to the compliance site
          </a>
        </p>
      </main>
    </div>
  );
}
