import { expect, test } from "bun:test";

import {
  INDEPENDENT_REVIEWER,
  withIndependentOption,
} from "../../src/lib/onboarding/independent-option";
import type { OnboardingOption } from "../../src/lib/onboarding/options";

const register: OnboardingOption = {
  key: "register",
  kind: "register",
  label: "Register a laboratory",
  description: "",
  role: "compliance-org",
};
const join: OnboardingOption = { ...register, key: "join", role: "compliance-officer" };
const individual: OnboardingOption = {
  ...register,
  key: "independent",
  label: "Independent quality professional",
  role: "independent",
};

test("the individual option follows the company one", () => {
  const keys = withIndependentOption([register, join, individual]).map((o) => o.key);
  expect(keys).toEqual(["register", "independent", "join"]);
});

test("applications stay shut until the server says they are open", () => {
  const find = (options: OnboardingOption[]) => options.find((o) => o.role === "independent");
  expect(find(withIndependentOption([register, individual]))?.accepting_applications).toBe(false);
  expect(
    find(withIndependentOption([register, { ...individual, accepting_applications: true }]))
      ?.accepting_applications,
  ).toBe(true);
});

test("an option the server does not offer is not added", () => {
  expect(withIndependentOption([register, join])).toEqual([register, join]);
});

test("the compliance site words the option for reviewers and keeps it shut too", () => {
  const option = withIndependentOption([register, join, individual], INDEPENDENT_REVIEWER)[1];
  expect(option?.label).toBe(INDEPENDENT_REVIEWER.label);
  expect(option?.accepting_applications).toBe(false);
});
