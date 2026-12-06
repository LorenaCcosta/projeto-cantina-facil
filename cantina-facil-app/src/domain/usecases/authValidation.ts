import type {
  PasswordResetValidationResult,
  RegistrationErrors,
  RegistrationInput,
  RegistrationValidationResult,
} from "../types.ts";

/**
 * Validates registration form fields before calling the auth repository.
 */
export function validateRegistration({
  name = "",
  email = "",
  password = "",
  confirmPassword = "",
  acceptedTerms = false,
}: RegistrationInput): RegistrationValidationResult {
  const errors: RegistrationErrors = {
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    terms: "",
  };

  if (!String(name).trim()) {
    errors.name = "O nome é obrigatório.";
  }

  if (!String(email).trim()) {
    errors.email = "O e-mail é obrigatório.";
  }

  if (password !== confirmPassword) {
    errors.confirmPassword = "As senhas não coincidem.";
  }

  if (!acceptedTerms) {
    errors.terms = "Você deve aceitar os termos.";
  }

  const isValid = Object.values(errors).every((msg) => !msg);
  return { isValid, errors };
}

/**
 * Validates password reset email input.
 */
export function validatePasswordReset(email = ""): PasswordResetValidationResult {
  if (!String(email).trim()) {
    return { isValid: false, error: "Por favor, insira um e-mail." };
  }
  return { isValid: true, error: "" };
}
