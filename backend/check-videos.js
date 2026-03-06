const mysql = require('mysql2/promise');

async function checkDatabase() {
  const conn = await mysql.createConnection({
    host: 'mysql-1c1807e4-kalashettyumashree-fc5d.i.aivencloud.com',
    port: 22099,
    user: 'avnadmin',
    password: '<your-password>',
    database: 'defaultdb',
  });

  console.log('\n=== CURRENT DATABASE STATUS ===\n');
  
  const [subjects] = await conn.query('SELECT id, title, slug FROM subjects');
  
  for (const subj of subjects) {
    console.log(`\n${subj.title} (${subj.slug}):`);
    
    const [sections] = await conn.query(
      'SELECT id, title, order_index FROM sections WHERE subject_id = ? ORDER BY order_index',
      [subj.id]
    );
    
    console.log(`  Sections: ${sections.length}`);
    
    let totalVideos = 0;
    for (const section of sections) {
      const [videos] = await conn.query(
        'SELECT id, title, youtube_url FROM videos WHERE section_id = ? ORDER BY order_index',
        [section.id]
      );
      
      console.log(`    - ${section.title}: ${videos.length} videos`);
      totalVideos += videos.length;
      
      if (videos.length === 0) {
        console.log(`      ⚠️  NO VIDEOS IN THIS SECTION!`);
      }
    }
    
    console.log(`  TOTAL VIDEOS: ${totalVideos}`);
  }
  
  await conn.end();
}

checkDatabase().catch(console.error);
