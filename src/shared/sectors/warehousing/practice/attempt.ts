import { toast } from "sonner";

/** Run a practice action, showing its error or success as a toast. */
export function attempt(run: () => void, message: string): boolean {
  try {
    run();
    toast.success(message);
    return true;
  } catch (e) {
    toast.error(e instanceof Error ? e.message : "Unable to continue");
    return false;
  }
}
