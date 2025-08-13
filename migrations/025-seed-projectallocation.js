// Seed ProjectAllocation using plain sequelize connection with FK resolution.

module.exports.up = async (sequelize) => {
  const rows = [
    ['alice@example.com', 'Acme Platform', 'Project Manager', 100, '2024-03-01', '2025-12-31'],
    ['bob@example.com', 'Acme Platform', 'Developer', 80, '2024-03-01', '2025-12-31']
  ];

  for (const [userEmail, projectname, roleName, allocation_percentage, start_date, end_date] of rows) {
    await sequelize.query(
      'INSERT INTO projectallocation (allocation_percentage, end_date, start_date, project_id, role_id, user_id) ' +
        'SELECT ?, ?, ?, p.id, r.id, u.id FROM project p ' +
        'JOIN role r ' +
        'JOIN `user` u ' +
        'WHERE p.projectname = ? AND r.role_name = ? AND u.email = ?',
      { replacements: [allocation_percentage, end_date, start_date, projectname, roleName, userEmail] }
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
      'DELETE pa FROM projectallocation pa ' +
        'JOIN project p ON pa.project_id = p.id ' +
        'JOIN role r ON pa.role_id = r.id ' +
        'JOIN `user` u ON pa.user_id = u.id ' +
        'WHERE p.projectname = ? AND r.role_name = ? AND u.email = ?',
      { replacements: [projectname, roleName, userEmail] }
    );
  }
}; 