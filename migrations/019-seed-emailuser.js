// Seed EmailUser using plain sequelize connection with FK resolution.

module.exports.up = async (sequelize) => {
  const rows = [
    ['alice@example.com', 1, 1, 1, 1],
    ['bob@example.com', 0, 0, 0, 0]
  ];

  for (const [userEmail, defect_email_status, module_allocation_email_status, project_allocation_email_status, submodule_allocation_email_status] of rows) {
    await sequelize.query(
      'INSERT INTO emailuser (user_id, defect_email_status, module_allocation_email_status, project_allocation_email_status, submodule_allocation_email_status) ' +
        'SELECT u.id, ?, ?, ?, ? FROM `user` u WHERE u.email = ?',
      { replacements: [defect_email_status, module_allocation_email_status, project_allocation_email_status, submodule_allocation_email_status, userEmail] }
    );
  }
};

module.exports.down = async (sequelize) => {
  const emails = ['alice@example.com', 'bob@example.com'];
  for (const email of emails) {
    await sequelize.query(
      'DELETE eu FROM emailuser eu JOIN `user` u ON eu.user_id = u.id WHERE u.email = ?',
      { replacements: [email] }
    );
  }
}; 