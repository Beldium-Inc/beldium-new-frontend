import { useState } from "react";
import { ChevronDown, Download, Loader2 } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { saveDownload } from "@/lib/api/client";
import {
  exportTransactionEvidence,
  exportTransactionEvidenceRange,
  type EvidenceFormat,
} from "@/lib/api/ecosystem";
import { ApiError } from "@/lib/api/errors";
import { EVIDENCE_RANGE_MAX_DAYS, checkEvidenceRange } from "@/lib/evidence-export";

function refusalMessage(error: unknown): string {
  // A partner asking for a transaction their firm isn't linked to gets a 404
  // with a generic "No Transaction matches" message; say what it means.
  if (error instanceof ApiError && error.status === 404) {
    return "This transaction isn't available for export from your account. Your firm may not be linked to it.";
  }
  if (error instanceof ApiError) return error.message;
  return "The export could not be downloaded. Try again.";
}

/** "Export evidence" with JSON and CSV options for one transaction. */
export function EvidenceExportMenu({
  transactionId,
  reference,
  size = "sm",
}: {
  transactionId: string;
  reference: string;
  size?: "sm" | "default";
}) {
  const [pending, setPending] = useState<EvidenceFormat | null>(null);

  const run = async (format: EvidenceFormat) => {
    setPending(format);
    try {
      const file = await exportTransactionEvidence(transactionId, format, reference);
      saveDownload(file);
      toast.success(`Downloaded ${file.filename}`);
    } catch (error) {
      toast.error(refusalMessage(error));
    } finally {
      setPending(null);
    }
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button size={size} variant="outline" disabled={pending !== null}>
          {pending ? <Loader2 className="size-4 animate-spin" /> : <Download className="size-4" />}
          Export evidence
          <ChevronDown className="size-3.5 opacity-60" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onSelect={() => void run("json")}>JSON (full record)</DropdownMenuItem>
        <DropdownMenuItem onSelect={() => void run("csv")}>CSV (spreadsheet)</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function isoDaysAgo(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() - days);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

/** Download one CSV covering every transaction created in a date range. */
export function EvidenceRangeExport() {
  const [startDate, setStartDate] = useState(() => isoDaysAgo(29));
  const [endDate, setEndDate] = useState(() => isoDaysAgo(0));
  const [pending, setPending] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const rangeError = checkEvidenceRange(startDate, endDate);
  const message = rangeError ?? serverError;

  const run = async () => {
    if (rangeError) return;
    setPending(true);
    setServerError(null);
    try {
      const file = await exportTransactionEvidenceRange(startDate, endDate);
      saveDownload(file);
      toast.success(`Downloaded ${file.filename}`);
    } catch (error) {
      const text = refusalMessage(error);
      setServerError(text);
      toast.error(text);
    } finally {
      setPending(false);
    }
  };

  return (
    <div>
      <div className="flex flex-wrap items-end gap-3">
        <div className="grid gap-1.5">
          <Label htmlFor="evidence-start">From</Label>
          <Input
            id="evidence-start"
            type="date"
            className="h-9 w-40"
            value={startDate}
            max={endDate || undefined}
            onChange={(e) => {
              setStartDate(e.target.value);
              setServerError(null);
            }}
          />
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor="evidence-end">To</Label>
          <Input
            id="evidence-end"
            type="date"
            className="h-9 w-40"
            value={endDate}
            min={startDate || undefined}
            onChange={(e) => {
              setEndDate(e.target.value);
              setServerError(null);
            }}
          />
        </div>
        <Button
          size="sm"
          className="h-9"
          disabled={pending || rangeError !== null}
          onClick={() => void run()}
        >
          {pending ? <Loader2 className="size-4 animate-spin" /> : <Download className="size-4" />}
          Download CSV
        </Button>
      </div>
      <p
        className={message ? "mt-2 text-sm text-destructive" : "mt-2 text-xs text-muted-foreground"}
        role={message ? "alert" : undefined}
      >
        {message ??
          `Covers transactions created between these dates, up to ${EVIDENCE_RANGE_MAX_DAYS} days at a time.`}
      </p>
    </div>
  );
}
