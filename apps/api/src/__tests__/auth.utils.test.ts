import crypto from 'crypto';
import { validarPasswordComplejidad, generarPasswordAleatoria } from '../utils/auth.utils';

describe('auth.utils', () => {
  describe('validarPasswordComplejidad', () => {
    it('debería validar contraseñas seguras', () => {
      expect(validarPasswordComplejidad('Password1!')).toBe(true);
      expect(validarPasswordComplejidad('Test1234@')).toBe(true);
      expect(validarPasswordComplejidad('SecureP@1')).toBe(true);
      expect(validarPasswordComplejidad('aPassword1!')).toBe(true);
    });

    it('debería rechazar contraseñas sin mayúsculas', () => {
      expect(validarPasswordComplejidad('password1!')).toBe(false);
    });

    it('debería rechazar contraseñas sin minúsculas', () => {
      expect(validarPasswordComplejidad('PASSWORD1!')).toBe(false);
    });

    it('debería rechazar contraseñas sin números', () => {
      expect(validarPasswordComplejidad('Password!@')).toBe(false);
    });

    it('debería rechazar contraseñas sin símbolos', () => {
      expect(validarPasswordComplejidad('Password123')).toBe(false);
    });

    it('debería rechazar contraseñas menores a 6 caracteres', () => {
      expect(validarPasswordComplejidad('Pa1!')).toBe(false);
    });

    it('debería aceptar contraseñas con todos los requisitos', () => {
      expect(validarPasswordComplejidad('MyP@ss123')).toBe(true);
    });

    it('debería rechazar salto de línea al final (ancla $)', () => {
      expect(validarPasswordComplejidad('Valid1!\n')).toBe(false);
    });

    it('debería rechazar basura antes de la contraseña (ancla ^)', () => {
      expect(validarPasswordComplejidad('\nValid1!')).toBe(false);
    });
  });

  describe('generarPasswordAleatoria', () => {
    it('debería generar un string', () => {
      const password = generarPasswordAleatoria();
      expect(typeof password).toBe('string');
    });

    it('debería generar una cadena de longitud fija y cumplir la política de complejidad', () => {
      const password = generarPasswordAleatoria();
      expect(password.length).toBe(12);
      expect(validarPasswordComplejidad(password)).toBe(true);
    });

    it('debería cumplir la política en múltiples generaciones', () => {
      for (let i = 0; i < 30; i++) {
        expect(validarPasswordComplejidad(generarPasswordAleatoria())).toBe(true);
      }
    });

    it('debería barajar de forma determinista si randomInt devuelve valores fijos', () => {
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
