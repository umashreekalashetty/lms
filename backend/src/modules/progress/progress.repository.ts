import { pool } from '../../config/database';

export class ProgressRepository {
  async getVideoProgress(userId: number, videoId: number) {
    const query = `
      SELECT * FROM video_progress
      WHERE user_id = ? AND video_id = ?
    `;
    const [rows] = await pool.query(query, [userId, videoId]);
    const results = rows as any[];
    
    if (results.length === 0) return null;
    return results[0];
  }

  async upsertVideoProgress(
    userId: number,
    videoId: number,
    position: number,
    duration?: number | null
  ) {
    // Cap position to duration if provided
    const cappedPosition = duration && position > duration ? duration : position;
    const isCompleted = duration ? cappedPosition >= duration : false;
    
    const query = `
      INSERT INTO video_progress (user_id, video_id, last_position_seconds, is_completed, completed_at)
      VALUES (?, ?, ?, ?, ?)
      ON DUPLICATE KEY UPDATE
        last_position_seconds = VALUES(last_position_seconds),
        is_completed = VALUES(is_completed),
        completed_at = IF(VALUES(is_completed) = TRUE, CURRENT_TIMESTAMP, completed_at),
        updated_at = CURRENT_TIMESTAMP
    `;
    
    const completedAt = isCompleted ? new Date() : null;
    
    await pool.query(query, [userId, videoId, cappedPosition, isCompleted, completedAt]);
  }

  async getUserSubjectProgress(userId: number, subjectId: number) {
    const query = `
      SELECT 
        v.id as video_id,
        v.title as video_title,
        vp.is_completed,
        vp.last_position_seconds,
        v.duration_seconds
      FROM videos v
      INNER JOIN sections s ON v.section_id = s.id
      LEFT JOIN video_progress vp ON v.id = vp.video_id AND vp.user_id = ?
      WHERE s.subject_id = ?
      ORDER BY s.order_index ASC, v.order_index ASC
    `;
    
    const [rows] = await pool.query(query, [userId, subjectId]);
    return rows as any[];
  }

  async markAsCompleted(userId: number, videoId: number) {
    const query = `
      UPDATE video_progress
      SET 
        is_completed = TRUE,
        completed_at = CURRENT_TIMESTAMP,
        last_position_seconds = COALESCE(duration_seconds, last_position_seconds)
      WHERE user_id = ? AND video_id = ?
    `;
    
    await pool.query(query, [userId, videoId]);
  }
}
