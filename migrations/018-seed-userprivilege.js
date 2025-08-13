// Seed UserPrivilege using plain sequelize connection with FK resolution.

module.exports.up = async (sequelize) => {
  const rows = [
    ['alice@example.com', 'Acme Platform', 'Manage Projects'],
    ['bob@example.com', 'Acme Platform', 'Read']
  ];

  for (const [userEmail, projectname, privilegeName] of rows) {
    await sequelize.query(
      'INSERT INTO userprivilege (user_id, project_id, privilege_id) ' +
        'SELECT u.id, p.id, pr.id FROM `user` u ' +
        'JOIN project p ' +
        'JOIN privilege pr ' +
        'WHERE u.email = ? AND p.projectname = ? AND pr.privilege_name = ?',
      { replacements: [userEmail, projectname, privilegeName] }
    );
  }
};

module.exports.down = async (sequelize) => {
  const rows = [
    ['alice@example.com', 'Acme Platform', 'Manage Projects'],
    ['bob@example.com', 'Acme Platform', 'Read']
  ];

  for (const [userEmail, projectname, privilegeName] of rows) {
    await sequelize.query(
      'DELETE up FROM userprivilege up ' +
        'JOIN `user` u ON up.user_id = u.id ' +
        'JOIN project p ON up.project_id = p.id ' +
        'JOIN privilege pr ON up.privilege_id = pr.id ' +
        'WHERE u.email = ? AND p.projectname = ? AND pr.privilege_name = ?',
      { replacements: [userEmail, projectname, privilegeName] }
    );
  }
}; 