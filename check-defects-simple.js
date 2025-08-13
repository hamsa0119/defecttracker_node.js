const sequelize = require('./config/database');

async function checkDefects() {
  try {
    await sequelize.authenticate();
    console.log('Checking defects...\n');
    
    const [defects] = await sequelize.query('SELECT * FROM defect');
    
    if (defects.length === 0) {
      console.log('No defects found');
    } else {
      console.log(`Found ${defects.length} defects:`);
      defects.forEach(d => {
        console.log(`- ${d.defect_id}: ${d.description}`);
      });
    }
    
    await sequelize.close();
  } catch (error) {
    console.error('Error:', error.message);
  }
}

checkDefects(); 