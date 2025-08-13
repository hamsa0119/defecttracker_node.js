const sequelize = require('./config/database');

async function checkDependencies() {
  try {
    await sequelize.authenticate();
    console.log('🔍 Checking defect dependencies...\n');

    // Check all prerequisite tables
    const checks = [
      ['Users', 'SELECT COUNT(*) as count FROM `user`'],
      ['Designations', 'SELECT COUNT(*) as count FROM designation'],
      ['Roles', 'SELECT COUNT(*) as count FROM role'],
      ['Projects', 'SELECT COUNT(*) as count FROM project'],
      ['Modules', 'SELECT COUNT(*) as count FROM modules'],
      ['Submodules', 'SELECT COUNT(*) as count FROM submodules'],
      ['Releases', 'SELECT COUNT(*) as count FROM `release`'],
      ['Testcases', 'SELECT COUNT(*) as count FROM testcase'],
      ['Release Test Cases', 'SELECT COUNT(*) as count FROM releasetestcase'],
      ['Defects', 'SELECT COUNT(*) as count FROM defect'],
      ['Defect History', 'SELECT COUNT(*) as count FROM defecthistory']
    ];

    for (const [name, sql] of checks) {
      const [result] = await sequelize.query(sql);
      console.log(`${name}: ${result[0].count} records`);
    }

    // Check specific data needed for defects
    console.log('\n🔍 Checking specific defect prerequisites:');
    
    const [alice] = await sequelize.query("SELECT id, email FROM `user` WHERE email = 'alice@example.com'");
    console.log(`Alice user: ${alice.length > 0 ? '✅ Found' : '❌ Missing'}`);
    
    const [bob] = await sequelize.query("SELECT id, email FROM `user` WHERE email = 'bob@example.com'");
    console.log(`Bob user: ${bob.length > 0 ? '✅ Found' : '❌ Missing'}`);
    
    const [rtc1] = await sequelize.query("SELECT id FROM releasetestcase WHERE release_testcase_id = 'RTC-001'");
    console.log(`RTC-001: ${rtc1.length > 0 ? '✅ Found' : '❌ Missing'}`);

    await sequelize.close();
  } catch (error) {
    console.error('Error:', error.message);
  }
}

checkDependencies(); 