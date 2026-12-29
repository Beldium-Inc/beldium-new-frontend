import { useId } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { INSTITUTION_CLASSIFICATIONS } from "@/shared/sectors/finance/data";
import {
  PRODUCT_OPTIONS,
  REVIEW_SECTIONS,
  type FieldValues,
} from "@/shared/sectors/finance/fields";

const options: Record<string, string[]> = {
  "Institution classification": [...INSTITUTION_CLASSIFICATIONS],
  "Organisation classification": [
    "Financial verification organisation",
    "Legal firm",
    "Audit firm",
    "Regulatory assurance organisation",
    "Independent professional",
    "Other",
  ],
  "Legal structure": [
    "Public limited company",
    "Private limited company",
    "Partnership",
    "Statutory institution",
    "Sovereign institution",
    "Other",
  ],
  "Financing products offered": PRODUCT_OPTIONS,
  "Financing product": PRODUCT_OPTIONS,
  "Financing currencies": [
    "USD",
    "EUR",
    "GBP",
    "ZAR",
    "NGN",
    "GHS",
    "KES",
    "ZMW",
    "AED",
    "SGD",
    "JPY",
    "CHF",
  ],
  Currency: ["USD", "EUR", "GBP", "ZAR", "NGN", "GHS", "KES", "ZMW", "AED", "SGD", "JPY", "CHF"],
  "Reporting currency": [
    "USD",
    "EUR",
    "GBP",
    "ZAR",
    "NGN",
    "GHS",
    "KES",
    "ZMW",
    "AED",
    "SGD",
    "JPY",
    "CHF",
  ],
  "Review status": ["Pending", "Passed", "Failed", "Information Required", "Not Applicable"],
  "Mandatory evidence": ["Missing", "Complete"],
  "Material deficiency": ["Unresolved", "None"],
  "Verification status": [
    "Pending",
    "Under Review",
    "Information Required",
    "Verified",
    "Rejected",
    "Expired",
  ],
  "Regulatory registration status": ["Active", "Pending", "Restricted", "Suspended", "Expired"],
  "Risk classification": ["Low", "Medium", "High", "Critical"],
  "Risk appetite": ["Low", "Moderate", "High"],
  "Related review section": REVIEW_SECTIONS,
  "Evidence decision": [
    "Pending",
    "Accept Evidence",
    "Reject Evidence",
    "Request Further Information",
  ],
  Status: [
    "Draft",
    "Submitted",
    "Under Review",
    "Information Required",
    "Conditionally Approved",
    "Approved",
    "Rejected",
    "Resolved",
    "Closed",
  ],
  "Offer type": ["Indicative", "Binding"],
  Vote: ["Approve", "Approve with conditions", "Reject", "Abstain"],
  "Sector experience pathway": ["Experienced institution", "New sector entrant"],
  "Capacity verification": ["Declared — not independently verified", "Independent review pending"],
  "Access classification": [
    "Restricted institutional financial information",
    "Institutional members",
    "Assigned reviewers only",
  ],
  "Notification preference": ["Email and in-app", "In-app only"],
  "Instrument type": ["Debt", "Equity", "Royalty", "Streaming", "Guarantee"],
  "Requirement classification": ["Mandatory", "Conditional", "Optional"],
  "Membership decision": [
    "Pending",
    "Approve membership",
    "Reject membership",
    "Request additional information",
    "Restrict access",
    "Revoke membership",
  ],
  "Current status": [
    "Draft",
    "Submitted",
    "Awaiting Assignment",
    "Under Review",
    "Information Required",
    "Conditionally Approved",
    "Verified",
    "Restricted",
    "Rejected",
    "Suspended",
    "Expired",
    "Revoked",
  ],
  "Insurance status": [
    "Not recorded",
    "Quotation only",
    "Pending verification",
    "Verified active coverage",
    "Expired",
  ],
  "Notification event": [
    "Account verification",
    "Organisation invitation",
    "Membership request",
    "Membership approval",
    "Application submission",
    "Application assigned to a reviewer",
    "Review commenced",
    "Information requested",
    "Conditional approval issued",
    "Resubmitted evidence received",
    "Approval condition resolved",
    "Full verification completed",
    "Application rejected",
    "Licence expiry approaching",
    "Compliance suspension",
    "Financing application received",
    "Financing offer issued",
    "Financing offer accepted",
    "Disbursement milestone reached",
    "Repayment approaching",
    "Collateral shortfall identified",
    "Facility closure",
  ],
};
export function FieldEditor({
  label,
  value,
  onChange,
  declaration = false,
  disabled = false,
  choices,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  declaration?: boolean;
  disabled?: boolean;
  choices?: string[];
}) {
  const id = useId();
  const selectOptions = choices ?? options[label];
  if (declaration)
    return (
      <div className="flex items-start gap-3">
        <Checkbox
          id={id}
          checked={value === "true"}
          onCheckedChange={(checked) => onChange(String(checked === true))}
          disabled={disabled}
        />
        <Label htmlFor={id} className="leading-5">
          {label}
        </Label>
      </div>
    );
  const file =
    /^(file|identification evidence|identification evidence, where required|supporting identity evidence, where required|board resolution or authorisation letter|audited financial statements|official appointment or authorisation evidence)$/i.test(
      label,
    );
  const date =
    /date|financial reporting period/i.test(label) && !/update|mandate|candidate/i.test(label);
  const timestamp = /timestamp/i.test(label);
  const numeric =
    /^(year established|years of experience|minimum .*amount|maximum .*amount|minimum facility size|maximum facility size|minimum tenor|maximum tenor|total assets|available deployable capital|committed fund capital|annual financing capacity|maximum exposure per transaction|maximum exposure per borrower|advance rate|maximum loan to value ratio|quantity|valuation|amount|weight|approved amount|facility tenor|financing readiness|requested amount|principal|interest|fees|outstanding balance|scheduled payment amount|actual receipt amount)$/i.test(
      label,
    );
  const long =
    !selectOptions &&
    !file &&
    !date &&
    !timestamp &&
    !numeric &&
    /address|structure|framework|policy|procedures|requirements|disclosure|declarations|restrictions|evidence|findings|notes|experience|capabilities|capability|methods|relationships|safeguards|mandate|conditions|responsibilities|description|methodology|history|sources|limits|contribution|assessment|source|provisions/i.test(
      label,
    );
  return (
    <div className={`min-w-0 space-y-2 ${long ? "sm:col-span-2" : ""}`}>
      <Label htmlFor={id} className="leading-5">
        {label}
      </Label>
      {label === "Financing currencies" && selectOptions ? (
        <fieldset id={id} className="flex flex-wrap gap-x-4 gap-y-3">
          {selectOptions.map((option) => (
            <label key={option} className="flex items-center gap-2 text-xs">
              <Checkbox
                aria-label={`Financing currency ${option}`}
                disabled={disabled}
                checked={value.split(", ").includes(option)}
                onCheckedChange={(checked) => {
                  const selected = value ? value.split(", ") : [];
                  onChange(
                    (checked === true
                      ? [...selected, option]
                      : selected.filter((item) => item !== option)
                    ).join(", "),
                  );
                }}
              />
              {option}
            </label>
          ))}
        </fieldset>
      ) : selectOptions ? (
        <select
          id={id}
          value={value}
          disabled={disabled}
          onChange={(e) => onChange(e.target.value)}
          className="h-10 w-full min-w-0 rounded-md border border-input bg-background px-3 text-sm"
        >
          <option value="">Select…</option>
          {selectOptions.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      ) : file ? (
        <>
          <Input
            id={id}
            type="file"
            accept=".pdf,.png,.jpg,.jpeg,.doc,.docx,.xlsx,.csv"
            disabled={disabled}
            onChange={(e) => {
              const selected = e.target.files?.[0];
              if (selected) onChange(selected.name);
            }}
          />
          {value && (
            <p className="break-all text-xs text-muted-foreground">
              Selected: {value} · Not independently verified
            </p>
          )}
        </>
      ) : long ? (
        <Textarea
          id={id}
          rows={3}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          disabled={disabled}
        />
      ) : (
        <Input
          id={id}
          type={
            timestamp
              ? "datetime-local"
              : date
                ? "date"
                : numeric
                  ? "number"
                  : /email/i.test(label)
                    ? "email"
                    : /telephone/i.test(label)
                      ? "tel"
                      : "text"
          }
          min={numeric ? "0" : undefined}
          step={numeric ? "any" : undefined}
          value={value}
          disabled={disabled}
          onChange={(e) => onChange(e.target.value)}
        />
      )}
    </div>
  );
}
export function FieldGrid({
  labels,
  values,
  onChange,
  declaration = false,
  disabled = false,
  lockedLabels = [],
}: {
  labels: string[];
  values: FieldValues;
  onChange: (label: string, value: string) => void;
  declaration?: boolean;
  disabled?: boolean;
  lockedLabels?: string[];
}) {
  return (
    <div className={`grid gap-5 ${declaration ? "" : "sm:grid-cols-2"}`}>
      {labels.map((label) => (
        <FieldEditor
          key={label}
          label={label}
          value={values[label] ?? ""}
          onChange={(value) => onChange(label, value)}
          declaration={declaration}
          disabled={disabled || lockedLabels.includes(label)}
        />
      ))}
    </div>
  );
}
