// Seed initial Priority data using a plain sequelize connection.
// Works with @sequelize/core v7 via sequelize.query

module.exports.up = async (sequelize) => {
  const inserts = [
    ['#2ecc71', 'Low'],
    ['#f1c40f', 'Medium'],
    ['#e67e22', 'High'],
    ['#e74c3c', 'Critical']
  ];

  for (const [color, priority] of inserts) {
    await sequelize.query(
      'INSERT INTO priority (color, priority) VALUES (?, ?)',
      { replacements: [color, priority] }
    );
  }
};

module.exports.down = async (sequelize) => {
  const names = ['Low', 'Medium', 'High', 'Critical'];
  await sequelize.query(
    `DELETE FROM \`priority\` WHERE \`priority\` IN (${names.map(() => '?').join(',')})`,
    { replacements: names }
  );
}; 