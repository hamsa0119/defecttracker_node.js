// Seed initial Group Privilege mappings using a plain sequelize connection.
// Resolves role_id and privilege_id by name via SELECT.

module.exports.up = async (sequelize) => {
  const pairs = [
    ['Admin', 'Create'],
    ['Admin', 'Read'],
    ['Admin', 'Update'],
    ['Admin', 'Delete'],
    ['Admin', 'Manage Users'],
    ['Admin', 'Manage Projects'],
    ['Project Manager', 'Read'],
    ['Project Manager', 'Manage Projects'],
    ['Developer', 'Read'],
    ['Developer', 'Update'],
    ['QA', 'Read'],
    ['Client', 'Read']
  ];

  for (const [roleName, privilegeName] of pairs) {
    await sequelize.query(
      'INSERT INTO groupprivilege (privilege_id, role_id) ' +
      'SELECT p.id, r.id FROM privilege p JOIN role r ' +
      'WHERE p.privilege_name = ? AND r.role_name = ?',
      { replacements: [privilegeName, roleName] }
    );
  }
};

module.exports.down = async (sequelize) => {
  const pairs = [
    ['Admin', 'Create'],
    ['Admin', 'Read'],
    ['Admin', 'Update'],
    ['Admin', 'Delete'],
    ['Admin', 'Manage Users'],
    ['Admin', 'Manage Projects'],
    ['Project Manager', 'Read'],
    ['Project Manager', 'Manage Projects'],
    ['Developer', 'Read'],
    ['Developer', 'Update'],
    ['QA', 'Read'],
    ['Client', 'Read']
  ];

  for (const [roleName, privilegeName] of pairs) {
    await sequelize.query(
      'DELETE gp FROM groupprivilege gp ' +
      'JOIN privilege p ON gp.privilege_id = p.id ' +
      'JOIN role r ON gp.role_id = r.id ' +
      'WHERE p.privilege_name = ? AND r.role_name = ?',
      { replacements: [privilegeName, roleName] }
    );
  }
}; 