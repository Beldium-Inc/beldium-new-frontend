import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { CheckCircle2, MailWarning } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { z } from "zod";

import { AuthLayout } from "@/components/auth-layout";
import { Button } from "@/components/ui/button";
import { ApiError } from "@/lib/api/errors";
import { acceptInvitation } from "@/lib/api/organisations";
import { useAuth } from "@/lib/auth";

const title = "Accept your invitation - Beldium Logistics Hub";
const description =
  "Accept an invitation to join a logistics organisation on the Beldium Logistics Hub.";

// Invitation emails for logistics organisations link here with the token in
// the address, so the invited person lands in the Logistics Hub and not the
// compliance portal.
export const Route = createFileRoute("/invitation")({
  ssr: false,
  validateSearch: z.object({ token: z.string().optional() }),
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: InvitationPage,
});

type State = { kind: "accepting" } | { kind: "accepted" } | { kind: "failed"; message: string };

function failureMessage(cause: unknown, email: string | undefined) {
  if (cause instanceof ApiError) {
    if (cause.status === 403) {
      return `This invitation was sent to a different email address than the one you are signed in with${
        email ? ` (${email})` : ""
      }. Sign out and sign in with the invited address.`;
    }
    if (cause.code === "invitation_not_found" || cause.code === "invitation_invalid") {
      return "This invitation link has expired, was already used, or was withdrawn. Ask your organisation to send a new one.";
    }
    return cause.message;
  }
  return "We could not accept the invitation. Try again.";
}

function InvitationPage() {
  const { token } = Route.useSearch();
  const { status, user } = useAuth();

  if (!token) {
    return (
      <AuthLayout title="Invitation link incomplete" subtitle="This link is missing its code.">
        <p className="text-sm text-muted-foreground">
          Open the link straight from your invitation email, or ask your organisation to send a new
          invitation.
        </p>
      </AuthLayout>
    );
  }

  if (status === "loading") {
    return <div className="p-10 text-sm text-muted-foreground">Loading…</div>;
  }

  if (status === "unauthenticated" || !user) {
    return (
      <AuthLayout
        title="You have been invited to a logistics organisation"
        subtitle="Sign in or create an account with the email address the invitation was sent to."
      >
        <p className="text-sm text-muted-foreground">
          Once you are signed in, you come back here and the invitation is accepted.
        </p>
        <div className="mt-5 grid gap-2">
          <Button asChild>
            <Link to="/auth" search={{ invitation: token }}>
              Sign in
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/signup">Create an account</Link>
          </Button>
        </div>
        <p className="mt-4 text-xs text-muted-foreground">
          New to Beldium? After you create and verify your account, open the invitation link from
          your email again.
        </p>
      </AuthLayout>
    );
  }

  return <AcceptInvitation token={token} email={user.email} />;
}

function AcceptInvitation({ token, email }: { token: string; email?: string }) {
  const navigate = useNavigate();
  const [state, setState] = useState<State>({ kind: "accepting" });
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    acceptInvitation(token, "logistics")
      .then(() => setState({ kind: "accepted" }))
      .catch((cause: unknown) =>
        setState({ kind: "failed", message: failureMessage(cause, email) }),
      );
  }, [token, email]);

  if (state.kind === "accepting") {
    return (
      <AuthLayout title="Accepting your invitation" subtitle="This takes a moment.">
        <p className="text-sm text-muted-foreground">Joining the organisation…</p>
      </AuthLayout>
    );
  }

  if (state.kind === "accepted") {
    return (
      <AuthLayout title="You have joined the organisation" subtitle="Your access is ready.">
        <div className="flex items-start gap-3 text-sm">
          <CheckCircle2 className="mt-0.5 h-5 w-5 text-emerald-600" />
          <p>You can now work in the organisation's Logistics Hub workspace.</p>
        </div>
        <Button className="mt-5 w-full" onClick={() => navigate({ to: "/portal" })}>
          Go to your workspace
        </Button>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout title="We could not accept this invitation">
      <div className="flex items-start gap-3 text-sm">
        <MailWarning className="mt-0.5 h-5 w-5 text-amber-600" />
        <p>{state.message}</p>
      </div>
      <Button asChild variant="outline" className="mt-5 w-full">
        <Link to="/portal">Go to your workspace</Link>
      </Button>
    </AuthLayout>
  );
}
