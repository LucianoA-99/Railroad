import { Router } from 'express';
import { UsuariosController } from '../controllers/usuarios.controller';
import { AuthController } from '../controllers/auth.controller';
import { checkRol, ROLES } from '../services/auth.middleware';

const router = Router();

// --- RUTAS PÚBLICAS (AUTENTICACIÓN) ---
router.post('/login', AuthController.login);
router.post('/register', AuthController.register);
router.post('/forgot-password', AuthController.forgotPassword);

// --- RUTAS DE GESTIÓN DE USUARIOS (SOLO ADMIN) ---

router.get('/', checkRol([ROLES.ADMIN]), UsuariosController.getAll);
router.get('/:id', checkRol([ROLES.ADMIN]), UsuariosController.getById);
router.post('/', checkRol([ROLES.ADMIN]), UsuariosController.create);
router.patch('/:id', checkRol([ROLES.ADMIN]), UsuariosController.update);

// Nota: El controlador implementa un borrado lógico (pone activo: false)
router.delete('/:id', checkRol([ROLES.ADMIN]), UsuariosController.delete);

export default router;