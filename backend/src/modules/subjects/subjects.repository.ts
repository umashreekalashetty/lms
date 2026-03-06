import { pool } from '../../config/database';
import { Subject, Section, Video } from '../../types';

export class SubjectsRepository {
  async getAllPublished(): Promise<Subject[]> {
    const query = `SELECT * FROM subjects WHERE is_published = TRUE ORDER BY created_at ASC`;
    const [rows] = await pool.query(query);
    return rows as Subject[];
  }

  async getById(id: number): Promise<Subject | null> {
    const query = `SELECT * FROM subjects WHERE id = ?`;
    const [rows] = await pool.query(query, [id]);
    const subjects = rows as any[];
    return subjects.length > 0 ? (subjects[0] as Subject) : null;
  }

  async getBySlug(slug: string): Promise<Subject | null> {
    const query = `SELECT * FROM subjects WHERE slug = ?`;
    const [rows] = await pool.query(query, [slug]);
    const subjects = rows as any[];
    return subjects.length > 0 ? (subjects[0] as Subject) : null;
  }

  async getSubjectTree(subjectId: number, userId?: number): Promise<{
    subject: Subject;
    sections: Array<Section & { videos: Array<Video & { is_completed?: boolean; last_position_seconds?: number }> }>;
  } | null> {
    // Get subject
    const subject = await this.getById(subjectId);
    if (!subject) return null;

    // Get sections with videos
    const sectionsQuery = `
      SELECT 
        s.id as section_id,
        s.title as section_title,
        s.order_index as section_order,
        v.id as video_id,
        v.title as video_title,
        v.description as video_description,
        v.youtube_url,
        v.order_index as video_order,
        v.duration_seconds,
        vp.is_completed,
        vp.last_position_seconds
      FROM sections s
      LEFT JOIN videos v ON s.id = v.section_id
      LEFT JOIN video_progress vp ON v.id = vp.video_id AND vp.user_id = ?
      WHERE s.subject_id = ?
      ORDER BY s.order_index ASC, v.order_index ASC
    `;

    const [rows] = await pool.query(sectionsQuery, [userId || 0, subjectId]);
    const results = rows as any[];

    // Group into sections with videos
    const sectionMap = new Map<number, any>();
    
    for (const row of results) {
      if (!sectionMap.has(row.section_id)) {
        sectionMap.set(row.section_id, {
          id: row.section_id,
          subject_id: subjectId,
          title: row.section_title,
          order_index: row.section_order,
          videos: [],
        });
      }

      if (row.video_id) {
        const video = {
          id: row.video_id,
          section_id: row.section_id,
          title: row.video_title,
          description: row.video_description,
          youtube_url: row.youtube_url,
          order_index: row.video_order,
          duration_seconds: row.duration_seconds,
          is_completed: row.is_completed === true,
          last_position_seconds: row.last_position_seconds || 0,
        };
        sectionMap.get(row.section_id).videos.push(video);
      }
    }

    const sections = Array.from(sectionMap.values());

    return {
      subject,
      sections,
    };
  }
}
