const sequelize = require('./config/database');

async function createDefects() {
  try {
    await sequelize.authenticate();
    console.log('Creating defects manually...\n');
    
    // Check what releasetestcase IDs exist
    const [rtcs] = await sequelize.query('SELECT id, release_testcase_id FROM releasetestcase LIMIT 5');
    console.log('Available releasetestcase IDs:');
    rtcs.forEach(r => console.log(`- ID: ${r.id}, Code: ${r.release_testcase_id}`));
    
    // Check what users exist
    const [users] = await sequelize.query('SELECT id, email FROM `user`');
    console.log('\nAvailable users:');
    users.forEach(u => console.log(`- ID: ${u.id}, Email: ${u.email}`));
    
    // Try to create a defect with unique values
    console.log('\nCreating defect...');
    const defectData = {
      defect_id: 'DEF-0001-NEW',
      description: 'Login fails on wrong password',
      re_open_count: 0,
      steps: 'Enter wrong password -> click login',
      assigned_by: users[0].id, // Alice
      assigned_to: users[1].id, // Bob
      attachment: 'login_err_new.png',
      release_test_case_id: rtcs[0].id
    };
    
    const insertQuery = `
      INSERT INTO defect (defect_id, description, re_open_count, steps, assigned_by, assigned_to, attachment, release_test_case_id)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;
    
    const result = await sequelize.query(insertQuery, {
      replacements: [
        defectData.defect_id,
        defectData.description,
        defectData.re_open_count,
        defectData.steps,
        defectData.assigned_by,
        defectData.assigned_to,
        defectData.attachment,
        defectData.release_test_case_id
      ]
    });
    
    console.log('✅ Defect created successfully!');
    
    // Verify it was created
    const [newDefect] = await sequelize.query('SELECT * FROM defect WHERE defect_id = ?', {
      replacements: [defectData.defect_id]
    });
    
    console.log('\nNew defect details:');
    console.log(newDefect[0]);
    
    await sequelize.close();
    
  } catch (error) {
    console.error('❌ Error creating defect:', error.message);
    await sequelize.close();
  }
}

createDefects(); 