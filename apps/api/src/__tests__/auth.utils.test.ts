import crypto from 'crypto';
import { validarPasswordComplejidad, generarPasswordAleatoria } from '../utils/auth.utils';

describe('auth.utils', () => {
  describe('validarPasswordComplejidad (password rules)', () => {
    it('should validate strong passwords', () => {
      expect(validarPasswordComplejidad('Password1!')).toBe(true);
      expect(validarPasswordComplejidad('Test1234@')).toBe(true);
      expect(validarPasswordComplejidad('SecureP@1')).toBe(true);
      expect(validarPasswordComplejidad('aPassword1!')).toBe(true);
    });

    it('should reject passwords without uppercase', () => {
      expect(validarPasswordComplejidad('password1!')).toBe(false);
    });

    it('should reject passwords without lowercase', () => {
      expect(validarPasswordComplejidad('PASSWORD1!')).toBe(false);
    });

    it('should reject passwords without digits', () => {
      expect(validarPasswordComplejidad('Password!@')).toBe(false);
    });

    it('should reject passwords without symbols', () => {
      expect(validarPasswordComplejidad('Password123')).toBe(false);
    });

    it('should reject passwords shorter than 6 characters', () => {
      expect(validarPasswordComplejidad('Pa1!')).toBe(false);
    });

    it('should accept passwords meeting all requirements', () => {
      expect(validarPasswordComplejidad('MyP@ss123')).toBe(true);
    });

    it('should reject trailing newline (end anchor)', () => {
      expect(validarPasswordComplejidad('Valid1!\n')).toBe(false);
    });

    it('should reject junk before password (start anchor)', () => {
      expect(validarPasswordComplejidad('\nValid1!')).toBe(false);
    });
  });

  describe('generarPasswordAleatoria (random password)', () => {
    it('should generate a string', () => {
      const password = generarPasswordAleatoria();
      expect(typeof password).toBe('string');
    });

    it('should generate fixed-length string meeting complexity policy', () => {
      const password = generarPasswordAleatoria();
      expect(password.length).toBe(12);
      expect(validarPasswordComplejidad(password)).toBe(true);
    });

    it('should meet policy across multiple generations', () => {
      for (let i = 0; i < 30; i++) {
        expect(validarPasswordComplejidad(generarPasswordAleatoria())).toBe(true);
      }
    });

    it('should shuffle deterministically when randomInt returns fixed values', () => {
      const seq = [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0];
      let k = 0;
      const spy = jest.spyOn(crypto, 'randomInt').mockImplementation((max: number) => {
        return (seq[k++] ?? 0) % max;
      });

      const password = generarPasswordAleatoria();
      expect(password.length).toBe(12);
      expect(validarPasswordComplejidad(password)).toBe(true);

      spy.mockRestore();
    });
  });
});
