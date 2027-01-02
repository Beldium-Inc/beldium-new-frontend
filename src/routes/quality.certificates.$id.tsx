import * as React from "react";
import { createFileRoute, Link, useParams } from "@tanstack/react-router";
import { ArrowLeft, BadgeCheck, Link2, ShieldX } from "lucide-react";
import { AppShell } from "@/shared/sectors/quality/shell";
import {
  EmptyState,
  Field,
  PageHeader,
  Pill,
  SectionTitle,
  StatusPill,
  Surface,
} from "@/shared/sectors/quality/ui";
import { useBeldium } from "@/shared/sectors/quality/store";
import {
  PendingApprovalNote,
  usePendingApprovals,
} from "@/shared/sectors/quality/pending-approval";
import { usePendingActions } from "@/shared/sectors/quality/pending-actions";
import { SimulationBanner, SimulationPill } from "@/shared/sectors/quality/simulation-mark";
import { ReasonDialog } from "@/shared/sectors/quality/reason-dialog";

export const Route = createFileRoute("/quality/certificates/$id")({
  head: () => ({
    meta: [
      { title: "Certificate verification | Beldium" },
      {
        name: "description",
        content:
          "Full verification detail for a material certificate: issuing partner, sealed sample, analytical basis and revocation status.",
      },
      { property: "og:title", content: "Certificate verification | Beldium" },
      {
        property: "og:description",
        content: "Trace a certificate back to its sealed sample and accredited analytical basis.",
      },
    ],
  }),
  component: () => (
    <AppShell>
      <CertificateDetail />
    </AppShell>
  ),
});

function CertificateDetail() {
  const { id } = useParams({ from: "/quality/certificates/$id" });
  const { state, role, can, revokeCertificate } = useBeldium();
  const actions = usePendingActions();
  const [revokeOpen, setRevokeOpen] = React.useState(false);
  const cert = state.certificates.find((c) => c.id === id);
  const pendingRevocation = usePendingApprovals()("certificate_revocation", id);

  if (!cert) {
    return (
      <Surface>
        <EmptyState title="Certificate not found" />
      </Surface>
    );
  }

  const sample = state.samples.find((s) => s.ref === cert.sampleRef);
  const canRevoke = can.decide && !pendingRevocation;
  const genuine = cert.status === "active" && !cert.isSimulation;

  return (
    <>
      <Link
        to="/quality/certificates"
        className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-link hover:underline"
      >
        <ArrowLeft className="size-4" /> Back to certificates
      </Link>

      {pendingRevocation ? (
        <div className="mb-4">
          <PendingApprovalNote request={pendingRevocation} />
        </div>
      ) : null}
      {cert.isSimulation ? (
        <SimulationBanner>
          Not a valid certificate. It was made to test the platform, and the public check says so.
        </SimulationBanner>
      ) : null}

      <PageHeader
        eyebrow={cert.ref}
        title={`${cert.material} ${cert.isSimulation ? "simulation certificate" : "certificate"}`}
        description={
          cert.isSimulation
            ? `Made by ${cert.issuedBy} on ${cert.issuedAt}. Never valid.`
            : `Issued by ${cert.issuedBy} on ${cert.issuedAt}, valid until ${cert.validUntil}.`
        }
        actions={
          <div className="flex flex-wrap items-center gap-2">
            {cert.legacyLabel ? <Pill tone="warning">{cert.legacyLabel}</Pill> : null}
            {cert.isSimulation ? (
              <SimulationPill />
            ) : (
              <StatusPill value={cert.legacyLabel ? cert.status : cert.displayStatus} />
            )}
            {canRevoke && cert.status === "active" ? (
              <>
                <button
                  type="button"
                  onClick={() => setRevokeOpen(true)}
                  disabled={actions.isBusy(`revoke:${cert.id}`)}
                  className="inline-flex items-center gap-2 rounded-xl border border-danger bg-danger/15 px-4 py-2 text-sm font-semibold text-danger-foreground disabled:opacity-50"
                >
                  <ShieldX className="size-4" /> Revoke
                </button>
                <ReasonDialog
                  open={revokeOpen}
                  onOpenChange={setRevokeOpen}
                  title="Revoke this certificate?"
                  description="Public verification of this certificate will fail from now on. The reason is kept on the record."
                  confirmLabel="Revoke certificate"
                  busy={actions.isBusy(`revoke:${cert.id}`)}
                  onConfirm={(reason) =>
                    actions.runOutcome(
                      `revoke:${cert.id}`,
                      () => revokeCertificate(cert.id, reason),
                      "Certificate revoked",
                    )
                  }
                />
              </>
            ) : null}
          </div>
        }
      />

      <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
        <div className="space-y-6">
          <Surface
            className={
              genuine ? "border-success bg-success/25 p-6" : "border-danger bg-danger/10 p-6"
            }
          >
            <div className="flex items-start gap-4">
              {genuine ? (
                <BadgeCheck className="size-8 shrink-0 text-success-foreground" />
              ) : (
                <ShieldX className="size-8 shrink-0 text-danger-foreground" />
              )}
              <div>
                <p className="font-display text-lg font-semibold text-navy">
                  {genuine
                    ? "Verification successful"
                    : cert.isSimulation
                      ? "Simulation, not valid"
                      : "This certificate has been revoked"}
                </p>
                <p className="mt-1 text-sm text-navy/80">
                  {genuine
                    ? "The certificate hash matches the sealed record and the issuing partner is a listed Quality & Control Partner."
                    : cert.isSimulation
                      ? "The batch, the company and the results behind this certificate are made up. Do not rely on it for anything."
                      : "The issuing record was withdrawn. Do not rely on this document for material acceptance."}
                </p>
                <p className="mt-3 font-mono text-xs break-all text-navy/70">
                  {cert.verificationHash}
                </p>
                <a
                  href={`/verify/${cert.verificationHash}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block text-xs font-medium text-link underline"
                >
                  Open public verification page
                </a>
              </div>
            </div>
          </Surface>

          <Surface>
            <SectionTitle title="Certificate detail" />
            <dl className="grid gap-5 px-6 py-5 sm:grid-cols-2 lg:grid-cols-3">
              <Field label="Reference" value={cert.ref} />
              <Field label="Material" value={cert.material} />
              <Field label="Sample" value={cert.sampleRef} />
              <Field label="Issued by" value={cert.issuedBy} />
              <Field label="Issued" value={cert.issuedAt} />
              <Field
                label="Valid until"
                value={cert.isSimulation ? "Never valid" : cert.validUntil}
              />
              <Field label="Public scans" value={String(cert.scans)} />
            </dl>
          </Surface>

          <Surface>
            <SectionTitle title="Analytical basis" hint="The results this certificate attests to" />
            {sample ? (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[520px] text-sm">
                  <thead>
                    <tr className="border-b border-border text-left text-[11px] tracking-wide text-muted-foreground uppercase">
                      <th className="px-6 py-3 font-semibold">Analyte</th>
                      <th className="px-6 py-3 font-semibold">Result</th>
                      <th className="px-6 py-3 font-semibold">Specification</th>
                      <th className="px-6 py-3 font-semibold">Verdict</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {sample.results.map((r) => (
                      <tr key={r.id}>
                        <td className="px-6 py-3 font-medium text-navy">{r.analyte}</td>
                        <td className="px-6 py-3 text-navy">
                          {r.value} {r.unit}
                        </td>
                        <td className="px-6 py-3 text-muted-foreground">{r.spec}</td>
                        <td className="px-6 py-3">
                          <StatusPill value={r.verdict} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : cert.batchId ? (
              <div className="px-6 py-5">
                <p className="text-sm text-muted-foreground">
                  The results and the decision are on batch {cert.batchRef}.
                </p>
                <Link
                  to="/quality/batches/$id"
                  params={{ id: cert.batchId }}
                  className="mt-2 inline-flex items-center gap-2 text-sm font-medium text-link hover:underline"
                >
                  <Link2 className="size-4" /> Open the batch record
                </Link>
              </div>
            ) : (
              <EmptyState
                title="Source sample archived"
                hint="The linked sample record is not in this workspace."
              />
            )}
          </Surface>
        </div>

        <div className="space-y-6">
          <Surface>
            <SectionTitle title="Traceability" hint="Follow the certificate back to the pit face" />
            <div className="space-y-4 px-6 py-5">
              {sample ? (
                <>
                  {sample.custody.map((c) => (
                    <div key={c.id} className="relative border-l-2 border-pale pl-4">
                      <span className="absolute -left-[7px] top-1.5 size-3 rounded-full bg-link" />
                      <p className="text-sm font-medium text-navy">{c.action}</p>
                      <p className="text-xs text-muted-foreground">
                        {c.location} · {c.at}
                      </p>
                    </div>
                  ))}
                  <Link
                    to="/quality/samples/$id"
                    params={{ id: sample.id }}
                    className="inline-flex items-center gap-2 text-sm font-medium text-link hover:underline"
                  >
                    <Link2 className="size-4" /> Open sample dossier
                  </Link>
                </>
              ) : cert.batchId ? (
                <p className="text-sm text-muted-foreground">
                  The chain of custody is on batch {cert.batchRef}.
                </p>
              ) : (
                <p className="text-sm text-muted-foreground">No custody data available.</p>
              )}
            </div>
          </Surface>

          <Surface className={cert.isSimulation ? "hidden" : undefined}>
            <SectionTitle title="Issuing partner standing" />
            <div className="space-y-3 px-6 py-5 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Listing</span>
                <Pill tone="success">approved partner</Pill>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Accreditation</span>
                <span className="font-medium text-navy">ISO/IEC 17025</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Open non-conformities</span>
                <span className="font-medium text-navy">
                  {
                    state.nonConformities.filter(
                      (n) => n.against === cert.issuedBy && n.status !== "closed",
                    ).length
                  }
                </span>
              </div>
            </div>
          </Surface>
        </div>
      </div>
    </>
  );
}
