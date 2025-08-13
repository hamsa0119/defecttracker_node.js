const sequelize = require('./config/database');

async function addBobUser() {
  try {
    await sequelize.authenticate();
    console.log('Adding Bob user...\n');
    
    // Check if Bob already exists
    const [existingBob] = await sequelize.query("SELECT id FROM `user` WHERE email = 'bob@example.com'");
    
    if (existingBob.length > 0) {
      console.log('Bob already exists with ID:', existingBob[0].id);
      await sequelize.close();
      return;
    }
    
    // Check what userid values exist
    const [existingUserIds] = await sequelize.query('SELECT userid FROM `user` ORDER BY userid');
    console.log('Existing userids:', existingUserIds.map(u => u.userid));
    
    // Use next available userid
    const nextUserId = Math.max(...existingUserIds.map(u => u.userid)) + 1;
    console.log('Using userid:', nextUserId);
    
    // Add Bob user
    const [result] = await sequelize.query(
      'INSERT INTO `user` (`firstName`, `joindate`, `lastName`, `email`, `password`, `phoneno`, `usergender`, `userid`, `userstatus`, `designation_id`) ' +
        'SELECT ?, ?, ?, ?, ?, ?, ?, ?, ?, d.id FROM designation d WHERE d.designation = ?',
      {
        replacements: [
          'Bob',
          '2024-02-15',
          'Johnson',
          'bob@example.com',
          123456,
          1987654321,
          'Male',
          nextUserId,
          'Active',
          'Senior Software Engineer'
        ]
      }
    );
    
    console.log('✅ Bob user created successfully!');
    await sequelize.close();
    
  } catch (error) {
    console.error('❌ Error adding Bob:', error.message);
    await sequelize.close();
  }
}

addBobUser(); 