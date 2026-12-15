import { expect, it } from "vitest";
import { creditsToRupees } from "../data/credits";
import {
  validateLogin,
  validatePost,
  validateSignup,
} from "../utils/validation";

it("requires a college email for login", () => {
  expect(
    validateLogin({ email: "aman@mail.edu.in", password: "Skill123" }),
  ).toEqual({});
  expect(
    validateLogin({ email: "aman@example.com", password: "Skill123" }).email,
  ).toBeDefined();
});

it("requires a number in a new password", () => {
  const account = { name: "Aman Verma", email: "aman@mail.edu.in" };

  expect(
    validateSignup({ ...account, password: "letters", confirm: "letters" })
      .password,
  ).toBe("Password needs at least one letter and one number.");
  expect(
    validateSignup({ ...account, password: "Skill123", confirm: "Skill123" }),
  ).toEqual({});
});

it("requires a post description of at least ten characters", () => {
  expect(validatePost({ text: "short" }).text).toBeDefined();
  expect(validatePost({ text: "Help with React forms" })).toEqual({});
});

it("converts 50 credits to 25 rupees", () => {
  expect(creditsToRupees(50)).toBe(25);
});
