import { Router } from 'express';
import { UsuariosController } from '../controllers/usuarios.controller';
import { AuthController } from '../controllers/auth.controller';
import { checkRol, ROLES } from '../services/auth.middleware';

const router = Router();

// --- Public auth routes ---
router.post('/login', AuthController.login);
router.post('/register', AuthController.register);
router.post('/forgot-password', AuthController.forgotPassword);

// --- User management (Admin only) ---

router.get('/', checkRol([ROLES.ADMIN]), UsuariosController.getAll);
router.get('/:id', checkRol([ROLES.ADMIN]), UsuariosController.getById);
router.post('/', checkRol([ROLES.ADMIN]), UsuariosController.create);
router.patch('/:id', checkRol([ROLES.ADMIN]), UsuariosController.update);


router.delete('/:id', checkRol([ROLES.ADMIN]), UsuariosController.delete);

export default router;