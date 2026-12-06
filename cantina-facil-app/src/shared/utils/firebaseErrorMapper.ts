import type { AuthErrorContext, AuthErrorDescriptor } from "../../domain/types.ts";

const LOGIN_ERROR_MAP: Record<string, AuthErrorDescriptor> = {
  "auth/user-disabled": {
    field: null,
    isAlert: true,
    alertTitle: "Usuário desativado",
    message: "Entre em contato com o suporte.",
  },
  "auth/network-request-failed": {
    field: null,
    isAlert: true,
    alertTitle: "Erro de rede",
    message: "Verifique sua conexão.",
  },
  "auth/invalid-credential": {
    field: "form",
    isAlert: false,
    message: "E-mail ou senha incorreta.",
  },
  "auth/invalid-email": {
    field: "form",
    isAlert: false,
    message: "E-mail inválido.",
  },
};

const REGISTER_ERROR_MAP: Record<string, AuthErrorDescriptor> = {
  "auth/email-already-in-use": {
    field: "email",
    isAlert: false,
    message: "Este e-mail já está em uso.",
  },
  "auth/invalid-email": {
    field: "email",
    isAlert: false,
    message: "E-mail inválido.",
  },
  "auth/weak-password": {
    field: "password",
    isAlert: false,
    message: "Senha fraca, use pelo menos 6 caracteres.",
  },
  "auth/missing-password": {
    field: "password",
    isAlert: false,
    message: "A senha é obrigatória.",
  },
  "auth/missing-email": {
    field: "email",
    isAlert: false,
    message: "O e-mail é obrigatório.",
  },
  "auth/network-request-failed": {
    field: null,
    isAlert: true,
    alertTitle: "Falha na conexão",
    message: "Verifique sua internet.",
  },
};

const RESET_PASSWORD_ERROR_MAP: Record<string, AuthErrorDescriptor> = {
  "auth/user-not-found": {
    field: "email",
    isAlert: false,
    message: "Usuário não encontrado.",
  },
  "auth/invalid-email": {
    field: "email",
    isAlert: false,
    message: "E-mail inválido.",
  },
  "auth/missing-email": {
    field: "email",
    isAlert: false,
    message: "O e-mail é obrigatório.",
  },
  "auth/network-request-failed": {
    field: "email",
    isAlert: false,
    message: "Falha na conexão. Verifique sua internet.",
  },
};

const CONTEXT_CONFIG: Record<
  AuthErrorContext,
  { map: Record<string, AuthErrorDescriptor>; fallback: AuthErrorDescriptor }
> = {
  login: {
    map: LOGIN_ERROR_MAP,
    fallback: {
      field: "form",
      isAlert: false,
      message: "Erro ao fazer login. Tente novamente.",
    },
  },
  register: {
    map: REGISTER_ERROR_MAP,
    fallback: {
      field: null,
      isAlert: true,
      alertTitle: "Erro ao cadastrar",
      message: "Tente novamente.",
    },
  },
  resetPassword: {
    map: RESET_PASSWORD_ERROR_MAP,
    fallback: {
      field: "email",
      isAlert: false,
      message: "Erro ao enviar e-mail para redefinir senha. Tente novamente.",
    },
  },
};

/**
 * Maps a Firebase Auth error to a structured UI error descriptor.
 */
export function mapAuthError(
  error: unknown,
  context: AuthErrorContext = "login"
): AuthErrorDescriptor {
  const cfg = CONTEXT_CONFIG[context] || CONTEXT_CONFIG.login;
  const rawCode =
    typeof error === "object" && error !== null && "code" in error
      ? (error as { code?: unknown }).code
      : undefined;
  const code = typeof rawCode === "string" ? rawCode : "";
  const mapped = (code && cfg.map[code]) || cfg.fallback;
  return { ...mapped };
}
