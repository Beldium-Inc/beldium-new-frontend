import type { OnboardingOption } from "./options";

/** One person who samples or inspects for themselves, with no company behind them. */
export const INDEPENDENT_QUALITY: OnboardingOption = {
  key: "independent",
  kind: "register",
  label: "Register as an independent sampler or inspector",
  description:
    "You work for yourself, not for a company. You don't need a CAC number, an organisation type or any laboratory details.",
  role: "independent",
  note: "Individual",
};

/** One person who reviews a sector's applicants, with no compliance firm behind them. */
export const INDEPENDENT_REVIEWER: OnboardingOption = {
  key: "independent",
  kind: "register",
  label: "Register as an independent compliance professional",
  description:
    "You review applicants for yourself, not for a compliance firm. You don't need a CAC number or a join code.",
  role: "independent",
  note: "Individual",
};

/**
 * The individual option in this site's own words, placed straight after the
 * company one so a person does not start the company form by mistake. The
 * server still decides whether the option is offered and whether applications
 * are open.
 */
export function withIndependentOption(
  options: OnboardingOption[],
  wording: OnboardingOption = INDEPENDENT_QUALITY,
): OnboardingOption[] {
  const offered = options.find((o) => o.role === "independent");
  if (!offered) return options;
  const open = offered.accepting_applications === true;
  const individual: OnboardingOption = {
    ...wording,
    note: open ? "Individual" : "Individual · applications not open yet",
    accepting_applications: open,
  };
  const others = options.filter((o) => o !== offered);
  const after = others.findIndex((o) => o.key === "register") + 1;
  return [...others.slice(0, after), individual, ...others.slice(after)];
}
