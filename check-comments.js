const sequelize = require('./config/database');

async function checkComments() {
  try {
    await sequelize.authenticate();
    console.log('Checking comments...\n');
    
    const [comments] = await sequelize.query('SELECT * FROM comments');
    
    if (comments.length === 0) {
      console.log('No comments found');
    } else {
      console.log(`Found ${comments.length} comments:`);
      comments.forEach(c => {
        console.log(`- ID: ${c.id}, Comment: ${c.comment.substring(0, 50)}...`);
      });
    }
    
    // Also check defects to see what we can comment on
    const [defects] = await sequelize.query('SELECT defect_id, description FROM defect LIMIT 5');
    console.log('\nAvailable defects for comments:');
    defects.forEach(d => {
      console.log(`- ${d.defect_id}: ${d.description}`);
    });
    
    await sequelize.close();
  } catch (error) {
    console.error('Error:', error.message);
  }
}

checkComments(); 