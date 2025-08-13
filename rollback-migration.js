const sequelize = require('./config/database');

async function rollbackMigration() {
  try {
    const migrationPath = process.argv[2] || './migrations/001-seed-designations';
    const migration = require(migrationPath);

    console.log(`Starting rollback: ${migrationPath}`);

    await sequelize.authenticate();
    console.log('Database connection established successfully.');

    await migration.down(sequelize);
    console.log('Rollback completed successfully!');

    await sequelize.close();
    console.log('Database connection closed.');
  } catch (error) {
    console.error('Rollback failed:', error);
    process.exit(1);
  }
}

rollbackMigration(); 