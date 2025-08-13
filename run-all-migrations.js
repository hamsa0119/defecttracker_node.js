const sequelize = require('./config/database');

const migrations = [
  // Phase 1: Basic lookup tables (no dependencies)
  './migrations/001-seed-designations',
  './migrations/002-seed-roles',
  './migrations/003-seed-priorities',
  './migrations/004-seed-severities',
  './migrations/005-seed-defectstatus',
  './migrations/006-seed-defecttypes',
  './migrations/007-seed-releasetypes',
  './migrations/008-seed-privileges',
  './migrations/030-seed-smtpconfig',
  
  // Phase 2: Core entities (depend on lookups)
  './migrations/011-seed-users',
  './migrations/012-seed-projects',
  './migrations/013-seed-modules',
  './migrations/014-seed-submodules',
  
  // Phase 3: Relationships and allocations
  './migrations/015-seed-releases',
  './migrations/021-seed-testcases',
  './migrations/022-seed-releasetestcases',
  './migrations/025-seed-projectallocation',
  './migrations/026-seed-projectallocationhistory',
  
  // Phase 4: User privileges and settings
  './migrations/010-seed-groupprivilege',
  './migrations/016-seed-projectuserprivilege',
  './migrations/018-seed-userprivilege',
  './migrations/028-seed-emailuser',
  './migrations/029-seed-bench',
  
  // Phase 5: Business logic (depend on everything above)
  './migrations/017-seed-allocatemodules',
  './migrations/023-seed-defects',
  './migrations/024-seed-defecthistory',
  './migrations/027-seed-comments'
];

async function runAllMigrations() {
  try {
    await sequelize.authenticate();
    console.log('✅ Database connected. Starting migrations...\n');

    for (let i = 0; i < migrations.length; i++) {
      const migrationPath = migrations[i];
      const migration = require(migrationPath);
      
      console.log(`🔄 [${i + 1}/${migrations.length}] Running: ${migrationPath}`);
      
      try {
        await migration.up(sequelize);
        console.log(`✅ Success: ${migrationPath}\n`);
      } catch (error) {
        console.error(`❌ Failed: ${migrationPath}`);
        console.error(`   Error: ${error.message}\n`);
        
        // Ask user if they want to continue
        console.log('Do you want to continue with remaining migrations? (y/n)');
        process.exit(1);
      }
    }

    console.log('🎉 All migrations completed successfully!');
    await sequelize.close();
    
  } catch (error) {
    console.error('❌ Migration runner failed:', error.message);
    process.exit(1);
  }
}

// Check if user wants to run specific migration or all
const args = process.argv.slice(2);
if (args.length > 0) {
  const migrationPath = args[0];
  console.log(`Running specific migration: ${migrationPath}`);
  
  const migration = require(migrationPath);
  migration.up(sequelize)
    .then(() => {
      console.log('Migration completed successfully!');
      sequelize.close();
    })
    .catch(error => {
      console.error('Migration failed:', error.message);
      sequelize.close();
      process.exit(1);
    });
} else {
  runAllMigrations();
} 