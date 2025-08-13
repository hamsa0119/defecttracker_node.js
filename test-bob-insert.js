const sequelize = require('./config/database');

async function testBobInsert() {
  try {
    await sequelize.authenticate();
    console.log('Testing Bob insert...\n');
    
    // Test the exact query that should work
    const testQuery = `
      SELECT 'Bob' as firstName, 
             '2024-02-15' as joindate, 
             'Johnson' as lastName, 
             'bob@example.com' as email, 
             123456 as password, 
             1987654321 as phoneno, 
             'Male' as usergender, 
             1002 as userid, 
             'Active' as userstatus, 
             d.id as designation_id
      FROM designation d 
      WHERE d.designation = 'Senior Software Engineer'
    `;
    
    const [testResult] = await sequelize.query(testQuery);
    console.log('Test query result:');
    if (testResult.length === 0) {
      console.log('  ❌ No designation found');
    } else {
      console.log('  ✅ Designation found:', testResult[0]);
      
      // Now try the actual insert
      console.log('\nTrying actual insert...');
      const insertQuery = `
        INSERT INTO \`user\` (\`firstName\`, \`joindate\`, \`lastName\`, \`email\`, \`password\`, \`phoneno\`, \`usergender\`, \`userid\`, \`userstatus\`, \`designation_id\`) 
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `;
      
      const insertResult = await sequelize.query(insertQuery, {
        replacements: [
          'Bob',
          '2024-02-15',
          'Johnson',
          'bob@example.com',
          123456,
          1987654321,
          'Male',
          1002,
          'Active',
          testResult[0].designation_id
        ]
      });
      
      console.log('✅ Bob inserted successfully!');
    }

    await sequelize.close();
    
  } catch (error) {
    console.error('❌ Error:', error.message);
    console.error('Full error:', error);
    await sequelize.close();
  }
}

testBobInsert(); 