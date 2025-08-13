const sequelize = require('./config/database');

async function addMissingRTC() {
  try {
    await sequelize.authenticate();
    console.log('Adding missing releasetestcase records...\n');
    
    // Check if RTC-002 and RTC-003 already exist
    const [existingRTC2] = await sequelize.query("SELECT id FROM releasetestcase WHERE release_testcase_id = 'RTC-002'");
    const [existingRTC3] = await sequelize.query("SELECT id FROM releasetestcase WHERE release_testcase_id = 'RTC-003'");
    
    if (existingRTC2.length > 0) {
      console.log('RTC-002 already exists with ID:', existingRTC2[0].id);
    } else {
      // Create RTC-002
      const [result2] = await sequelize.query(`
        INSERT INTO releasetestcase (release_testcase_id, description, test_date, test_time, owner_id, release_id, testcase_id)
        SELECT 'RTC-002', 'Invoice test case', '2024-07-16', '14:30:00', u.id, r.id, t.id
        FROM \`user\` u, \`release\` r, testcase t
        WHERE u.email = 'bob@example.com' AND r.release_id = 'REL-002' AND t.testcase_id = 5002
        LIMIT 1
      `);
      console.log('✅ RTC-002 created');
    }
    
    if (existingRTC3.length > 0) {
      console.log('RTC-003 already exists with ID:', existingRTC3[0].id);
    } else {
      // Create RTC-003
      const [result3] = await sequelize.query(`
        INSERT INTO releasetestcase (release_testcase_id, description, test_date, test_time, owner_id, release_id, testcase_id)
        SELECT 'RTC-003', 'Additional test case', '2024-07-17', '15:00:00', u.id, r.id, t.id
        FROM \`user\` u, \`release\` r, testcase t
        WHERE u.email = 'alice@example.com' AND r.release_id = 'REL-002' AND t.testcase_id = 5002
        LIMIT 1
      `);
      console.log('✅ RTC-003 created');
    }
    
    // Verify what we have now
    const [rtcs] = await sequelize.query("SELECT id, release_testcase_id FROM releasetestcase WHERE release_testcase_id IN ('RTC-002', 'RTC-003')");
    console.log('\nAvailable RTC-002 and RTC-003:');
    rtcs.forEach(r => console.log(`- ID: ${r.id}, Code: ${r.release_testcase_id}`));
    
    await sequelize.close();
    
  } catch (error) {
    console.error('❌ Error:', error.message);
    await sequelize.close();
  }
}

addMissingRTC(); 