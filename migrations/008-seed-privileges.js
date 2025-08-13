// Seed initial Privilege data using a plain sequelize connection.
// Works with @sequelize/core v7 via sequelize.query

module.exports.up = async (sequelize) => {
  const inserts = [
    ['Create'],
    ['Read'],
    ['Update'],
    ['Delete'],
    ['Manage Users'],
    ['Manage Projects']
  ];

  for (const [privilege_name] of inserts) {
    await sequelize.query(
      'INSERT INTO privilege (privilege_name) VALUES (?)',
      { replacements: [privilege_name] }
    );
  }
};

module.exports.down = async (sequelize) => {
  const names = ['Create', 'Read', 'Update', 'Delete', 'Manage Users', 'Manage Projects'];
  await sequelize.query(
    `DELETE FROM \`privilege\` WHERE \`privilege_name\` IN (${names.map(() => '?').join(',')})`,
    { replacements: names }
  );
}; 