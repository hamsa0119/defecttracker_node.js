// Seed Bench using plain sequelize connection with FK resolution.

module.exports.up = async (sequelize) => {
  const rows = [
    ['alice@example.com', 0, 1, 'B-AL-01'],
    ['bob@example.com', 1, 0, 'B-BO-02']
  ];

  for (const [userEmail, allocated, availability, bench_id] of rows) {
    await sequelize.query(
      'INSERT INTO bench (allocated, availability, bench_id, user_id) ' +
        'SELECT ?, ?, ?, u.id FROM `user` u WHERE u.email = ?',
      { replacements: [allocated, availability, bench_id, userEmail] }
    );
  }
};

module.exports.down = async (sequelize) => {
  const benchIds = ['B-AL-01', 'B-BO-02'];
  await sequelize.query(
    `DELETE FROM \`bench\` WHERE \`bench_id\` IN (${benchIds.map(() => '?').join(',')})`,
    { replacements: benchIds }
  );
}; 