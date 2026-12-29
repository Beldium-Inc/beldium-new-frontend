import * as React from "react";
import { Link, useNavigate } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import {
  DataTable,
  Facts,
  Notice,
  Panel,
  Pill,
  Row,
  TabBar,
  money,
  refuse,
  today,
  useFormDialog,
} from "@/shared/sectors/finance/kit";
import { INSTITUTION_ROLES, INSTRUMENTS, may, type InstitutionRole, type Product } from "./domain";
import { HubPracticeBanner } from "./overview";
import { actorOf, change, resetHub, stamp, useHub } from "./store";

export const COMPLIANCE_TABS = ["Eligibility", "Documents", "History"] as const;
export type ComplianceTab = (typeof COMPLIANCE_TABS)[number];

/** The institution's own view of its verification (app.js compliance()). */
export function HubCompliance() {
  const db = useHub();
  const dialog = useFormDialog();
  const [tab, setTab] = React.useState<ComplianceTab>("Eligibility");
  const role = actorOf(db).role;
  const i = db.institution;

  const submit = (docId?: string) => {
    if (!may(role, docId ? "replaceDoc" : "institutionEvidence"))
      return refuse("Only the administrator or compliance officer can submit institution evidence");
    const existing = i.docs.find((d) => d.id === docId);
    dialog.open({
      title: existing ? "Replace evidence" : "Submit institution evidence",
      description: "Practice record: the file itself is not stored.",
      fields: [
        {
          name: "name",
          label: "Document name",
          value: existing?.name ?? "Additional evidence",
          wide: true,
        },
        { name: "detail", label: "Summary", type: "textarea", value: existing?.detail ?? "" },
      ],
      submitLabel: "Submit for review",
      done: "Evidence submitted for independent review",
      onSubmit: (v) =>
        change(
          (d) => {
            const doc = d.institution.docs.find((x) => x.id === docId);
            if (doc) {
              const { history, ...rest } = doc;
              doc.history = [...history, rest];
              doc.version += 1;
              doc.name = v.name;
              doc.detail = v.detail;
              doc.status = "Pending review";
            } else {
              d.institution.docs.push({
                id: `INST-E${d.institution.docs.length + 1}`,
                name: v.name,
                detail: v.detail,
                issuer: "Institution",
                source: "Institution",
                version: 1,
                issue: today(),
                expiry: "2027-12-31",
                status: "Pending review",
                history: [],
              });
            }
          },
          { event: "Evidence submitted for independent review" },
        ),
    });
  };

  return (
    <div className="space-y-6">
      <HubPracticeBanner />
      <TabBar items={COMPLIANCE_TABS} value={tab} onChange={setTab} />
      {tab === "Eligibility" && (
        <Panel
          title="Institution verification"
          description="Beldium compliance staff verify institutions independently"
          actions={
            <Button size="sm" variant="outline" onClick={() => submit()}>
              Submit evidence
            </Button>
          }
        >
          <Facts
            items={{
              "Legal name": i.name,
              "Institution type": i.type,
              Jurisdiction: i.country,
              Registration: i.registration,
              Status: <Pill>{i.status}</Pill>,
              "Open condition": i.condition || "None",
            }}
          />
        </Panel>
      )}
      {tab === "Documents" && (
        <Panel title="Institution document register" flush>
          <DataTable
            heads={["Document", "Issuer", "Version", "Expiry", "Status", ""]}
            rows={i.docs.map((d) => [
              d.name,
              d.issuer,
              `v${d.version}`,
              d.expiry,
              <Pill key="s">{d.status}</Pill>,
              <Button key="b" size="sm" variant="outline" onClick={() => submit(d.id)}>
                Replace
              </Button>,
            ])}
          />
        </Panel>
      )}
      {tab === "History" && (
        <Panel title="Compliance history">
          {db.audit
            .filter((a) => a.ref === "Institution")
            .map((a, n) => (
              <Row key={`${a.at}-${n}`} title={a.event} sub={a.actor}>
                <span className="text-xs text-muted-foreground">{a.at.slice(0, 10)}</span>
              </Row>
            ))}
          {!db.audit.some((a) => a.ref === "Institution") ? (
            <p className="text-sm text-muted-foreground">
              No changes since the institution was verified.
            </p>
          ) : null}
        </Panel>
      )}
      {dialog.element}
    </div>
  );
}

export const SETTINGS_TABS = [
  "Organisation profile",
  "Financing products",
  "Team and access",
  "Security and notifications",
] as const;
export type SettingsTab = (typeof SETTINGS_TABS)[number];

const AUTHORITY_ROLES: InstitutionRole[] = [
  "Committee member",
  "Committee chairperson",
  "Disbursement officer",
];

export function HubSettings({ tab }: { tab: SettingsTab }) {
  const db = useHub();
  const navigate = useNavigate();
  const dialog = useFormDialog();
  const actor = actorOf(db);
  const setTab = (t: SettingsTab) =>
    navigate({ to: "/finance/operator/settings", search: { tab: t } });
  const adminOnly = (what: string) => {
    if (actor.role !== "Institutional administrator") {
      refuse(`Only the institutional administrator can ${what}`);
      return false;
    }
    return true;
  };
  const amend = (kind: string, detail: string, event: string) =>
    change(
      (d) => {
        d.amendments.unshift({
          id: `AMD-${Date.now()}`,
          kind,
          detail,
          by: actor.name,
          status: "Pending independent review",
          at: stamp(),
        });
      },
      { event },
    );

  const product = (index: number) => {
    if (!adminOnly("propose a mandate change")) return;
    const p: Product = db.products[index] ?? {
      name: "Working capital financing",
      min: 50000,
      max: 500000,
      tenor: 120,
      rate: 12,
      fee: 1,
      minerals: "All",
      countries: "All",
      collateral: "Required",
      insurance: "Required",
      commitment: "Binding",
      authority: 500000,
    };
    dialog.open({
      title: "Financing mandate",
      description: "Mandate changes go to independent review before they apply.",
      fields: [
        { name: "name", label: "Instrument", type: "select", options: INSTRUMENTS, value: p.name },
        { name: "min", label: "Minimum USD", type: "number", value: p.min },
        { name: "max", label: "Maximum USD", type: "number", value: p.max },
        { name: "tenor", label: "Maximum tenor (days)", type: "number", value: p.tenor },
        { name: "rate", label: "Annual pricing %", type: "number", value: p.rate },
        { name: "fee", label: "Fee %", type: "number", value: p.fee },
        { name: "minerals", label: "Eligible minerals", value: p.minerals },
        { name: "countries", label: "Eligible jurisdictions", value: p.countries },
        { name: "authority", label: "Delegated authority USD", type: "number", value: p.authority },
      ],
      submitLabel: "Submit for review",
      done: "Mandate change sent for independent review",
      onSubmit: (v) => {
        const n = { min: +v.min, max: +v.max, tenor: +v.tenor, authority: +v.authority };
        if (n.min < 0 || n.max < n.min || n.tenor <= 0 || n.authority > n.max)
          return "Check the limits: maximum at least minimum, tenor above zero, authority not above maximum";
        return amend(
          "Financing mandate",
          `${v.name}: ${money(n.min)} to ${money(n.max)}, ${n.tenor} days, authority ${money(n.authority)}`,
          "Mandate amendment submitted for independent review",
        );
      },
    });
  };

  const proposeAuthority = (personId: string) => {
    if (!adminOnly("propose authority")) return;
    const person = db.people.find((p) => p.id === personId);
    if (!person) return;
    if (person.id === actor.id) return refuse("You can't propose authority for yourself");
    if (!AUTHORITY_ROLES.includes(person.role))
      return refuse(
        "Only committee members, the chair and disbursement officers can hold authority",
      );
    dialog.open({
      title: `Delegated authority for ${person.name}`,
      description:
        "A different person, the executive representative or the committee chair, approves it.",
      fields: [
        { name: "limit", label: "Limit USD", type: "number", value: person.limit || 250000 },
        { name: "expiry", label: "Valid until", type: "date", value: "2027-12-31" },
        { name: "reason", label: "Reason", type: "textarea" },
      ],
      submitLabel: "Propose",
      done: "Authority change proposed",
      onSubmit: (v) => {
        if (!(+v.limit > 0) || v.expiry < today())
          return "Enter a limit above zero and a future end date";
        return change(
          (d) => {
            d.amendments.unshift({
              id: `AUTH-${Date.now()}`,
              kind: "Delegated authority",
              subjectId: person.id,
              limit: +v.limit,
              detail: `${person.name}: ${money(+v.limit)} until ${v.expiry}. ${v.reason}`,
              by: actor.id,
              status: "Pending",
              at: stamp(),
            });
          },
          { event: "Authority amendment proposed" },
        );
      },
    });
  };

  const reviewAuthority = (amendmentId: string, approve: boolean) => {
    if (!may(actor.role, "authorityReview"))
      return refuse("The executive representative or committee chair reviews authority changes");
    const a = db.amendments.find((x) => x.id === amendmentId);
    if (!a) return;
    if (a.by === actor.id || a.subjectId === actor.id)
      return refuse("The proposer and the person receiving authority can't approve it");
    change(
      (d) => {
        const x = d.amendments.find((y) => y.id === amendmentId);
        if (x) x.status = approve ? "Approved" : "Rejected";
        const p = d.people.find((y) => y.id === a.subjectId);
        if (approve && p) p.limit = a.limit ?? 0;
      },
      { event: `Authority amendment ${approve ? "approved" : "rejected"}` },
    );
  };

  return (
    <div className="space-y-6">
      <HubPracticeBanner />
      <TabBar items={SETTINGS_TABS} value={tab} onChange={setTab} />
      {tab === "Organisation profile" && (
        <Panel
          title="Organisation profile"
          actions={
            <Button
              size="sm"
              variant="outline"
              onClick={() => {
                if (!adminOnly("amend the profile")) return;
                dialog.open({
                  title: "Amend organisation profile",
                  description: "Profile changes go to review before they apply.",
                  fields: [
                    { name: "name", label: "Institution", value: db.institution.name },
                    {
                      name: "email",
                      label: "Contact email",
                      type: "email",
                      value: db.institution.email,
                    },
                  ],
                  submitLabel: "Submit for review",
                  done: "Profile change sent for review",
                  onSubmit: (v) =>
                    amend(
                      "Profile",
                      `${v.name}, ${v.email}`,
                      "Profile amendment submitted for review",
                    ),
                });
              }}
            >
              Amend profile
            </Button>
          }
        >
          <Facts
            items={{
              Institution: db.institution.name,
              Classification: db.institution.type,
              Country: db.institution.country,
              Email: db.institution.email,
              "Approved capital": money(db.institution.capital),
            }}
          />
        </Panel>
      )}
      {tab === "Financing products" && (
        <Panel
          title="Financing products"
          description="Used to match Marketplace opportunities"
          actions={
            <Button size="sm" onClick={() => product(-1)}>
              Add product
            </Button>
          }
          flush
        >
          <DataTable
            heads={["Product", "Minimum", "Maximum", "Tenor", "Pricing", "Authority", ""]}
            rows={db.products.map((p, n) => [
              p.name,
              money(p.min),
              money(p.max),
              `${p.tenor} days`,
              `${p.rate}%`,
              money(p.authority),
              <Button key="e" size="sm" variant="outline" onClick={() => product(n)}>
                Edit
              </Button>,
            ])}
          />
        </Panel>
      )}
      {tab === "Team and access" && (
        <>
          <Panel
            title="Team and roles"
            description="Administrators manage people but never hold committee authority"
            actions={
              <Button
                size="sm"
                onClick={() => {
                  if (!adminOnly("invite people")) return;
                  dialog.open({
                    title: "Invite a team member",
                    description:
                      "The invitation works once, expires after 7 days and starts with no authority.",
                    fields: [
                      { name: "email", label: "Email", type: "email" },
                      {
                        name: "role",
                        label: "Role",
                        type: "select",
                        options: INSTITUTION_ROLES,
                        value: "Credit analyst",
                      },
                    ],
                    submitLabel: "Send invitation",
                    done: "Invitation recorded (practice: no email is sent)",
                    onSubmit: (v) =>
                      amend("Invitation", `${v.email} as ${v.role}`, "Invitation created"),
                  });
                }}
              >
                Invite member
              </Button>
            }
            flush
          >
            <DataTable
              heads={["Name", "Role", "Delegated authority", ""]}
              rows={db.people.map((p) => [
                p.name,
                p.role,
                p.limit ? money(p.limit) : "None",
                AUTHORITY_ROLES.includes(p.role) ? (
                  <Button
                    key="a"
                    size="sm"
                    variant="outline"
                    onClick={() => proposeAuthority(p.id)}
                  >
                    Propose authority
                  </Button>
                ) : (
                  ""
                ),
              ])}
            />
          </Panel>
          <Panel title="Changes waiting for review">
            {db.amendments.map((a) => (
              <Row key={a.id} title={`${a.kind}: ${a.detail}`} sub={a.at.slice(0, 10)}>
                <Pill>{a.status}</Pill>
                {a.kind === "Delegated authority" && a.status === "Pending" ? (
                  <>
                    <Button size="sm" variant="outline" onClick={() => reviewAuthority(a.id, true)}>
                      Approve
                    </Button>
                    <Button size="sm" variant="ghost" onClick={() => reviewAuthority(a.id, false)}>
                      Reject
                    </Button>
                  </>
                ) : null}
              </Row>
            ))}
            {!db.amendments.length ? (
              <p className="text-sm text-muted-foreground">Nothing waiting.</p>
            ) : null}
          </Panel>
        </>
      )}
      {tab === "Security and notifications" && (
        <Panel title="Security and notifications">
          <div className="space-y-4">
            <p className="text-sm">
              Your sign in and two step check use your real Beldium account. Committee votes and
              disbursement checks will ask for your second factor again once the finance service is
              live.
            </p>
            <div className="flex flex-wrap gap-2">
              <Button asChild size="sm" variant="outline">
                <Link to="/finance/security">Two step sign in</Link>
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() =>
                  dialog.open({
                    title: "Reset the practice records",
                    description:
                      "This puts every sample record back to its starting point. Your real account is not touched.",
                    submitLabel: "Reset",
                    done: "Practice records reset",
                    onSubmit: () => void resetHub(),
                  })
                }
              >
                Reset practice records
              </Button>
            </div>
            <Notice>Notifications will arrive by email once the finance service is live.</Notice>
          </div>
        </Panel>
      )}
      {dialog.element}
    </div>
  );
}
