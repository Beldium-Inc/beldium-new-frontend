import { useCallback, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { reportError } from "@/components/onboarding/OrgApplicationFlow";
import type { FieldErrors, PersonalForm } from "@/lib/onboarding/individual";

const MAX_FILE_BYTES = 10 * 1024 * 1024;
const NEEDS_ATTENTION = "Some entries need attention: see the highlighted fields.";

/**
 * The state of an application from one person: answers, files, steps and
 * errors. In `preview` the steps can be read in any order and nothing is
 * checked or sent.
 */
export function useIndividualForm<T extends { personal: PersonalForm }>({
  initial,
  preview,
  validate,
  firstIncomplete,
  stepForErrors,
  send,
}: {
  initial: () => T;
  preview: boolean;
  validate: (step: number, form: T, attached: ReadonlySet<string>) => FieldErrors;
  firstIncomplete: (form: T, attached: ReadonlySet<string>) => number | null;
  stepForErrors: (errors: FieldErrors) => number | null;
  /** Sends the finished application and answers with the reference the API issued. */
  send: (form: T, files: Record<string, File>) => Promise<string>;
}) {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  // In memory only: an ID number and a home address must not stay on the device.
  const [form, setForm] = useState<T>(initial);
  const [files, setFiles] = useState<Record<string, File>>({});
  const attached = new Set(Object.keys(files));

  const clearError = useCallback((name: string) => {
    setErrors((current) => {
      if (!(name in current)) return current;
      const next = { ...current };
      delete next[name];
      return next;
    });
  }, []);

  const set = (patch: Partial<T>) => {
    for (const name of Object.keys(patch)) clearError(name);
    setForm((current) => ({ ...current, ...patch }));
  };
  const setPersonal = (patch: Partial<PersonalForm>) =>
    setForm((current) => ({ ...current, personal: { ...current.personal, ...patch } }));

  const goTo = (target: number) => {
    setErrors({});
    setStep(target);
  };

  const showMissing = (target: number) => {
    setStep(target);
    setErrors(validate(target, form, attached));
    toast.error(NEEDS_ATTENTION);
  };

  const advance = () => {
    if (!preview && Object.keys(validate(step, form, attached)).length) return showMissing(step);
    goTo(step + 1);
  };

  const pickFile = (type: string, picked: File | undefined) => {
    if (!picked) return;
    if (picked.size > MAX_FILE_BYTES) {
      toast.error("File too large; the maximum size is 10 MB.");
      return;
    }
    clearError(type);
    setFiles((current) => ({ ...current, [type]: picked }));
  };

  const removeFile = (type: string) =>
    setFiles((current) => {
      const next = { ...current };
      delete next[type];
      return next;
    });

  const submit = async () => {
    const incomplete = firstIncomplete(form, attached);
    if (incomplete !== null) return showMissing(incomplete);
    setSubmitting(true);
    try {
      const reference = await send(form, files);
      navigate({ to: "/onboarding/submitted", search: { reference } });
    } catch (error) {
      const reported = reportError(error, "The application could not be submitted.");
      const target = stepForErrors(reported);
      if (target !== null) setStep(target);
      // The API names a nested field by its path (`personal.id_number`); the
      // inputs here are named by the last part alone.
      setErrors(
        Object.fromEntries(
          Object.entries(reported).map(([path, message]) => [
            path.split(".").pop() ?? path,
            message,
          ]),
        ),
      );
    } finally {
      setSubmitting(false);
    }
  };

  return {
    step,
    form,
    files,
    attached,
    errors,
    submitting,
    set,
    setPersonal,
    clearError,
    goTo,
    advance,
    pickFile,
    removeFile,
    submit,
  };
}
