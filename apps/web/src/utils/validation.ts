/**
 * Misma regla que `apps/api/src/utils/auth.utils.ts` (mantener alineado).
 */
export const validarPasswordComplejidad = (password: string): boolean => {
  const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{6,}$/;
  return regex.test(password);
};

export const emailEsValido = (value: string): boolean =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

/** Texto alineado con respuestas de la API de registro / usuarios */
export const MENSAJE_REQUISITOS_CONTRASEÑA =
  'La contraseña debe tener al menos 6 caracteres, una mayúscula, una minúscula, un número y un símbolo.';
