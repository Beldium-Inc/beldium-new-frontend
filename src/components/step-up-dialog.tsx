import * as React from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { stepUp } from "@/lib/api/auth";
import { setStepUpPrompt } from "@/lib/api/client";
import { ApiError } from "@/lib/api/errors";

/**
 * Asks for an authenticator code when the API says a decision needs one, then
 * lets the waiting request go again. Mounted only when STAFF_STEP_UP is on.
 */
export function StepUpDialog() {
  const [open, setOpen] = React.useState(false);
  const [code, setCode] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);
  const [checking, setChecking] = React.useState(false);
  // Every request waiting on the same prompt gets the same answer.
  const waiting = React.useRef<((passed: boolean) => void)[]>([]);

  const finish = React.useCallback((passed: boolean) => {
    setOpen(false);
    setCode("");
    setError(null);
    for (const resolve of waiting.current.splice(0)) resolve(passed);
  }, []);

  React.useEffect(() => {
    setStepUpPrompt(
      () =>
        new Promise<boolean>((resolve) => {
          waiting.current.push(resolve);
          setOpen(true);
        }),
    );
    return () => {
      setStepUpPrompt(null);
      finish(false);
    };
  }, [finish]);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    // The dialog sits inside whatever form asked for the decision.
    event.stopPropagation();
    setChecking(true);
    setError(null);
    try {
      await stepUp(code);
      finish(true);
    } catch (cause) {
      setCode("");
      setError(
        cause instanceof ApiError ? cause.message : "That code could not be checked. Try again.",
      );
    } finally {
      setChecking(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={(next) => !next && !checking && finish(false)}>
      <DialogContent className="max-w-sm">
        <form onSubmit={submit} className="space-y-4">
          <DialogHeader>
            <DialogTitle>Confirm it is you</DialogTitle>
            <DialogDescription>
              Enter the six digit code from your authenticator app to record this decision.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-2">
            <Label htmlFor="step-up-code">Code</Label>
            <Input
              id="step-up-code"
              value={code}
              onChange={(event) => setCode(event.target.value.replace(/\D/g, "").slice(0, 6))}
              inputMode="numeric"
              autoComplete="one-time-code"
              autoFocus
            />
            {error && (
              <p role="alert" className="text-sm text-destructive">
                {error}
              </p>
            )}
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              disabled={checking}
              onClick={() => finish(false)}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={checking || code.length !== 6}>
              {checking ? "Checking" : "Continue"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
