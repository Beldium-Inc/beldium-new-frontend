import type * as React from "react";

import { Field } from "./ui";

/** Joins only the parts that were given, so a missing one leaves no stray comma. */
export function joinGiven(parts: (string | null | undefined)[], separator = ", "): string {
  return parts.filter(Boolean).join(separator);
}

/** The fields that have a value. A field the record doesn't hold is left out. */
export function GivenFields({
  rows,
  className,
}: {
  rows: [label: string, value: string | null | undefined][];
  className?: string;
}): React.ReactNode {
  const given = rows.filter(([, value]) => value?.trim());
  if (given.length === 0) {
    return <p className="px-6 py-5 text-sm text-muted-foreground">Nothing was given here.</p>;
  }
  return (
    <dl className={className ?? "grid gap-5 px-6 py-5 sm:grid-cols-2 lg:grid-cols-3"}>
      {given.map(([label, value]) => (
        <Field key={label} label={label} value={value} />
      ))}
    </dl>
  );
}
