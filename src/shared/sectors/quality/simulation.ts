/** The prefix a simulation certificate number carries. */
export const SIMULATION_CERTIFICATE_PREFIX = "SIM-";

/** True only when the server marks the record. A record with no mark is real. */
export function isSimulation(record: { is_simulation?: boolean } | null | undefined): boolean {
  return record?.is_simulation === true;
}

/**
 * A simulation certificate must never pass for a real one, so any one sign is
 * enough: the mark, the number prefix, or the server's own answer.
 */
export function isSimulationCertificate(
  certificate:
    | { is_simulation?: boolean; reference: string; verification?: string | undefined }
    | null
    | undefined,
): boolean {
  if (!certificate) return false;
  return (
    isSimulation(certificate) ||
    certificate.reference.startsWith(SIMULATION_CERTIFICATE_PREFIX) ||
    (certificate.verification ?? "").toLowerCase().startsWith("simulation")
  );
}

/** Counts leave simulation records out. */
export function realOnly<T extends { isSimulation: boolean }>(rows: T[]): T[] {
  return rows.filter((row) => !row.isSimulation);
}
