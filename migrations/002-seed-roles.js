// Seed initial Role data using a plain sequelize connection.
// Works with @sequelize/core v7 via sequelize.query

module.exports.up = async (sequelize) => {
  const inserts = [
    ['Admin'],
    ['Project Manager'],
    ['Developer'],
    ['QA'],
    ['Client']
  ];

  for (const [role_name] of inserts) {
    await sequelize.query(
      'INSERT INTO role (role_name) VALUES (?)',
      { replacements: [role_name] }
    );
  }
};

module.exports.down = async (sequelize) => {
  const names = [
    'Admin',
    'Project Manager',
    'Developer',
    'QA',
    'Client'
  ];
  await sequelize.query(
    `DELETE FROM \`role\` WHERE \`role_name\` IN (${names.map(() => '?').join(',')})`,
    { replacements: names }
  );
}; 