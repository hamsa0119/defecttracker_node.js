const sequelize = require('./config/database');

async function runMigration() {
  try {
    const migrationPath = process.argv[2] || './migrations/001-seed-designations';
    const migration = require(migrationPath);

    console.log(`Starting migration: ${migrationPath}`);

    await sequelize.authenticate();
    console.log('Database connection established successfully.');

    await migration.up(sequelize);
    console.log('Migration completed successfully!');

    await sequelize.close();
    console.log('Database connection closed.');
  } catch (error) {
    console.error('Migration failed:', error);
    process.exit(1);
  }
}

runMigration(); 