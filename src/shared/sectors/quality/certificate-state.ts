import type { Certificate } from "./types";

/** What the page may say about a certificate. The server works out the status. */
export function certificateState(cert: Pick<Certificate, "displayStatus" | "isSimulation">): {
  valid: boolean;
  title: string;
  text: string;
} {
  if (cert.isSimulation) {
    return {
      valid: false,
      title: "Simulation, not valid",
      text: "The batch, the company and the results behind this certificate are made up. Do not rely on it for anything.",
    };
  }
  switch (cert.displayStatus) {
    case "valid":
      return {
        valid: true,
        title: "This certificate is valid",
        text: "It is active and has not reached its expiry date. Anyone can check it on the public page.",
      };
    case "revoked":
      return {
        valid: false,
        title: "This certificate has been revoked",
        text: "Do not rely on it to accept material.",
      };
    case "expired":
      return {
        valid: false,
        title: "This certificate has expired",
        text: "Its expiry date has passed. Do not rely on it to accept material.",
      };
    case "legacy_not_verified":
      return {
        valid: false,
        title: "Old record, not verified",
        text: "It was carried over from the old system and is not a Beldium verification certificate.",
      };
    default:
      return {
        valid: false,
        title: "Not verified",
        text: "This record is not an active certificate. Do not rely on it to accept material.",
      };
  }
}
