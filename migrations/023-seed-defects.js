// Seed Defects using plain sequelize connection with FK resolution.

module.exports.up = async (sequelize) => {
  const rows = [
    ['DEF-0002', 'Login fails on wrong password', 0, 'Enter wrong password -> click login', 'alice@example.com', 'bob@example.com', 'RTC-002', 'login_err_2.png'],
    ['DEF-0003', 'Invoice total off by 1 cent', 1, 'Add multiple items -> generate invoice -> check total', 'bob@example.com', 'alice@example.com', 'RTC-003', 'invoice_delta.png']
  ];

  for (const [defect_id, description, re_open_count, steps, assignedByEmail, assignedToEmail, release_testcase_code, attachment] of rows) {
    await sequelize.query(
      'INSERT INTO defect (defect_id, description, re_open_count, steps, assigned_by, assigned_to, release_test_case_id, attachment) ' +
        'SELECT ?, ?, ?, ?, ab.id, at.id, rtc.id, ? ' +
        'FROM `user` ab ' +
        'CROSS JOIN `user` at ' +
        'CROSS JOIN releasetestcase rtc ' +
        'WHERE ab.email = ? AND at.email = ? AND rtc.release_testcase_id = ?',
      { replacements: [defect_id, description, re_open_count, steps, attachment, assignedByEmail, assignedToEmail, release_testcase_code] }
    );
  }
};

module.exports.down = async (sequelize) => {
  const ids = ['DEF-0002', 'DEF-0003'];
  await sequelize.query(
    `DELETE FROM \`defect\` WHERE \`defect_id\` IN (${ids.map(() => '?').join(',')})`,
    { replacements: ids }
  );
}; 