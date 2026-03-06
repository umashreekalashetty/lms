const mysql = require('mysql2/promise');
const ExcelJS = require('exceljs');
const fs = require('fs');
const path = require('path');

async function importLmsCourses(filePath) {
  try {
    console.log('Starting LMS Courses import...');
    
    // Connect to database
    const connection = await mysql.createConnection({
      host: '<your-db-host>',
      port: 22099,
      user: '<your-username>',
      password: '<your-password>',
      database: 'defaultdb',
    });
    
    console.log('Connected to database');
    
    // Read Excel file
    const workbook = new ExcelJS.Workbook();
    await workbook.xlsx.readFile(filePath);
    const worksheet = workbook.getWorksheet(1);
    
    console.log(`Processing ${worksheet.rowCount} rows...`);
    
    // Organize data by course and section
    const coursesMap = new Map();
    
    worksheet.eachRow({ includeEmpty: false }, (row, rowNumber) => {
      if (rowNumber === 1) return; // Skip header
      
      const subjectTitle = row.getCell(1).text?.trim() || '';
      const subjectSlug = row.getCell(2).text?.trim() || '';
      const sectionTitle = row.getCell(4).text?.trim() || '';
      const sectionOrder = parseInt(row.getCell(5).text || '0') || 0;
      const videoTitle = row.getCell(6).text?.trim() || '';
      const videoOrder = parseInt(row.getCell(7).text || '0') || 0;
      const youtubeUrl = row.getCell(8).text?.trim() || '';
      
      if (!subjectTitle || !subjectSlug || !sectionTitle || !videoTitle || !youtubeUrl) {
        console.warn(`Skipping row ${rowNumber}: Missing required fields`);
        return;
      }
      
      if (!coursesMap.has(subjectSlug)) {
        coursesMap.set(subjectSlug, {
          title: subjectTitle,
          slug: subjectSlug,
          sections: new Map(),
        });
      }
      
      const course = coursesMap.get(subjectSlug);
      if (!course.sections.has(sectionTitle)) {
        course.sections.set(sectionTitle, {
          title: sectionTitle,
          order: sectionOrder,
          videos: [],
        });
      }
      
      course.sections.get(sectionTitle).videos.push({
        title: videoTitle,
        order: videoOrder,
        youtubeUrl,
      });
    });
    
    console.log(`Found ${coursesMap.size} courses`);
    
    // Insert into database
    for (const [slug, course] of coursesMap.entries()) {
      console.log(`\nProcessing course: ${course.title}`);
      
      // Insert or get subject
      const [subjectResult] = await connection.query(`
        INSERT INTO subjects (title, slug, description, is_published)
        VALUES (?, ?, ?, TRUE)
        ON DUPLICATE KEY UPDATE title = VALUES(title)
      `, [course.title, slug, '']);
      
      let subjectId = subjectResult.insertId;
      if (subjectId === 0) {
        const [existing] = await connection.query('SELECT id FROM subjects WHERE slug = ?', [slug]);
        subjectId = existing[0].id;
      }
      
      console.log(`  Subject ID: ${subjectId}`);
      console.log(`  Found ${course.sections.size} sections`);
      
      // Insert sections and videos
      let sectionOrder = 1;
      for (const [sectionName, sectionData] of course.sections.entries()) {
        const [sectionResult] = await connection.query(`
          INSERT INTO sections (subject_id, title, order_index)
          VALUES (?, ?, ?)
        `, [subjectId, sectionName, sectionOrder]);
        
        const dbSectionId = sectionResult.insertId;
        console.log(`    Section: ${sectionName} (ID: ${dbSectionId})`);
        
        // Insert videos
        for (const video of sectionData.videos) {
          await connection.query(`
            INSERT INTO videos (section_id, title, youtube_url, order_index)
            VALUES (?, ?, ?, ?)
          `, [dbSectionId, video.title, video.youtubeUrl, video.order]);
        }
        
        sectionOrder++;
      }
      
      console.log(`Course "${course.title}" imported successfully!`);
    }
    
    await connection.end();
    console.log('\nImport completed successfully!');
    console.log('Database populated with course data!');
  } catch (error) {
    console.error('Error importing courses:', error.message);
    process.exit(1);
  }
}

// Get file path from command line or use default
const filePath = process.argv[2] || '../LMS_Courses_With_Clickable_Links.xlsx';
importLmsCourses(filePath);
