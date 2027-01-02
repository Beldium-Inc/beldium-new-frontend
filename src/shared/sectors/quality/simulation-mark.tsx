import { FlaskConical } from "lucide-react";

import { cn } from "@/lib/utils";
import { Pill } from "./ui";

/** Sits beside the reference of any record that belongs to a simulation. */
export function SimulationPill({ className }: { className?: string | undefined }) {
  return (
    <Pill tone="danger" className={cn("font-semibold tracking-wider", className)}>
      <FlaskConical className="size-3" /> SIMULATION
    </Pill>
  );
}

/** Goes at the top of a screen that shows one simulation record. */
export function SimulationBanner({ children }: { children: React.ReactNode }) {
  return (
    <div
      role="note"
      className="mb-6 flex gap-3 rounded-xl border-2 border-dashed border-destructive/60 bg-danger-soft px-5 py-4 text-sm text-foreground"
    >
      <FlaskConical className="mt-0.5 size-5 shrink-0 text-destructive" />
      <p>
        <span className="font-semibold tracking-wider text-destructive">SIMULATION.</span>{" "}
        {children}
      </p>
    </div>
  );
}
