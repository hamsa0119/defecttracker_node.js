const sequelize = require('./config/database');

async function checkAllDefects() {
  try {
    await sequelize.authenticate();
    console.log('Checking all defects...\n');
    
    const [defects] = await sequelize.query('SELECT defect_id, description FROM defect ORDER BY id');
    
    if (defects.length === 0) {
      console.log('No defects found');
    } else {
      console.log(`Found ${defects.length} defects:`);
      defects.forEach((d, i) => {
        console.log(`${i + 1}. ${d.defect_id}: ${d.description}`);
      });
    }
    
    await sequelize.close();
  } catch (error) {
    console.error('Error:', error.message);
  }
}

checkAllDefects(); 