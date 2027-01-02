import * as React from "react";
import { Download, FileSpreadsheet, Loader2 } from "lucide-react";
import { toast } from "sonner";

import { useSaveAndTell } from "@/hooks/use-save-and-tell";
import { apiDownload, saveDownload } from "@/lib/api/client";
import { reportDownloadUrl, type LogisticsReport } from "@/lib/api/logistics";
import { useGenerateLogisticsReport, useLogisticsReports } from "@/lib/api/logistics-queries";
import { Panel, Pill } from "@/verticals/logistics/bits";

/** Asks the server to build a register export; says so only once it is ready. */
export function GenerateRegisterExportButton() {
  const generate = useGenerateLogisticsReport();
  const { busy, save } = useSaveAndTell();
  return (
    <button
      type="button"
      disabled={busy}
      onClick={() => void save(() => generate.mutateAsync(), "Register export generated")}
      className="inline-flex items-center gap-1.5 rounded-lg bg-brand px-3 py-2 text-xs font-medium text-white transition hover:bg-brand/90 disabled:opacity-60"
    >
      Generate register export
    </button>
  );
}

/** The register exports this person has generated, each with a working download. */
export function GeneratedReportsPanel() {
  const reports = useLogisticsReports();
  const [downloading, setDownloading] = React.useState<string | null>(null);
  const rows = reports.data?.results ?? [];

  const download = async (report: LogisticsReport) => {
    setDownloading(report.id);
    try {
      saveDownload(
        await apiDownload(reportDownloadUrl(report.id), {
          fallbackName: "logistics-register.csv",
        }),
      );
    } catch (error) {
      toast.error("The report could not be downloaded", {
        description: error instanceof Error ? error.message : "Please try again.",
      });
    } finally {
      setDownloading(null);
    }
  };

  return (
    <Panel className="mt-4" title="Generated reports" bodyClassName="p-0">
      <ul className="divide-y divide-border">
        {rows.map((r) => (
          <li key={r.id} className="flex flex-wrap items-center gap-3 px-5 py-3.5">
            <FileSpreadsheet className="h-4 w-4 text-link" />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-brand">{r.report_type}</p>
              <p className="text-xs text-muted-foreground">{r.created_at}</p>
            </div>
            <Pill tone="info">CSV</Pill>
            <button
              type="button"
              disabled={downloading !== null}
              onClick={() => void download(r)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-brand hover:border-link/50 disabled:opacity-60"
            >
              {downloading === r.id ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Download className="h-3.5 w-3.5" />
              )}
              Download
            </button>
          </li>
        ))}
        {rows.length === 0 && (
          <li className="px-5 py-8 text-center text-sm text-muted-foreground">
            No reports generated yet.
          </li>
        )}
      </ul>
    </Panel>
  );
}
