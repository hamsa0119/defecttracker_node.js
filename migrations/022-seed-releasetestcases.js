// Seed ReleaseTestcases using plain sequelize connection with FK resolution.

module.exports.up = async (sequelize) => {
  const rows = [
    ['RTC-001', 'Login scenario regression', '2024-07-01', '10:00:00', 'alice@example.com', 'REL-001', 5001],
    ['RTC-002', 'Invoice totals verification', '2024-07-16', '14:30:00', 'bob@example.com', 'REL-002', 5002]
  ];

  for (const [release_testcase_id, description, test_date, test_time, ownerEmail, release_id, testcase_id] of rows) {
    await sequelize.query(
      'INSERT INTO releasetestcase (release_testcase_id, description, test_date, test_time, owner_id, release_id, testcase_id) ' +
        'SELECT ?, ?, ?, ?, u.id, r.id, t.id FROM `user` u ' +
        'JOIN `release` r ' +
        'JOIN testcase t ' +
        'WHERE u.email = ? AND r.release_id = ? AND t.testcase_id = ?',
      { replacements: [release_testcase_id, description, test_date, test_time, ownerEmail, release_id, testcase_id] }
    );
  }
};

module.exports.down = async (sequelize) => {
  const codes = ['RTC-001', 'RTC-002'];
  await sequelize.query(
    `DELETE FROM \`releasetestcase\` WHERE \`release_testcase_id\` IN (${codes.map(() => '?').join(',')})`,
    { replacements: codes }
  );
}; 