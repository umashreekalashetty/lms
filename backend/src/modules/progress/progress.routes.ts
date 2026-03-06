import { Router } from 'express';
import { ProgressController } from './progress.controller';
import { authenticate } from '../../middleware/auth.middleware';

const router = Router();
const progressController = new ProgressController();

// All progress routes require authentication
router.get('/videos/:videoId', authenticate, (req, res) => progressController.getVideoProgress(req, res as any));
router.post('/videos/:videoId', authenticate, (req, res) => progressController.updateVideoProgress(req, res as any));
router.get('/subjects/:subjectId', authenticate, (req, res) => progressController.getSubjectProgress(req, res as any));

export default router;
