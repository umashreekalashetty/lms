import { pool } from '../../config/database';
import { Video } from '../../types';

export class VideosRepository {
  async getById(id: number): Promise<Video | null> {
    const query = `SELECT * FROM videos WHERE id = ?`;
    const [rows] = await pool.query(query, [id]);
    const videos = rows as any[];
    return videos.length > 0 ? (videos[0] as Video) : null;
  }

  async getFirstVideo(subjectId: number): Promise<Video | null> {
    const query = `
      SELECT v.*
      FROM videos v
      INNER JOIN sections s ON v.section_id = s.id
      WHERE s.subject_id = ?
      ORDER BY s.order_index ASC, v.order_index ASC
      LIMIT 1
    `;
    const [rows] = await pool.query(query, [subjectId]);
    const videos = rows as any[];
    return videos.length > 0 ? (videos[0] as Video) : null;
  }

  async getVideoWithProgress(videoId: number, userId: number): Promise<{
    video: Video;
    is_completed: boolean;
    last_position_seconds: number;
  } | null> {
    const query = `
      SELECT 
        v.*,
        COALESCE(vp.is_completed, FALSE) as is_completed,
        COALESCE(vp.last_position_seconds, 0) as last_position_seconds
      FROM videos v
      LEFT JOIN video_progress vp ON v.id = vp.video_id AND vp.user_id = ?
      WHERE v.id = ?
    `;
    const [rows] = await pool.query(query, [userId, videoId]);
    const results = rows as any[];
    
    if (results.length === 0) return null;
    
    return {
      video: results[0] as Video,
      is_completed: results[0].is_completed === true,
      last_position_seconds: results[0].last_position_seconds || 0,
    };
  }

  async getVideoSubject(videoId: number): Promise<number | null> {
    const query = `
      SELECT s.subject_id
      FROM videos v
      INNER JOIN sections s ON v.section_id = s.id
      WHERE v.id = ?
    `;
    const [rows] = await pool.query(query, [videoId]);
    const results = rows as any[];
    
    if (results.length === 0) return null;
    return results[0].subject_id;
  }
}
