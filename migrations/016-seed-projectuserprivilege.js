// Seed initial Project-User-Privilege mappings using a plain sequelize connection.
// Resolves privilege_id by name, project_id by projectname, and user_id by email.

module.exports.up = async (sequelize) => {
  const rows = [
    ['Acme Platform', 'alice@example.com', 'Manage Projects'],
    ['Acme Platform', 'bob@example.com', 'Read']
  ];

  for (const [projectname, userEmail, privilegeName] of rows) {
    await sequelize.query(
      'INSERT INTO projectuserprivilege (project_id, user_id, privilege_id) ' +
        'SELECT p.id, u.id, pr.id FROM project p JOIN `user` u JOIN privilege pr ' +
        'WHERE p.projectname = ? AND u.email = ? AND pr.privilege_name = ?',
      { replacements: [projectname, userEmail, privilegeName] }
    );
  }
};

module.exports.down = async (sequelize) => {
  const rows = [
    ['Acme Platform', 'alice@example.com', 'Manage Projects'],
    ['Acme Platform', 'bob@example.com', 'Read']
  ];

  for (const [projectname, userEmail, privilegeName] of rows) {
    await sequelize.query(
      'DELETE pup FROM projectuserprivilege pup ' +
        'JOIN project p ON pup.project_id = p.id ' +
        'JOIN `user` u ON pup.user_id = u.id ' +
        'JOIN privilege pr ON pup.privilege_id = pr.id ' +
        'WHERE p.projectname = ? AND u.email = ? AND pr.privilege_name = ?',
      { replacements: [projectname, userEmail, privilegeName] }
    );
  }
}; 