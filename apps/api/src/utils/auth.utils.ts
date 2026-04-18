import crypto from 'crypto';

/**
 * Valida: Min 6 caracteres, 1 Mayúscula, 1 Minúscula, 1 Símbolo.
 */
export const validarPasswordComplejidad = (password: string): boolean => {
  const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{6,}$/;
  return regex.test(password);
};

/**
 * Genera una cadena aleatoria de 8 caracteres.
 */
export const generarPasswordAleatoria = (): string => {
  return crypto.randomBytes(4).toString('hex');
};