import ExcelJS from 'exceljs';
import { pool } from '../../config/database';
import path from 'path';
import fs from 'fs';



async function importFromExcel(filePath: string): Promise<void> {
  try {
    console.log('Starting Excel import...');
    
    // Check if file exists
    if (!fs.existsSync(filePath)) {
      throw new Error(`File not found: ${filePath}`);
    }

    const workbook = new ExcelJS.Workbook();
    await workbook.xlsx.readFile(filePath);

    const worksheet = workbook.getWorksheet(1); // First sheet
    if (!worksheet) {
      throw new Error('No worksheet found in Excel file');
    }

    const subjects = new Map<string, { id: number; title: string; slug: string; description: string }>();
    const sections = new Map<string, { id: number; subjectId: number; title: string; order: number }>();
    let videoCount = 0;

    console.log(`Processing ${worksheet.rowCount} rows...`);

    // Skip header row, process data rows
    worksheet.eachRow({ includeEmpty: false }, (row, rowNumber) => {
      if (rowNumber === 1) return; // Skip header

      const subjectTitle = row.getCell(1).text?.trim() || '';
      const subjectSlug = row.getCell(2).text?.trim() || '';
      const sectionTitle = row.getCell(4).text?.trim() || '';
      const sectionOrder = parseInt(row.getCell(5).text || '0') || 0;
      const videoTitle = row.getCell(6).text?.trim() || '';
      const youtubeUrl = row.getCell(8).text?.trim() || '';

      if (!subjectTitle || !subjectSlug || !sectionTitle || !videoTitle || !youtubeUrl) {
        console.warn(`Skipping row ${rowNumber}: Missing required fields`);
        return;
      }

      // Store subject
      if (!subjects.has(subjectSlug)) {
        subjects.set(subjectSlug, {
          id: 0, // Will be set after DB insert
          title: subjectTitle,
          slug: subjectSlug,
          description: '',
        });
      }

      // Store section key
      const sectionKey = `${subjectSlug}:${sectionOrder}`;
      sections.set(sectionKey, {
        id: 0, // Will be set after DB insert
        subjectId: 0,
        title: sectionTitle,
        order: sectionOrder,
      });

      videoCount++;
    });

    console.log(`Found ${subjects.size} subjects, ${sections.size} sections, ${videoCount} videos`);

    // Insert subjects
    console.log('Inserting subjects...');
    for (const [slug, subject] of subjects.entries()) {
      const [result] = await pool.query(`
        INSERT INTO subjects (title, slug, description, is_published)
        VALUES (?, ?, ?, TRUE)
        ON DUPLICATE KEY UPDATE title = VALUES(title), description = VALUES(description)
      `, [subject.title, slug, subject.description]);
      
      // Get actual ID if it was a duplicate
      if ((result as any).insertId === 0) {
        const [rows] = await pool.query('SELECT id FROM subjects WHERE slug = ?', [slug]);
        subject.id = (rows as any[])[0].id;
      } else {
        subject.id = (result as any).insertId;
      }

      console.log(`  ✓ Subject: ${subject.title} (ID: ${subject.id})`);
    }

    // Insert sections
    console.log('Inserting sections...');
    for (const [key, section] of sections.entries()) {
      const [subjectSlug] = key.split(':');
      const subject = subjects.get(subjectSlug);
      
      if (!subject) {
        console.warn(`  ✗ Section ${section.title}: Subject not found`);
        continue;
      }

      section.subjectId = subject.id;

      const [result] = await pool.query(`
        INSERT INTO sections (subject_id, title, order_index)
        VALUES (?, ?, ?)
      `, [subject.id, section.title, section.order]);

      section.id = (result as any).insertId;
      console.log(`  ✓ Section: ${section.title} (ID: ${section.id})`);
    }

    // Insert videos
    console.log('Inserting videos...');
    let insertedVideos = 0;
    worksheet.eachRow({ includeEmpty: false }, (row, rowNumber) => {
      if (rowNumber === 1) return;

      const subjectSlug = row.getCell(2).text?.trim() || '';
      const sectionOrder = parseInt(row.getCell(5).text || '0') || 0;
      const videoTitle = row.getCell(6).text?.trim() || '';
      const videoOrder = parseInt(row.getCell(7).text || '0') || 0;
      const youtubeUrl = row.getCell(8).text?.trim() || '';
      const videoDescription = row.getCell(9).text?.trim() || '';

      if (!subjectSlug || !videoTitle || !youtubeUrl) return;

      const sectionKey = `${subjectSlug}:${sectionOrder}`;
      const section = sections.get(sectionKey);

      if (!section) {
        console.warn(`  ✗ Video ${videoTitle}: Section not found`);
        return;
      }

      pool.query(`
        INSERT INTO videos (section_id, title, description, youtube_url, order_index)
        VALUES (?, ?, ?, ?, ?)
      `, [section.id, videoTitle, videoDescription, youtubeUrl, videoOrder]).then(() => {
        insertedVideos++;
        if (insertedVideos % 10 === 0) {
          console.log(`  ... ${insertedVideos} videos inserted`);
        }
      });
    });

    console.log(`✓ Import completed: ${insertedVideos} videos inserted`);

  } catch (error: any) {
    console.error('Import failed:', error.message);
    throw error;
  } finally {
    await pool.end();
  }
}

// Run import
const excelFilePath = process.argv[2] || path.join(__dirname, '../../../Learning Management System.xlsx');
console.log(`Importing from: ${excelFilePath}`);
importFromExcel(excelFilePath)
  .then(() => {
    console.log('Excel import completed successfully!');
    process.exit(0);
  })
  .catch((error) => {
    console.error('Excel import failed:', error);
    process.exit(1);
  });
