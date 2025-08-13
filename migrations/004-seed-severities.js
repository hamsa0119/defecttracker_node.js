// Seed initial Severity data using a plain sequelize connection.
// Works with @sequelize/core v7 via sequelize.query

module.exports.up = async (sequelize) => {
  const inserts = [
    ['#2ecc71', 'Minor', '1'],
    ['#f39c12', 'Major', '2'],
    ['#e74c3c', 'Critical', '3'],
    ['#8e44ad', 'Blocker', '4']
  ];

  for (const [severity_color, severity_name, weight] of inserts) {
    await sequelize.query(
      'INSERT INTO severity (severity_color, severity_name, weight) VALUES (?, ?, ?)',
      { replacements: [severity_color, severity_name, weight] }
    );
  }
};

module.exports.down = async (sequelize) => {
  const names = ['Minor', 'Major', 'Critical', 'Blocker'];
  await sequelize.query(
    `DELETE FROM \`severity\` WHERE \`severity_name\` IN (${names.map(() => '?').join(',')})`,
    { replacements: names }
  );
}; 