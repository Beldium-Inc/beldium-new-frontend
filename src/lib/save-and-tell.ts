/**
 * Run one save and report what really happened. `saved` is called only after
 * the server has accepted the change; `failed` gets the server's own reason.
 * A screen must never say "sent", "saved" or "approved" before this resolves.
 */
export async function saveAndTell(
  work: () => Promise<unknown>,
  tell: { saved: () => void; failed: (reason: string) => void },
): Promise<boolean> {
  try {
    await work();
  } catch (error) {
    tell.failed(
      error instanceof Error && error.message ? error.message : "Please try again in a moment.",
    );
    return false;
  }
  tell.saved();
  return true;
}
