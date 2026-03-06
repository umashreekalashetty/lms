import { Request, Response } from 'express';
import { SubjectsService } from './subjects.service';
import { AuthRequest } from '../../middleware/auth.middleware';

export class SubjectsController {
  private subjectsService: SubjectsService;

  constructor() {
    this.subjectsService = new SubjectsService();
  }

  async getAll(_req: Request, res: Response): Promise<void> {
    try {
      const subjects = await this.subjectsService.getAllPublished();

      res.status(200).json({
        success: true,
        data: subjects,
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

  async getById(req: Request, res: Response): Promise<void> {
    try {
      const { subjectId } = req.params;
      const subject = await this.subjectsService.getById(parseInt(subjectId));

      res.status(200).json({
        success: true,
        data: subject,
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

  async getTree(req: AuthRequest, res: Response): Promise<void> {
    try {
      const { subjectId } = req.params;
      const userId = req.user?.userId;

      const tree = await this.subjectsService.getSubjectTree(parseInt(subjectId), userId);

      res.status(200).json({
        success: true,
        data: tree,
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
