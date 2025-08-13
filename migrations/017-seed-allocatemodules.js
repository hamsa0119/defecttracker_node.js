// Seed AllocateModules using plain sequelize connection with FK resolution.

module.exports.up = async (sequelize) => {
  const rows = [
    ['Authentication', 'Acme Platform', 'Login', 'alice@example.com'],
    ['Billing', 'Acme Platform', 'Invoice', 'bob@example.com']
  ];

  for (const [modulename, projectname, submodule_name, userEmail] of rows) {
    await sequelize.query(
      'INSERT INTO allocatemodules (modules_id, project_id, sub_module_id, user_id) ' +
        'SELECT m.id, p.id, s.id, u.id FROM modules m ' +
        'JOIN project p ' +
        'JOIN submodules s ' +
        'JOIN `user` u ' +
        'WHERE m.modulename = ? AND p.projectname = ? AND s.submodule_name = ? AND u.email = ?',
      { replacements: [modulename, projectname, submodule_name, userEmail] }
    );
  }
};

module.exports.down = async (sequelize) => {
  const rows = [
    ['Authentication', 'Acme Platform', 'Login', 'alice@example.com'],
    ['Billing', 'Acme Platform', 'Invoice', 'bob@example.com']
  ];

  for (const [modulename, projectname, submodule_name, userEmail] of rows) {
    await sequelize.query(
      'DELETE am FROM allocatemodules am ' +
        'JOIN modules m ON am.modules_id = m.id ' +
        'JOIN project p ON am.project_id = p.id ' +
        'JOIN submodules s ON am.sub_module_id = s.id ' +
        'JOIN `user` u ON am.user_id = u.id ' +
        'WHERE m.modulename = ? AND p.projectname = ? AND s.submodule_name = ? AND u.email = ?',
      { replacements: [modulename, projectname, submodule_name, userEmail] }
    );
  }
}; 