import crypto from 'crypto';

/**
 * Valida: Min 6 caracteres, 1 Mayúscula, 1 Minúscula, 1 Símbolo.
 */
export const validarPasswordComplejidad = (password: string): boolean => {
  const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{6,}$/;
  return regex.test(password);
};

/** Misma lista de símbolos que acepta `validarPasswordComplejidad` (clase `[...]` del regex). */
const PASSWORD_SYMBOLS = '!@#$%^&*()_+-=[]{};\':"\\|,.<>/?';

const LOWERCASE = 'abcdefghijklmnopqrstuvwxyz';
const UPPERCASE = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const DIGITS = '0123456789';

function pickChar(pool: string): string {
  return pool[crypto.randomInt(pool.length)]!;
}

function shuffleInPlace(chars: string[]): void {
  for (let i = chars.length - 1; i > 0; i--) {
    const j = crypto.randomInt(i + 1);
    [chars[i], chars[j]] = [chars[j]!, chars[i]!];
  }
}

/**
 * Contraseña aleatoria que siempre cumple `validarPasswordComplejidad` (p. ej. olvido de contraseña).
 */
export const generarPasswordAleatoria = (): string => {
  const length = 12;
  const parts: string[] = [
    pickChar(LOWERCASE),
    pickChar(UPPERCASE),
    pickChar(DIGITS),
    pickChar(PASSWORD_SYMBOLS),
  ];
  const all = LOWERCASE + UPPERCASE + DIGITS + PASSWORD_SYMBOLS;
  while (parts.length < length) {
    parts.push(pickChar(all));
  }
  shuffleInPlace(parts);
  return parts.join('');
};