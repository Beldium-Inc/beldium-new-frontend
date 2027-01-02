import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useNavigate } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import {
  ChecksStep,
  EquipmentList,
  EvidenceStep,
  FacilitiesStep,
  ReviewSections,
} from "@/components/onboarding/operator-step-parts";
import {
  CheckInput,
  ChipsInput,
  ChoiceInput,
  StepInput,
  StepNav,
  isWide,
} from "@/components/onboarding/operator-inputs";
import { OperatorApplicationStatus } from "@/components/onboarding/OperatorApplicationStatus";
import { AuthShell, ProgressHeader } from "@/components/onboarding/ui";
import { Button } from "@/components/ui/button";
import {
  ApiError,
  fetchOperatorStep,
  fetchParticipantApplication,
  registerParticipant,
  saveOperatorStep,
  stepsUnavailable,
  submitOperatorApplication,
  uploadErrorMessage,
  uploadOperatorEvidence,
  useReadinessCatalogue,
  type OperatorStep,
  type ParticipantApplication,
} from "@/lib/api";
import {
  SECTOR_NOUN,
  STEP_NUMBERS,
  STEP_TITLES,
  methodOptions,
  type StepNumber,
  type StepSector,
} from "@/lib/onboarding/operator-fields";
import {
  declaredMethods,
  draftBlocker,
  emptyForm,
  evidenceFor,
  evidenceLines,
  fieldsFor,
  firstOpenStep,
  locateMissing,
  sameData,
  stepErrors,
  toForm,
  toPayload,
  validateStep,
  type Context,
  type EvidenceLine,
  type EvidenceRow,
  type Forms,
  type ReadinessCatalogue,
  type StepData,
  type StepForm,
} from "@/lib/onboarding/operator-steps";

const ADMIN_STEPS: StepNumber[] = [1, 2, 8];
const ADMIN_ROLES = ["owner", "admin"];
const MAX_FILE = 10 * 1024 * 1024;
const FILE_TYPES = /\.(pdf|docx?|jpe?g|png)$/i;

type Opened = {
  application: ParticipantApplication;
  steps: Record<StepNumber, StepData>;
  secondDeclaration: string;
};

/** The saved application and every step of it, as the API holds them now. */
async function openApplication(id: string, sector: StepSector): Promise<Opened> {
  const [application, first, second, last] = await Promise.all([
    fetchParticipantApplication(id),
    // Steps 1 and 2 come back filled in from the company and the account.
    fetchOperatorStep(id, 1),
    fetchOperatorStep(id, 2),
    // Step 8 carries the exporters' declaration wording.
    sector === "export" ? fetchOperatorStep(id, 8) : Promise.resolve<OperatorStep | null>(null),
  ]);
  const saved = application.steps ?? {};
  const steps = Object.fromEntries(
    STEP_NUMBERS.map((n) => [n, (saved[String(n)] as StepData | undefined) ?? {}]),
  ) as Record<StepNumber, StepData>;
  return {
    application,
    steps: { ...steps, 1: first.data, 2: second.data },
    secondDeclaration: last?.second_declaration_text ?? "",
  };
}

/**
 * The eight step application of an exporter, processing company or warehouse
 * operator, held by the API. `application` is null for a company that is not
 * registered yet; saving step 1 registers it.
 */
export function OperatorApplicationFlow({
  sector,
  application,
  start = {},
}: {
  sector: StepSector;
  application: ParticipantApplication | null;
  /** Step 1 answers already typed on the earlier form. */
  start?: StepData;
}) {
  const id = application?.id ?? null;
  const submitted = application !== null && application.status !== "draft";
  const catalogue = useReadinessCatalogue(sector, !submitted);
  const opened = useQuery({
    queryKey: ["onboarding", "operator-application", id],
    queryFn: () => openApplication(id as string, sector),
    enabled: id !== null && !submitted,
    retry: false,
    // The form holds the answers from here on; a reload under it would lose typing.
    staleTime: Number.POSITIVE_INFINITY,
    gcTime: 0,
  });

  if (application && submitted) return <OperatorApplicationStatus application={application} />;

  const error = catalogue.error ?? opened.error;
  if (error) {
    return stepsUnavailable(error) ? (
      <Message
        sector={sector}
        title="Applications are closed for now"
        body="You can't change or send your application at the moment. Everything you saved is kept, and you can carry on from here once applications open."
      />
    ) : (
      <Message
        sector={sector}
        title="Your application could not be opened"
        body={error instanceof ApiError ? error.message : "Something went wrong on our side."}
      >
        <Button
          size="lg"
          onClick={() => {
            if (catalogue.error) void catalogue.refetch();
            if (opened.error) void opened.refetch();
          }}
        >
          Try again
        </Button>
      </Message>
    );
  }
  if (!catalogue.data || (id && !opened.data)) {
    return (
      <AuthShell
        eyebrow={`${SECTOR_NOUN[sector]} application`}
        title="Loading your application"
        width="lg"
      >
        <p className="flex items-center gap-2 text-sm text-muted-foreground">
          <Loader2 className="size-4 animate-spin" /> Reading what you have saved so far.
        </p>
      </AuthShell>
    );
  }
  return (
    <ApplicationForm
      sector={sector}
      catalogue={catalogue.data}
      opened={opened.data ?? null}
      start={start}
    />
  );
}

function Message({
  sector,
  title,
  body,
  children,
}: {
  sector: StepSector;
  title: string;
  body: string;
  children?: ReactNode;
}) {
  const navigate = useNavigate();
  return (
    <AuthShell
      eyebrow={`${SECTOR_NOUN[sector]} application`}
      title={title}
      description={body}
      width="md"
    >
      <div className="flex flex-wrap gap-3">
        {children}
        <Button size="lg" variant="ghost" onClick={() => navigate({ to: "/signin" })}>
          Go to sign in
        </Button>
      </div>
    </AuthShell>
  );
}

const DECLARATIONS = [
  {
    key: "accurate",
    label: "The information in this application is accurate and complete, as far as I know.",
  },
  { key: "authority", label: "I have the authority to submit this application for my company." },
  {
    key: "notApproval",
    label: "I understand that submitting it is not a regulatory approval or a Beldium approval.",
  },
];

function ApplicationForm({
  sector,
  catalogue,
  opened,
  start,
}: {
  sector: StepSector;
  catalogue: ReadinessCatalogue;
  opened: Opened | null;
  start: StepData;
}) {
  const navigate = useNavigate();
  const titles = STEP_TITLES[sector];

  const [application, setApplication] = useState(opened?.application ?? null);
  const [forms, setFormsState] = useState<Forms>(() => initialForms(sector, opened, start));
  // Saving runs over several calls, so it reads the newest answers from here.
  const latest = useRef(forms);
  const setForms = (change: (forms: Forms) => Forms) => {
    latest.current = change(latest.current);
    setFormsState(latest.current);
  };
  const applicationId = useRef(opened?.application.id ?? null);
  const saved = useRef<Record<StepNumber, StepData>>(
    opened?.application.steps
      ? (Object.fromEntries(
          STEP_NUMBERS.map((n) => [
            n,
            (opened.application.steps?.[String(n)] as StepData | undefined) ?? {},
          ]),
        ) as Record<StepNumber, StepData>)
      : blankSteps(),
  );
  const [secondDeclaration, setSecondDeclaration] = useState(opened?.secondDeclaration ?? "");

  const documents = application?.documents ?? [];
  const isAdmin = !application || ADMIN_ROLES.includes(application.my_role ?? "");
  const canEdit = (n: StepNumber) => isAdmin || !ADMIN_STEPS.includes(n);
  const context = useMemo<Context>(
    () => ({ sector, catalogue, forms }),
    [sector, catalogue, forms],
  );
  const now = (): Context => ({ sector, catalogue, forms: latest.current });

  const [step, setStep] = useState<StepNumber>(() =>
    opened ? firstOpenStep(context, documents, canEdit) : 1,
  );
  const [reached, setReached] = useState<StepNumber>(
    () => Math.max(step, Math.min(opened?.application.last_step ?? 1, 8)) as StepNumber,
  );
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [uploading, setUploading] = useState<string | null>(null);
  const [savedAt, setSavedAt] = useState<Date | null>(null);
  const body = useRef<HTMLDivElement>(null);

  const changed = (n: StepNumber) =>
    canEdit(n) && !sameData(toPayload(now(), n), saved.current[n]) && n !== 8;
  const dirty = step !== 8 && !sameData(toPayload(context, step), saved.current[step]);

  // Closing the tab with answers that are not saved yet asks first.
  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  // Bring the first problem into view.
  useEffect(() => {
    if (Object.keys(errors).length)
      body.current
        ?.querySelector('[role="alert"]')
        ?.scrollIntoView({ block: "center", behavior: "smooth" });
  }, [errors]);

  const patchForm = (n: StepNumber, patch: Partial<StepForm>) =>
    setForms((all) => ({ ...all, [n]: { ...all[n], ...patch } }));
  const clear = (...keys: string[]) =>
    setErrors((all) =>
      keys.some((k) => k in all)
        ? Object.fromEntries(Object.entries(all).filter(([k]) => !keys.includes(k)))
        : all,
    );
  const setValue = (key: string, value: unknown) => {
    clear(key);
    setForms((all) => ({
      ...all,
      [step]: { ...all[step], values: { ...all[step].values, [key]: value } },
    }));
  };

  /** Registers the company the first time, with the name and number from step 1. */
  const register = async (): Promise<string> => {
    if (applicationId.current) return applicationId.current;
    const payload = toPayload(now(), 1);
    const created = await registerParticipant({
      sector,
      name: String(payload["registeredName"] ?? ""),
      registration_number: String(payload["cacNumber"] ?? ""),
    });
    applicationId.current = created.id;
    setApplication(created);
    return created.id;
  };

  /** Sends one step if it changed. Throws when the API refuses it. */
  const save = async (n: StepNumber): Promise<void> => {
    if (!canEdit(n)) return;
    const payload = toPayload(now(), n);
    if (sameData(payload, saved.current[n])) return;
    const id = await register();
    const answer = await saveOperatorStep(id, n, payload);
    saved.current = { ...saved.current, [n]: answer.data };
    setSavedAt(new Date());
    // New facilities and equipment come back with the ID the API gave them.
    if (n === 4 || n === 5) {
      const fresh = toForm(sector, n, answer.data);
      setForms((all) => ({
        ...all,
        [n]: {
          ...all[n],
          facilities: all[n].facilities.map((row, i) => ({
            ...row,
            id: fresh.facilities[i]?.id || row.id,
          })),
          equipment: all[n].equipment.map((row, i) => ({
            ...row,
            id: fresh.equipment[i]?.id || row.id,
          })),
        },
      }));
    }
  };

  /** Shows why the API refused, on the inputs it names where it can. */
  const report = (error: unknown, fallback: string) => {
    if (!(error instanceof ApiError)) {
      toast.error(fallback);
      return;
    }
    const fields = stepErrors(error.fieldErrors());
    setErrors(fields);
    const first = Object.values(fields)[0];
    toast.error(
      stepsUnavailable(error)
        ? "Applications are closed for now. What you saved is kept."
        : first && error.status === 400
          ? `${fallback} ${first}`
          : error.message || fallback,
    );
  };

  const run = async (work: () => Promise<void>, fallback: string): Promise<boolean> => {
    setBusy(true);
    try {
      await work();
      return true;
    } catch (error) {
      report(error, fallback);
      return false;
    } finally {
      setBusy(false);
    }
  };

  const open = (n: StepNumber) => {
    setErrors({});
    setStep(n);
    setReached((r) => Math.max(r, n) as StepNumber);
    window.scrollTo({ top: 0 });
  };

  const goNext = async () => {
    if (canEdit(step)) {
      const missing = validateStep(now(), step, documents);
      setErrors(missing);
      if (Object.keys(missing).length) {
        toast.error("Some answers need attention. They are marked below.");
        return;
      }
    }
    if (!(await run(() => save(step), "This step could not be saved."))) return;
    open((step + 1) as StepNumber);
  };

  /** Leaves for another step, keeping what was typed even when it can't be saved yet. */
  const goTo = async (n: StepNumber) => {
    if (changed(step) && !draftBlocker(now(), step) && applicationId.current) {
      setBusy(true);
      try {
        await save(step);
      } catch {
        toast.info("Your last changes are kept on this page but are not saved yet.");
      } finally {
        setBusy(false);
      }
    }
    open(n);
  };

  const saveDraft = async () => {
    const blocker = draftBlocker(now(), step);
    if (blocker) {
      toast.error(blocker);
      return;
    }
    if (step === 1 && !toPayload(now(), 1)["registeredName"]) {
      setErrors({ registeredName: "Enter the company's name to save." });
      return;
    }
    if (await run(() => save(step), "Your draft could not be saved."))
      toast.success("Draft saved.");
  };

  const changeLine = (line: EvidenceLine, patch: Partial<EvidenceRow>) => {
    const index = evidenceLines(now()).findIndex((l) => l.id === line.id);
    clear(...Object.keys(patch).map((k) => `readiness.${index}.${k}`), `readiness.${index}.file`);
    setForms((all) => {
      const row = { ...evidenceFor({ sector, catalogue, forms: all }, line), ...patch };
      const same = (e: EvidenceRow) =>
        e.category === row.category &&
        e.facilityId === row.facilityId &&
        e.equipmentId === row.equipmentId;
      const evidence = all[7].evidence.some(same)
        ? all[7].evidence.map((e) => (same(e) ? row : e))
        : [...all[7].evidence, row];
      return { ...all, 7: { ...all[7], evidence } };
    });
  };

  const upload = async (line: EvidenceLine, file: File) => {
    const index = evidenceLines(now()).findIndex((l) => l.id === line.id);
    const fail = (message: string) =>
      setErrors((all) => ({ ...all, [`readiness.${index}.file`]: message }));
    clear(`readiness.${index}.file`);
    if (!FILE_TYPES.test(file.name))
      return fail("Only PDF, Word, JPEG and PNG files are supported.");
    if (file.size > MAX_FILE) return fail("The file is larger than 10 MB. Choose a smaller one.");
    if (!file.size) return fail("The file is empty.");
    setUploading(line.id);
    try {
      // The API takes a document only for a line it already has.
      await save(7);
      const id = applicationId.current as string;
      const answer = await uploadOperatorEvidence(id, {
        category: line.category.key,
        facilityId: line.facilityId,
        equipmentId: line.equipmentId,
        file,
      });
      setApplication(answer);
      changeLine(line, { status: "available" });
      toast.success("Document uploaded.");
    } catch (error) {
      fail(uploadErrorMessage(error));
      return;
    } finally {
      setUploading(null);
    }
    // The file is in. Recording the line as available can also wait for the next save.
    await save(7).catch(() => undefined);
  };

  const submit = async () => {
    const at = now();
    for (const n of STEP_NUMBERS) {
      const missing = validateStep(at, n, documents);
      if (!Object.keys(missing).length) continue;
      if (n !== 8) open(n);
      setErrors(missing);
      toast.error(
        n === 8
          ? "Tick every declaration to submit."
          : `Step ${n}, ${titles[n]}, still needs an answer.`,
      );
      return;
    }
    setBusy(true);
    toast.dismiss();
    try {
      // A change on one step can alter a later one, so anything out of date goes up first.
      for (const n of STEP_NUMBERS) await save(n);
      const answer = await submitOperatorApplication(applicationId.current as string);
      setApplication(answer);
      window.scrollTo({ top: 0 });
    } catch (error) {
      const missing = error instanceof ApiError ? error.details?.["missing"] : undefined;
      const first = Array.isArray(missing) ? locateMissing(String(missing[0])) : null;
      if (first) {
        open(first.step);
        setErrors({ [first.key]: "Beldium still needs this." });
        toast.error(`Step ${first.step}, ${titles[first.step]}, is not complete yet.`);
      } else report(error, "The application could not be submitted.");
    } finally {
      setBusy(false);
    }
  };

  // Back from submitting: the same page shows how the review is going.
  if (application && application.status !== "draft")
    return <OperatorApplicationStatus application={application} justSubmitted />;

  const readOnly = !canEdit(step);
  const gaps = (n: StepNumber) => Object.keys(validateStep(context, n, documents)).length;
  const fields = fieldsFor(context, step);
  const methods = methodOptions(catalogue.categories.flatMap((c) => c.methods));

  return (
    <AuthShell
      eyebrow={`${SECTOR_NOUN[sector]} application · Step ${step} of 8`}
      title={titles[step]}
      description={
        step === 1
          ? "Register your company in eight steps. Each step is saved as you finish it, so you can stop and come back."
          : step === 8
            ? "Check your answers, then submit. You can't change them after that."
            : ""
      }
      width="lg"
    >
      <ProgressHeader
        step={step}
        total={8}
        onBack={() =>
          step === 1 ? navigate({ to: "/onboarding/role" }) : void goTo((step - 1) as StepNumber)
        }
      />
      <StepNav
        titles={titles}
        current={step}
        reached={reached}
        done={STEP_NUMBERS.filter((n) => n !== 8 && !gaps(n))}
        disabled={busy || uploading !== null}
        onSelect={(n) => void goTo(n)}
      />
      {readOnly && (
        <p className="mb-5 rounded-[14px] border border-border bg-muted/60 px-4 py-3 text-sm">
          Only your company administrator can{" "}
          {step === 8 ? "submit the application" : "change this step"}. You can fill in the other
          steps.
        </p>
      )}

      <div ref={body}>
        <fieldset disabled={busy || readOnly} className="min-w-0 space-y-6">
          {step === 3 && sector === "processing" && (
            <div className="space-y-5">
              <div className="sm:max-w-sm">
                <ChoiceInput
                  label="Main processing method"
                  options={methods}
                  value={String(forms[3].values["primaryMethod"] ?? "")}
                  error={errors["primaryMethod"]}
                  onChange={(v) => setValue("primaryMethod", v)}
                />
              </div>
              <ChipsInput
                label="Every method you use"
                hint="Your main method is included. Some documents are asked for only with certain methods."
                options={methods}
                value={declaredMethods(forms)}
                error={errors["methods"]}
                onChange={(v) => setValue("methods", v)}
              />
            </div>
          )}
          {step === 4 && sector !== "export" && (
            <FacilitiesStep
              context={context}
              errors={errors}
              onChange={(facilities) => {
                // A removed row moves the others up, so old messages no longer fit.
                if (facilities.length !== forms[4].facilities.length) setErrors({});
                patchForm(4, { facilities });
              }}
            />
          )}
          {step === 5 && sector !== "export" && (
            <EquipmentList
              context={context}
              errors={errors}
              onChange={(equipment) => {
                if (equipment.length !== forms[5].equipment.length) setErrors({});
                patchForm(5, { equipment });
              }}
            />
          )}
          {step === 6 && sector !== "warehousing" && (
            <ChecksStep
              context={context}
              errors={errors}
              onChange={(checks) => patchForm(6, { checks })}
            />
          )}
          {step === 7 && (
            <EvidenceStep
              context={context}
              documents={documents}
              errors={errors}
              uploading={uploading}
              onChange={changeLine}
              onUpload={(line, file) => void upload(line, file)}
            />
          )}

          {fields.length > 0 && step !== 8 && (
            <div className="grid gap-4 sm:grid-cols-2">
              {fields.map((field) => (
                <div key={field.key} className={isWide(field) ? "sm:col-span-2" : ""}>
                  <StepInput
                    field={field}
                    value={forms[step].values[field.key]}
                    error={errors[field.key]}
                    onChange={(v) => setValue(field.key, v)}
                  />
                </div>
              ))}
            </div>
          )}
        </fieldset>

        {step === 8 && (
          <div className="space-y-6">
            <ReviewSections
              context={context}
              documents={documents}
              gaps={gaps}
              canEdit={canEdit}
              onEdit={(n) => void goTo(n)}
            />
            <fieldset disabled={busy || readOnly} className="space-y-3">
              <h2 className="font-display text-base font-semibold">Declarations</h2>
              {DECLARATIONS.map((d) => (
                <CheckInput
                  key={d.key}
                  label={d.label}
                  value={forms[8].values[d.key] === true}
                  error={errors[d.key]}
                  onChange={(v) => setValue(d.key, v)}
                />
              ))}
              {sector === "export" &&
                (secondDeclaration ? (
                  <CheckInput
                    label={secondDeclaration}
                    value={forms[8].values["secondDeclarationConfirmed"] === true}
                    error={errors["secondDeclarationConfirmed"]}
                    onChange={(v) => setValue("secondDeclarationConfirmed", v)}
                  />
                ) : (
                  <SecondDeclarationLoader
                    id={applicationId.current}
                    onLoaded={setSecondDeclaration}
                  />
                ))}
            </fieldset>
          </div>
        )}
      </div>

      <div className="mt-7 flex flex-wrap items-center gap-3">
        {step < 8 ? (
          <Button size="lg" onClick={() => void goNext()} disabled={busy || uploading !== null}>
            {busy && <Loader2 className="size-4 animate-spin" />}
            {readOnly ? "Next step" : "Save and continue"}
          </Button>
        ) : (
          <Button size="lg" onClick={() => void submit()} disabled={busy || readOnly}>
            {busy && <Loader2 className="size-4 animate-spin" />}
            Submit application
          </Button>
        )}
        {step < 8 && !readOnly && (
          <Button
            size="lg"
            variant="outline"
            onClick={() => void saveDraft()}
            disabled={busy || uploading !== null || !dirty}
          >
            Save draft
          </Button>
        )}
        {step > 1 && (
          <Button
            size="lg"
            variant="ghost"
            onClick={() => void goTo((step - 1) as StepNumber)}
            disabled={busy || uploading !== null}
          >
            Back
          </Button>
        )}
        <span role="status" className="text-xs text-muted-foreground">
          {busy
            ? "Saving"
            : dirty && !readOnly
              ? "Not saved yet"
              : savedAt
                ? `Saved at ${savedAt.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`
                : ""}
        </span>
      </div>
    </AuthShell>
  );
}

/** A company registered in this visit has not been given the exporters' wording yet. */
function SecondDeclarationLoader({
  id,
  onLoaded,
}: {
  id: string | null;
  onLoaded: (text: string) => void;
}) {
  const [failed, setFailed] = useState(false);
  const load = async () => {
    setFailed(false);
    const answer = id ? await fetchOperatorStep(id, 8).catch(() => null) : null;
    if (answer?.second_declaration_text) onLoaded(answer.second_declaration_text);
    else setFailed(true);
  };
  useEffect(() => {
    void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);
  return failed ? (
    <div className="flex flex-wrap items-center gap-3 rounded-[14px] border border-border px-4 py-3 text-sm">
      The last declaration could not be loaded, so you can't submit yet.
      <Button type="button" size="sm" variant="outline" onClick={() => void load()}>
        Try again
      </Button>
    </div>
  ) : (
    <p className="text-sm text-muted-foreground">Loading the last declaration.</p>
  );
}

const blankSteps = () =>
  Object.fromEntries(STEP_NUMBERS.map((n) => [n, {}])) as Record<StepNumber, StepData>;

function initialForms(sector: StepSector, opened: Opened | null, start: StepData): Forms {
  if (!opened)
    return {
      ...(Object.fromEntries(STEP_NUMBERS.map((n) => [n, emptyForm()])) as Forms),
      1: toForm(sector, 1, start),
    };
  const forms = Object.fromEntries(
    STEP_NUMBERS.map((n) => [n, toForm(sector, n, opened.steps[n])]),
  ) as Forms;
  // What was typed on the earlier form fills the gaps the API still has.
  const blank = (v: unknown) => v === undefined || v === null || v === "";
  for (const [key, value] of Object.entries(start))
    if (blank(forms[1].values[key])) forms[1].values[key] = value;
  // Declarations are made when submitting, so each visit starts without ticks.
  forms[8] = emptyForm();
  return forms;
}
