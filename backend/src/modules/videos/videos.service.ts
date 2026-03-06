import { VideosRepository } from './videos.repository';
import { isVideoUnlocked, getNextVideo, getPreviousVideo } from '../../utils/ordering';
import { NotFoundError, ForbiddenError } from '../../middleware/error.middleware';

export class VideosService {
  private videosRepository: VideosRepository;

  constructor() {
    this.videosRepository = new VideosRepository();
  }

  async getVideoById(videoId: number) {
    const video = await this.videosRepository.getById(videoId);
    if (!video) {
      throw new NotFoundError('Video');
    }
    return video;
  }

  async getFirstVideo(subjectId: number) {
    const video = await this.videosRepository.getFirstVideo(subjectId);
    if (!video) {
      throw new NotFoundError('No videos found for this subject');
    }
    return video;
  }

  async getVideoWithLockStatus(videoId: number, userId: number) {
    // Get video with progress
    const result = await this.videosRepository.getVideoWithProgress(videoId, userId);
    if (!result) {
      throw new NotFoundError('Video');
    }

    // Get subject ID
    const subjectId = await this.videosRepository.getVideoSubject(videoId);
    if (!subjectId) {
      throw new NotFoundError('Subject');
    }

    // Check if video is unlocked
    const unlocked = await isVideoUnlocked(videoId, userId, subjectId);
    
    if (!unlocked) {
      throw new ForbiddenError('This video is locked. Complete the previous video to unlock.');
    }

    // Get next and previous video IDs
    const [nextVideo, previousVideo] = await Promise.all([
      getNextVideo(videoId, subjectId),
      getPreviousVideo(videoId, subjectId),
    ]);

    return {
      ...result.video,
      is_completed: result.is_completed,
      last_position_seconds: result.last_position_seconds,
      next_video_id: nextVideo?.video_id || null,
      previous_video_id: previousVideo?.video_id || null,
    };
  }
}
