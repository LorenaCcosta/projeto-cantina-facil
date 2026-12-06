import test from "node:test";
import assert from "node:assert/strict";
import { mapAuthError } from "../src/shared/utils/firebaseErrorMapper.ts";

test("mapAuthError maps login errors correctly", () => {
  const invalidCred = mapAuthError({ code: "auth/invalid-credential" }, "login");
  assert.equal(invalidCred.isAlert, false);
  assert.equal(invalidCred.field, "form");
  assert.equal(invalidCred.message, "E-mail ou senha incorreta.");

  const disabled = mapAuthError({ code: "auth/user-disabled" }, "login");
  assert.equal(disabled.isAlert, true);
  assert.equal(disabled.alertTitle, "Usuário desativado");
});

test("mapAuthError maps register and resetPassword errors with fallbacks", () => {
  const weakPwd = mapAuthError({ code: "auth/weak-password" }, "register");
  assert.equal(weakPwd.field, "password");

  const notFound = mapAuthError({ code: "auth/user-not-found" }, "resetPassword");
  assert.equal(notFound.field, "email");

  const fallback = mapAuthError({ code: "auth/unknown" }, "register");
  assert.equal(fallback.isAlert, true);
  assert.equal(fallback.alertTitle, "Erro ao cadastrar");
});
