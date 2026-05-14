/**
 * Same rule as `apps/api/src/utils/auth.utils.ts` (keep aligned).
 */
export const passwordMeetsComplexityRules = (password: string): boolean => {
  const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{6,}$/;
  return regex.test(password);
};

export const isValidEmail = (value: string): boolean =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

/** Copy aligned with registration / users API responses */
export const PASSWORD_COMPLEXITY_HINT =
  'Password must be at least 6 characters with upper and lower case, a digit, and a symbol.';
