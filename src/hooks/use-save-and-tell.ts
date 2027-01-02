import { useCallback, useRef, useState } from "react";
import { toast } from "sonner";

import { saveAndTell } from "@/lib/save-and-tell";

/**
 * For buttons that save something: shows the success message only once the
 * server has accepted the change, and the server's reason when it has not.
 * `busy` is true while the request is on its way, and a second click is
 * ignored until it is answered. Resolves true only on success, so a form can
 * keep what the person typed when the save fails.
 */
export function useSaveAndTell() {
  const inFlight = useRef(false);
  const [busy, setBusy] = useState(false);

  const save = useCallback(async (work: () => Promise<unknown>, done: string): Promise<boolean> => {
    if (inFlight.current) return false;
    inFlight.current = true;
    setBusy(true);
    try {
      return await saveAndTell(work, {
        saved: () => toast.success(done),
        failed: (reason) => toast.error("That was not saved", { description: reason }),
      });
    } finally {
      inFlight.current = false;
      setBusy(false);
    }
  }, []);

  return { busy, save };
}
