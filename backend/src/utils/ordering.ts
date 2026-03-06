import { pool } from '../config/database';

/**
 * Get the global flattened sequence of videos for a subject
 * Videos are ordered by section.order_index, then video.order_index
 */
export async function getGlobalVideoSequence(subjectId: number): Promise<Array<{
  video_id: number;
  section_id: number;
  order_index: number;
  global_index: number;
}>> {
  const query = `
    SELECT 
      v.id as video_id,
      v.section_id,
      v.order_index,
      (@row_number := @row_number + 1) as global_index
    FROM videos v
    INNER JOIN sections s ON v.section_id = s.id
    CROSS JOIN (SELECT @row_number := 0) r
    WHERE s.subject_id = ?
    ORDER BY s.order_index ASC, v.order_index ASC
  `;

  const [rows] = await pool.query(query, [subjectId]);
  return rows as any[];
}

/**
 * Get the previous video in the global sequence
 * Returns null if this is the first video
 */
export async function getPreviousVideo(
  videoId: number,
  subjectId: number
): Promise<{ video_id: number } | null> {
  const sequence = await getGlobalVideoSequence(subjectId);
  const currentIndex = sequence.findIndex(v => v.video_id === videoId);

  if (currentIndex <= 0) {
    return null; // First video or not found
  }

  return { video_id: sequence[currentIndex - 1].video_id };
}

/**
 * Get the next video in the global sequence
 * Returns null if this is the last video
 */
export async function getNextVideo(
  videoId: number,
  subjectId: number
): Promise<{ video_id: number } | null> {
  const sequence = await getGlobalVideoSequence(subjectId);
  const currentIndex = sequence.findIndex(v => v.video_id === videoId);

  if (currentIndex === -1 || currentIndex >= sequence.length - 1) {
    return null; // Last video or not found
  }

  return { video_id: sequence[currentIndex + 1].video_id };
}

/**
 * Check if a video is unlocked based on completion of previous video
 * A video is unlocked if:
 * 1. It's the first video (no previous), OR
 * 2. The previous video is completed by the user
 */
export async function isVideoUnlocked(
  videoId: number,
  userId: number,
  subjectId: number
): Promise<boolean> {
  const previousVideo = await getPreviousVideo(videoId, subjectId);

  // No previous video means this is the first video - always unlocked
  if (!previousVideo) {
    return true;
  }

  // Check if previous video is completed
  const query = `
    SELECT is_completed
    FROM video_progress
    WHERE user_id = ? AND video_id = ?
  `;

  const [rows] = await pool.query(query, [userId, previousVideo.video_id]);
  const progress = rows as any[];

  if (progress.length === 0) {
    // No progress record exists - video not completed
    return false;
  }

  return progress[0].is_completed === true;
}

/**
 * Validate that order_index values are sequential and adjust if needed
 */
export async function validateAndAdjustOrdering(
  tableName: 'sections' | 'videos',
  parentId: number,
  parentColumn: 'subject_id' | 'section_id'
): Promise<void> {
  const query = `
    SELECT id, order_index
    FROM ${tableName}
    WHERE ${parentColumn} = ?
    ORDER BY order_index ASC
  `;

  const [rows] = await pool.query(query, [parentId]);
  const items = rows as any[];

  // Check if ordering needs adjustment
  let needsAdjustment = false;
  for (let i = 0; i < items.length; i++) {
    if (items[i].order_index !== i + 1) {
      needsAdjustment = true;
      break;
    }
  }

  if (needsAdjustment) {
    // Adjust order_index to be sequential
    const updateQuery = `UPDATE ${tableName} SET order_index = ? WHERE id = ?`;
    
    for (let i = 0; i < items.length; i++) {
      await pool.query(updateQuery, [i + 1, items[i].id]);
    }
  }
}
