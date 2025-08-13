const sequelize = require('./config/database');

async function checkRTC() {
  try {
    await sequelize.authenticate();
    console.log('Checking releasetestcase...\n');
    
    const [rtcs] = await sequelize.query('SELECT id, release_testcase_id FROM releasetestcase ORDER BY id LIMIT 10');
    
    console.log(`Found ${rtcs.length} releasetestcase records:`);
    rtcs.forEach((r, i) => {
      console.log(`${i + 1}. ID: ${r.id}, Code: ${r.release_testcase_id}`);
    });
    
    await sequelize.close();
  } catch (error) {
    console.error('Error:', error.message);
  }
}

checkRTC(); 