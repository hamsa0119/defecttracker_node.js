// Seed initial Modules data using a plain sequelize connection.
// Resolves project_id by project name via SELECT.

module.exports.up = async (sequelize) => {
  const inserts = [
    [1, 'Authentication', 'Acme Platform'],
    [2, 'Billing', 'Acme Platform']
  ];

  for (const [module_id, modulename, projectname] of inserts) {
    await sequelize.query(
      'INSERT INTO modules (module_id, modulename, project_id) ' +
        'SELECT ?, ?, p.id FROM project p WHERE p.projectname = ?',
      { replacements: [module_id, modulename, projectname] }
    );
  }
};

module.exports.down = async (sequelize) => {
  const names = ['Authentication', 'Billing'];
  await sequelize.query(
    `DELETE FROM \`modules\` WHERE \`modulename\` IN (${names.map(() => '?').join(',')})`,
    { replacements: names }
  );
}; 