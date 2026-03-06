import ExcelJS from 'exceljs';
import { pool } from '../../config/database';

async function importLmsCourses(filePath: string): Promise<void> {
  try {
    console.log('🚀 Starting LMS Courses import...');
    
    const workbook = new ExcelJS.Workbook();
    await workbook.xlsx.readFile(filePath);

    // Get course list from first sheet
    const coursesSheet = workbook.getWorksheet(1);
    if (!coursesSheet) {
      throw new Error('No courses sheet found');
    }

    interface Course {
      id: number;
      name: string;
      instructor: string;
      level: string;
      slug: string;
    }

    const courses: Course[] = [];
    
    // Parse courses list (skip header row)
    coursesSheet.eachRow((row, rowNumber) => {
      if (rowNumber === 1) return; // Skip header
      
      const courseId = parseInt(row.getCell(1).text);
      const courseName = row.getCell(2).text?.trim();
      const instructor = row.getCell(3).text?.trim();
      const level = row.getCell(4).text?.trim();
      
      if (courseId && courseName) {
        const slug = courseName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
        courses.push({ id: courseId, name: courseName, instructor, level, slug });
      }
    });

    console.log(`Found ${courses.length} courses`);

    // Process each course
    for (const course of courses) {
      console.log(`\n📚 Processing course: ${course.name}`);
      
      // Insert subject
      const [subjectResult] = await pool.query(`
        INSERT INTO subjects (title, slug, description, is_published)
        VALUES (?, ?, ?, TRUE)
        ON DUPLICATE KEY UPDATE title = VALUES(title), description = VALUES(description)
      `, [course.name, course.slug, `${course.level} level course by ${course.instructor}`]);

      let subjectId: number;
      if ((subjectResult as any).insertId > 0) {
        subjectId = (subjectResult as any).insertId;
      } else {
        const [rows] = await pool.query('SELECT id FROM subjects WHERE slug = ?', [course.slug]);
        subjectId = (rows as any[])[0].id;
      }
      console.log(`  ✓ Subject ID: ${subjectId}`);

      // Get the course sheet
      const courseSheet = workbook.getWorksheet(course.id + 1); // Sheet 2 = AI&ML, etc.
      if (!courseSheet) {
        console.warn(`  ⚠️  Sheet ${course.id + 1} not found, skipping`);
        continue;
      }

      interface SectionData {
        sectionName: string;
        videos: Array<{
          title: string;
          youtubeUrl: string;
          order: number;
        }>;
      }

      const sectionsMap = new Map<number, SectionData>();

      // Parse sections and videos
      courseSheet.eachRow((row, rowNumber) => {
        if (rowNumber === 1) return; // Skip header
        
        const sectionId = parseInt(row.getCell(1).text);
        const sectionName = row.getCell(2).text?.trim();
        const numVideos = parseInt(row.getCell(3).text);
        const youtubeLink = row.getCell(4).text?.trim();
        
        if (!sectionId || !sectionName) return;

        // Extract actual YouTube URL from "Click Here (URL)" format
        let youtubeUrl = youtubeLink || '';
        const urlMatch = youtubeLink?.match(/\((https?:\/\/[^\)]+)\)/);
        if (urlMatch) {
          youtubeUrl = urlMatch[1];
        }

        if (!sectionsMap.has(sectionId)) {
          sectionsMap.set(sectionId, {
            sectionName,
            videos: []
          });
        }

        // Add placeholder video entries (we'll create them based on numVideos)
        const section = sectionsMap.get(sectionId)!;
        for (let i = 0; i < numVideos; i++) {
          section.videos.push({
            title: `${sectionName} - Video ${i + 1}`,
            youtubeUrl,
            order: i + 1
          });
        }
      });

      console.log(`  Found ${sectionsMap.size} sections`);

      // Insert sections and videos
      let sectionOrder = 1;
      for (const [_sectionId, sectionData] of sectionsMap.entries()) {
        // Insert section
        const [sectionResult] = await pool.query(`
          INSERT INTO sections (subject_id, title, order_index)
          VALUES (?, ?, ?)
        `, [subjectId, sectionData.sectionName, sectionOrder]);

        const dbSectionId = (sectionResult as any).insertId;
        console.log(`    Section: ${sectionData.sectionName} (ID: ${dbSectionId})`);

        // Insert videos
        let videoOrder = 1;
        for (const video of sectionData.videos) {
          await pool.query(`
            INSERT INTO videos (section_id, title, youtube_url, order_index)
            VALUES (?, ?, ?, ?)
          `, [dbSectionId, video.title, video.youtubeUrl, videoOrder]);

          videoOrder++;
        }

        sectionOrder++;
      }

      console.log(`  ✅ Course "${course.name}" imported successfully`);
    }

    console.log('\n🎉 Import completed successfully!');

  } catch (error: any) {
    console.error('❌ Import failed:', error.message);
    throw error;
  } finally {
    await pool.end();
  }
}

// Run import
const excelFile = process.argv[2] || 'C:/Users/User/LMS/LMS_Courses_With_Clickable_Links.xlsx';
console.log(`Importing from: ${excelFile}`);

importLmsCourses(excelFile)
  .then(() => {
    console.log('✅ Database populated with course data!');
    process.exit(0);
  })
  .catch((error) => {
    console.error('❌ Import failed:', error);
    process.exit(1);
  });
