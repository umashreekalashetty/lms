const mysql = require('mysql2/promise');

async function cleanupOldCourses() {
  console.log('Cleaning up old incomplete courses...\n');
  
  const connection = await mysql.createConnection({
    host: 'mysql-1c1807e4-kalashettyumashree-fc5d.i.aivencloud.com',
    port: 22099,
    user: 'avnadmin',
    password: '<your-password>',
    database: 'defaultdb',
  });

  // Delete old courses (IDs 1-4)
  const [oldSubjects] = await connection.query('SELECT id, title FROM subjects WHERE id <= 4');
  
  console.log('Deleting old courses:');
  for (const subject of oldSubjects) {
    console.log(`  - ${subject.title} (ID: ${subject.id})`);
  }
  
  await connection.query('DELETE FROM video_progress WHERE video_id IN (SELECT id FROM videos WHERE section_id IN (SELECT id FROM sections WHERE subject_id <= 4))');
  await connection.query('DELETE FROM videos WHERE section_id IN (SELECT id FROM sections WHERE subject_id <= 4)');
  await connection.query('DELETE FROM sections WHERE subject_id <= 4');
  await connection.query('DELETE FROM subjects WHERE id <= 4');
  await connection.query('DELETE FROM enrollments WHERE subject_id <= 4');
  
  console.log('\n✓ Old courses deleted successfully!\n');
  
  // Verify remaining courses
  const [remaining] = await connection.query('SELECT id, title, slug FROM subjects ORDER BY id');
  
  console.log('Current courses in database:');
  for (const subj of remaining) {
    const [sections] = await connection.query('SELECT COUNT(*) as count FROM sections WHERE subject_id = ?', [subj.id]);
    const [videos] = await connection.query('SELECT COUNT(*) as count FROM videos WHERE section_id IN (SELECT id FROM sections WHERE subject_id = ?)', [subj.id]);
    
    console.log(`\n${subj.title} (${subj.slug}):`);
    console.log(`  Sections: ${sections[0].count}`);
    console.log(`  Videos: ${videos[0].count}`);
  }
  
  await connection.end();
  
  console.log('\n✅ Cleanup completed!\n');
}

cleanupOldCourses().catch(console.error);
