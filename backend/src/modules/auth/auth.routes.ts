import { Router } from 'express';
import { AuthController } from './auth.controller';
import { authenticate } from '../../middleware/auth.middleware';
import { validateRequest } from '../../middleware/validation.middleware';
import { z } from 'zod';

const router = Router();
const authController = new AuthController();

// Validation schemas
const registerSchema = z.object({
  body: z.object({
    email: z.string().email('Invalid email address'),
    password: z.string().min(6, 'Password must be at least 6 characters'),
    name: z.string().min(1, 'Name is required'),
  }),
});

const loginSchema = z.object({
  body: z.object({
    email: z.string().email('Invalid email address'),
    password: z.string().min(1, 'Password is required'),
  }),
});

const refreshSchema = z.object({
  params: z.object({
    userId: z.string(),
  }),
  body: z.object({
    refreshToken: z.string().min(1, 'Refresh token is required'),
  }),
});

// Routes
router.post('/register', validateRequest(registerSchema), (req, res) => authController.register(req, res));
router.post('/login', validateRequest(loginSchema), (req, res) => authController.login(req, res));
router.post('/:userId/refresh', validateRequest(refreshSchema), (req, res) => authController.refresh(req, res));
router.post('/logout', authenticate, (req, res) => authController.logout(req, res));
router.post('/logout-all', authenticate, (req, res) => authController.logoutAll(req, res));

export default router;
