// Seed initial Release Type data using a plain sequelize connection.
// Works with @sequelize/core v7 via sequelize.query

module.exports.up = async (sequelize) => {
  const inserts = [
    ['Major'],
    ['Minor'],
    ['Patch'],
    ['Hotfix']
  ];

  for (const [release_type_name] of inserts) {
    await sequelize.query(
      'INSERT INTO releasetype (release_type_name) VALUES (?)',
      { replacements: [release_type_name] }
    );
  }
};

module.exports.down = async (sequelize) => {
  const names = ['Major', 'Minor', 'Patch', 'Hotfix'];
  await sequelize.query(
    `DELETE FROM \`releasetype\` WHERE \`release_type_name\` IN (${names.map(() => '?').join(',')})`,
    { replacements: names }
  );
}; 