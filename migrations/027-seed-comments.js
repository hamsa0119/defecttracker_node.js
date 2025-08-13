// Seed Comments using plain sequelize connection with FK resolution.

module.exports.up = async (sequelize) => {
  const rows = [
    ['alice@example.com', 'DEF-0001-NEW', 'This is a critical issue that needs immediate attention', 'comment1.txt'],
    ['bob@example.com', 'DEF-0002', 'Working on this issue, will update soon', 'comment2.txt']
  ];

  for (const [userEmail, defectId, comment, attachment] of rows) {
    await sequelize.query(
      'INSERT INTO comments (attachment, comment, defect_id, user_id) ' +
        'SELECT ?, ?, d.id, u.id FROM defect d ' +
        'JOIN `user` u ' +
        'WHERE d.defect_id = ? AND u.email = ?',
      { replacements: [attachment, comment, defectId, userEmail] }
    );
  }
};

module.exports.down = async (sequelize) => {
  const comments = [
    'This is a critical issue that needs immediate attention',
    'Working on this issue, will update soon'
  ];

  await sequelize.query(
    `DELETE FROM \`comments\` WHERE \`comment\` IN (${comments.map(() => '?').join(',')})`,
    { replacements: comments }
  );
}; 