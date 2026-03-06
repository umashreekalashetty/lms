import { Router } from 'express';
import { SubjectsController } from './subjects.controller';
import { authenticate } from '../../middleware/auth.middleware';

const router = Router();
const subjectsController = new SubjectsController();

// Public routes
router.get('/', (req, res) => subjectsController.getAll(req, res));
router.get('/:subjectId', (req, res) => subjectsController.getById(req, res));

// Protected route - requires authentication for tree with progress
router.get('/:subjectId/tree', authenticate, (req, res) => subjectsController.getTree(req, res as any));

export default router;
