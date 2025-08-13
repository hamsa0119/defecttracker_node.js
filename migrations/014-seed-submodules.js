// Seed initial Submodules data using a plain sequelize connection.
// Resolves module_id by module name via SELECT.

module.exports.up = async (sequelize) => {
  const inserts = [
    ['SUB-001', 'Login', 'Authentication'],
    ['SUB-002', 'Signup', 'Authentication'],
    ['SUB-003', 'Invoice', 'Billing']
  ];

  for (const [submodule_id, submodule_name, modulename] of inserts) {
    await sequelize.query(
      'INSERT INTO submodules (submodule_id, submodule_name, module_id) ' +
        'SELECT ?, ?, m.id FROM modules m WHERE m.modulename = ?',
      { replacements: [submodule_id, submodule_name, modulename] }
    );
  }
};

module.exports.down = async (sequelize) => {
  const names = ['Login', 'Signup', 'Invoice'];
  await sequelize.query(
    `DELETE FROM \`submodules\` WHERE \`submodule_name\` IN (${names.map(() => '?').join(',')})`,
    { replacements: names }
  );
}; 