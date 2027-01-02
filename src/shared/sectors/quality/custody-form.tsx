import * as React from "react";
import { toast } from "sonner";

import { useAddCustodyEvent } from "@/lib/api/quality-queries";
import { Input } from "@/components/ui/input";
import { FormField, StepDialog, YesNoField } from "./step-dialog";
import type { Sample } from "./types";

/** One custody event on a sample, with the place and the seal as the person saw them. */
export function CustodyForm({
  sample,
  action,
  onClose,
}: {
  sample: Sample;
  action: string;
  onClose: () => void;
}) {
  const add = useAddCustodyEvent();
  const [location, setLocation] = React.useState("");
  const [intact, setIntact] = React.useState<boolean | null>(null);
  return (
    <StepDialog
      title={action}
      description={`Sample ${sample.ref}. Once saved, it can't be changed.`}
      submitLabel="Save"
      ready={Boolean(location.trim()) && intact !== null}
      onClose={onClose}
      onSubmit={async () => {
        await add.mutateAsync({
          id: sample.id,
          action,
          location: location.trim(),
          seal_intact: intact!,
        });
        toast.success("Custody event recorded.");
      }}
    >
      <FormField id="custody-location" label="Where you are">
        <Input
          id="custody-location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />
      </FormField>
      <YesNoField
        name="custody-seal"
        label="Is the seal intact?"
        value={intact}
        onChange={setIntact}
        no="No, it is broken"
      />
    </StepDialog>
  );
}
