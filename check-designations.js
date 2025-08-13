const sequelize = require('./config/database');

async function checkDesignations() {
  try {
    await sequelize.authenticate();
    console.log('Checking designations...\n');
    
    const [designations] = await sequelize.query('SELECT designation FROM designation ORDER BY id');
    
    console.log('Available designations:');
    designations.forEach((d, i) => {
      console.log(`${i + 1}. ${d.designation}`);
    });
    
    await sequelize.close();
  } catch (error) {
    console.error('Error:', error.message);
  }
}

checkDesignations(); 