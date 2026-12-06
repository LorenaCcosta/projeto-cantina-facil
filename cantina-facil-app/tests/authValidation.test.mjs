import test from "node:test";
import assert from "node:assert/strict";
import {
  validatePasswordReset,
  validateRegistration,
} from "../src/domain/usecases/authValidation.ts";

test("validateRegistration catches missing fields, mismatched passwords, and terms", () => {
  const invalid = validateRegistration({
    name: " ",
    email: "",
    password: "123",
    confirmPassword: "456",
    acceptedTerms: false,
  });

  assert.equal(invalid.isValid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.confirmPassword);
  assert.ok(invalid.errors.terms);

  const valid = validateRegistration({
    name: "Ana",
    email: "ana@example.com",
    password: "secret",
    confirmPassword: "secret",
    acceptedTerms: true,
  });

  assert.equal(valid.isValid, true);
});

test("validatePasswordReset validates non-empty email", () => {
  assert.equal(validatePasswordReset("   ").isValid, false);
  assert.equal(validatePasswordReset("ana@example.com").isValid, true);
});
