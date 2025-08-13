const sequelize = require('./config/database');

async function createMissingDefect() {
  try {
    await sequelize.authenticate();
    console.log('Creating missing DEF-0002 defect...\n');
    
    // Check if DEF-0002 already exists
    const [existingDefect] = await sequelize.query("SELECT id FROM defect WHERE defect_id = 'DEF-0002'");
    
    if (existingDefect.length > 0) {
      console.log('DEF-0002 already exists with ID:', existingDefect[0].id);
      await sequelize.close();
      return;
    }
    
    // Get available users and releasetestcase
    const [users] = await sequelize.query('SELECT id, email FROM `user` ORDER BY id');
    const [rtcs] = await sequelize.query("SELECT id FROM releasetestcase WHERE release_testcase_id = 'RTC-002' LIMIT 1");
    
    if (users.length < 2 || rtcs.length === 0) {
      console.log('Missing prerequisites: users or releasetestcase');
      await sequelize.close();
      return;
    }
    
    // Create DEF-0002 defect
    const insertQuery = `
      INSERT INTO defect (defect_id, description, re_open_count, steps, assigned_by, assigned_to, attachment, release_test_case_id)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;
    
    const result = await sequelize.query(insertQuery, {
      replacements: [
        'DEF-0002',
        'Invoice total off by 1 cent',
        1,
        'Add multiple items -> generate invoice -> check total',
        users[1].id, // Bob
        users[0].id, // Alice
        'invoice_delta.png',
        rtcs[0].id
      ]
    });
    
    console.log('✅ DEF-0002 defect created successfully!');
    
    // Verify it was created
    const [newDefect] = await sequelize.query("SELECT * FROM defect WHERE defect_id = 'DEF-0002'");
    console.log('\nNew defect details:');
    console.log(`- ID: ${newDefect[0].id}`);
    console.log(`- Defect ID: ${newDefect[0].defect_id}`);
    console.log(`- Description: ${newDefect[0].description}`);
    
    await sequelize.close();
    
  } catch (error) {
    console.error('❌ Error creating defect:', error.message);
    await sequelize.close();
  }
}

createMissingDefect(); 