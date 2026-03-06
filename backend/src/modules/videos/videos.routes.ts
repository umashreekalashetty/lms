import { Router } from 'express';
import { VideosController } from './videos.controller';
import { authenticate } from '../../middleware/auth.middleware';

const router = Router();
const videosController = new VideosController();

// All video routes require authentication
router.get('/:videoId', authenticate, (req, res) => videosController.getVideo(req, res as any));
router.get('/subjects/:subjectId/first-video', authenticate, (req, res) => videosController.getFirstVideo(req, res as any));

export default router;
