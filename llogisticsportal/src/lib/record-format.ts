import type { LogisticsDomainKey } from "./api/logistics";
import { documentChecklist } from "./onboarding-store";

// Turns the stored application sections and audit events into plain words for
// the operator. The stored data and the audit history are not changed; this
// only decides how they read on screen.

export const DOMAIN_TITLES: Record<LogisticsDomainKey, string> = {
  corporate: "Corporate",
  regulatory: "Regulatory",
  fleet: "Fleet",
  driver: "Drivers",
  insurance: "Insurance",
  hs: "Health & safety",
  operational: "Operational",
  mineral: "Mineral transport",
  data: "Data & Platform",
};

// Labels for field keys, and for the columns of lists of records. A key that is
// not listed is turned into words from its name.
const FIELD_LABELS: Record<string, string> = {
  name: "Name",
  licence_class: "Licence class",
  licence_expiry: "Licence expiry",
  safety: "Safety status",
  registration: "Registration",
  type: "Vehicle type",
  status: "Status",
  insurer: "Insurer",
  expires: "Expiry date",
  tracker: "Tracker ID",
  number: "Number",
  ownership: "Ownership",
  fleet_size: "Fleet size",
  vehicle_categories: "Vehicle categories",
  max_capacity_tonnes: "Maximum capacity (tonnes)",
  tax_identifier: "Tax identification number",
  tin: "Tax identification number",
  cac_number: "CAC number",
  registration_number: "Registration number",
  verified_before_assignment: "Drivers verified before assignment",
  licence_expiry_records: "Licence expiry records kept",
  inspection_records: "Inspection records kept",
  maintenance_records: "Maintenance records kept",
  active_tracking: "Vehicles actively tracked",
  declared: "Declaration made",
  declarations: "Declarations",
  platform: "Platform",
};

// The columns differ by list, so a record list can name its own.
const LIST_COLUMNS: Record<string, Record<string, string>> = {
  drivers: { name: "Driver name", safety: "Safety status", licence_class: "Licence class" },
  vehicles: { type: "Vehicle type", status: "Status", registration: "Registration" },
  trackers: { registration: "Registration", tracker: "Tracker ID" },
  licences: { type: "Document", number: "Number", expires: "Expiry date" },
  policies: { type: "Document", number: "Number", expires: "Expiry date" },
};

const DOCUMENT_TITLES: Record<string, string> = Object.fromEntries(
  documentChecklist.map((item) => [item.type, item.title]),
);

export const words = (key: string) =>
  key
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/_/g, " ")
    .trim()
    .toLowerCase()
    .replace(/^\w/, (c) => c.toUpperCase());

export const fieldLabel = (key: string, list?: string) =>
  (list && LIST_COLUMNS[list]?.[key]) ?? FIELD_LABELS[key] ?? words(key);

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

/** One value as words. Lists of records are shown as tables, not here. */
export function plain(value: unknown, key?: string): string {
  if (value === null || value === undefined || value === "") return "-";
  if (typeof value === "boolean") return value ? "Yes" : "No";
  if (typeof value === "string") {
    if (key === "type" && DOCUMENT_TITLES[value]) return DOCUMENT_TITLES[value];
    if (value === "yes" || value === "no") return value === "yes" ? "Yes" : "No";
    return value;
  }
  if (typeof value === "number") return String(value);
  if (Array.isArray(value)) return value.length ? value.map((v) => plain(v)).join(", ") : "-";
  if (isRecord(value)) {
    return Object.entries(value)
      .map(([k, v]) => `${fieldLabel(k)}: ${plain(v, k)}`)
      .join("; ");
  }
  return String(value);
}

export type RecordTable = { columns: string[]; keys: string[]; rows: string[][] };
export type RecordField =
  | { kind: "value"; label: string; value: string }
  | { kind: "table"; label: string; table: RecordTable };

/** A list of records (drivers, vehicles) as a table with one row each. */
function table(list: string, items: Record<string, unknown>[]): RecordTable {
  const preferred = Object.keys(LIST_COLUMNS[list] ?? {});
  const seen = new Set<string>();
  for (const item of items) Object.keys(item).forEach((k) => seen.add(k));
  const keys = [
    ...preferred.filter((k) => seen.has(k)),
    ...[...seen].filter((k) => !preferred.includes(k)),
  ];
  return {
    keys,
    columns: keys.map((k) => fieldLabel(k, list)),
    rows: items.map((item) => keys.map((k) => plain(item[k], k))),
  };
}

/** Every field of one stored section, in plain words. */
export function sectionFields(data: Record<string, unknown> | null | undefined): RecordField[] {
  return Object.entries(data ?? {}).map(([key, value]): RecordField => {
    const label = fieldLabel(key);
    if (Array.isArray(value) && value.length && value.every(isRecord)) {
      return { kind: "table", label, table: table(key, value) };
    }
    return { kind: "value", label, value: plain(value, key) };
  });
}

// Audit event names as the operator should read them.
const EVENT_LABELS: Record<string, string> = {
  application_created: "Application started",
  application_submitted: "Application submitted",
  company_created: "Company details added",
  company_updated: "Company details updated",
  document_uploaded: "Document uploaded",
  document_reviewed: "Document reviewed",
  document_note_added: "Note added to a document",
  section_updated: "Application section updated",
  domain_reviewed: "Section reviewed",
  review_started: "Review started",
  reviewer_assigned: "Reviewer assigned",
  information_requested: "Information requested",
  request_responded: "Response sent",
  request_response_reviewed: "Response reviewed",
  request_withdrawn: "Request withdrawn",
  decision_recorded: "Decision recorded",
  condition_created: "Condition added",
  condition_cleared: "Condition cleared",
  condition_evidence_uploaded: "Condition evidence uploaded",
  condition_evidence_linked: "Condition evidence linked",
  restriction_applied: "Service restriction applied",
  restriction_resolved: "Service restriction lifted",
  access_granted: "Access granted",
  access_updated: "Access updated",
  operations_document_created: "Operations document added",
  register_exported: "Register exported",
  movement_assigned: "Movement assigned",
  movement_status_updated: "Movement status updated",
  transport_request_accepted: "Transport request accepted",
  transport_request_declined: "Transport request declined",
  incident_resolved: "Incident resolved",
  delivery_completed: "Delivery completed",
  driver_created: "Driver added",
  driver_updated: "Driver updated",
  vehicle_created: "Vehicle added",
  vehicle_updated: "Vehicle updated",
  operatinglocation_created: "Operating location added",
  operatinglocation_updated: "Operating location updated",
};

/** "logistics.driver_created" reads "Driver added". Uses the server's label when it sends one. */
export function eventLabel(eventType: string, serverLabel?: string | null): string {
  if (serverLabel) return serverLabel;
  const name = eventType.replace(/^logistics\./, "");
  if (EVENT_LABELS[name]) return EVENT_LABELS[name];
  const made = name.match(/^(.+)_(created|updated)$/);
  if (made?.[1]) return `${words(made[1])} ${made[2] === "created" ? "added" : "updated"}`;
  return words(name);
}

/** The section an event changed, when the server says. */
export function eventDomain(domain: string | null | undefined): string {
  return domain && domain in DOMAIN_TITLES ? DOMAIN_TITLES[domain as LogisticsDomainKey] : "";
}
