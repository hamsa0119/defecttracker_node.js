// Seed ProjectAllocationHistory using plain sequelize connection with FK resolution.

module.exports.up = async (sequelize) => {
  const rows = [
    ['alice@example.com', 'Acme Platform', 'Project Manager', 100, '2024-03-01', '2024-06-30', 1],
    ['bob@example.com', 'Acme Platform', 'Developer', 80, '2024-03-01', '2024-06-30', 1]
  ];

  for (const [userEmail, projectname, roleName, percentage, start_date, enddate, status] of rows) {
    await sequelize.query(
      'INSERT INTO projectallocationhistory (enddate, percentage, start_date, status, project_id, role_id, user_id) ' +
        'SELECT ?, ?, ?, ?, p.id, r.id, u.id FROM project p ' +
        'JOIN role r ' +
        'JOIN `user` u ' +
        'WHERE p.projectname = ? AND r.role_name = ? AND u.email = ?',
      { replacements: [enddate, percentage, start_date, status, projectname, roleName, userEmail] }
    );
  }
};

module.exports.down = async (sequelize) => {
  const rows = [
    ['alice@example.com', 'Acme Platform', 'Project Manager'],
    ['bob@example.com', 'Acme Platform', 'Developer']
  ];

  for (const [userEmail, projectname, roleName] of rows) {
    await sequelize.query(
      'DELETE pah FROM projectallocationhistory pah ' +
        'JOIN project p ON pah.project_id = p.id ' +
        'JOIN role r ON pah.role_id = r.id ' +
        'JOIN `user` u ON pah.user_id = u.id ' +
        'WHERE p.projectname = ? AND r.role_name = ? AND u.email = ?',
      { replacements: [projectname, roleName, userEmail] }
    );
  }
}; 