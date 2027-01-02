import type { Application } from "./types";
import { Pill } from "./ui";

/** True when somebody or something has put a risk on the record. */
export function hasRisk(application: Pick<Application, "riskScore" | "riskFlags">): boolean {
  return application.riskScore > 0 || application.riskFlags.length > 0;
}

/** The risk score, only once there is one. Zero with no flags means nobody has screened it. */
export function RiskPill({ application }: { application: Application }) {
  if (!hasRisk(application)) return null;
  const { riskScore } = application;
  return (
    <Pill tone={riskScore > 50 ? "danger" : riskScore > 25 ? "warning" : "info"}>
      risk score {riskScore}
    </Pill>
  );
}
