import { ProgressRepository } from './progress.repository';
import { VideosRepository } from '../videos/videos.repository';
import { BadRequestError } from '../../middleware/error.middleware';

export class ProgressService {
  private progressRepository: ProgressRepository;
  private videosRepository: VideosRepository;

  constructor() {
    this.progressRepository = new ProgressRepository();
    this.videosRepository = new VideosRepository();
  }

  async getVideoProgress(userId: number, videoId: number) {
    const progress = await this.progressRepository.getVideoProgress(userId, videoId);
    return progress || {
      user_id: userId,
      video_id: videoId,
      last_position_seconds: 0,
      is_completed: false,
    };
  }

  async updateVideoProgress(
    userId: number,
    videoId: number,
    position: number
  ) {
    if (position < 0) {
      throw new BadRequestError('Position cannot be negative');
    }

    // Get video duration
    const video = await this.videosRepository.getById(videoId);
    if (!video) {
      throw new BadRequestError('Video not found');
    }

    // Upsert progress
    await this.progressRepository.upsertVideoProgress(
      userId,
      videoId,
      position,
      video.duration_seconds
    );
  }

  async getSubjectProgress(userId: number, subjectId: number) {
    const progress = await this.progressRepository.getUserSubjectProgress(userId, subjectId);
    
    const totalVideos = progress.length;
    const completedVideos = progress.filter(p => p.is_completed).length;
    const totalTimeSeconds = progress.reduce((sum, p) => sum + (p.last_position_seconds || 0), 0);
    const totalDurationSeconds = progress.reduce((sum, p) => sum + (p.duration_seconds || 0), 0);

    return {
      total_videos: totalVideos,
      completed_videos: completedVideos,
      completion_percentage: totalVideos > 0 ? Math.round((completedVideos / totalVideos) * 100) : 0,
      total_time_watched_seconds: totalTimeSeconds,
      total_duration_seconds: totalDurationSeconds,
      videos: progress,
    };
  }
}
