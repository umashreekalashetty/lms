import { Response } from 'express';
import { ProgressService } from './progress.service';
import { AuthRequest } from '../../middleware/auth.middleware';

export class ProgressController {
  private progressService: ProgressService;

  constructor() {
    this.progressService = new ProgressService();
  }

  async getVideoProgress(req: AuthRequest, res: Response): Promise<void> {
    try {
      const { videoId } = req.params;
      const userId = req.user!.userId;

      const progress = await this.progressService.getVideoProgress(userId, parseInt(videoId));

      res.status(200).json({
        success: true,
        data: progress,
      });
    } catch (error: any) {
      if (error.statusCode) {
        res.status(error.statusCode).json({
          success: false,
          error: error.message,
        });
      } else {
        throw error;
      }
    }
  }

  async updateVideoProgress(req: AuthRequest, res: Response): Promise<void> {
    try {
      const { videoId } = req.params;
      const { last_position_seconds } = req.body;
      const userId = req.user!.userId;

      if (typeof last_position_seconds !== 'number') {
        res.status(400).json({
          success: false,
          error: 'last_position_seconds must be a number',
        });
        return;
      }

      await this.progressService.updateVideoProgress(
        userId,
        parseInt(videoId),
        last_position_seconds
      );

      res.status(200).json({
        success: true,
        message: 'Progress updated',
      });
    } catch (error: any) {
      if (error.statusCode) {
        res.status(error.statusCode).json({
          success: false,
          error: error.message,
        });
      } else {
        throw error;
      }
    }
  }

  async getSubjectProgress(req: AuthRequest, res: Response): Promise<void> {
    try {
      const { subjectId } = req.params;
      const userId = req.user!.userId;

      const progress = await this.progressService.getSubjectProgress(userId, parseInt(subjectId));

      res.status(200).json({
        success: true,
        data: progress,
      });
    } catch (error: any) {
      if (error.statusCode) {
        res.status(error.statusCode).json({
          success: false,
          error: error.message,
        });
      } else {
        throw error;
      }
    }
  }
}
