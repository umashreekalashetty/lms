import { Response } from 'express';
import { VideosService } from './videos.service';
import { AuthRequest } from '../../middleware/auth.middleware';

export class VideosController {
  private videosService: VideosService;

  constructor() {
    this.videosService = new VideosService();
  }

  async getVideo(req: AuthRequest, res: Response): Promise<void> {
    try {
      const { videoId } = req.params;
      const userId = req.user!.userId;

      const video = await this.videosService.getVideoWithLockStatus(parseInt(videoId), userId);

      res.status(200).json({
        success: true,
        data: video,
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

  async getFirstVideo(req: AuthRequest, res: Response): Promise<void> {
    try {
      const { subjectId } = req.params;
      
      const video = await this.videosService.getFirstVideo(parseInt(subjectId));

      res.status(200).json({
        success: true,
        data: video,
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
