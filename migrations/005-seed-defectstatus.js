// Seed initial Defect Status data using a plain sequelize connection.
// Works with @sequelize/core v7 via sequelize.query

module.exports.up = async (sequelize) => {
  const inserts = [
    ['#95a5a6', 'Open'],
    ['#3498db', 'In Progress'],
    ['#2ecc71', 'Resolved'],
    ['#9b59b6', 'Reopened'],
    ['#7f8c8d', 'Deferred'],
    ['#34495e', 'Closed']
  ];

  for (const [color_code, defect_status_name] of inserts) {
    await sequelize.query(
      'INSERT INTO defectstatus (color_code, defect_status_name) VALUES (?, ?)',
      { replacements: [color_code, defect_status_name] }
    );
  }
};

module.exports.down = async (sequelize) => {
  const names = ['Open', 'In Progress', 'Resolved', 'Reopened', 'Deferred', 'Closed'];
  await sequelize.query(
    `DELETE FROM \`defectstatus\` WHERE \`defect_status_name\` IN (${names.map(() => '?').join(',')})`,
    { replacements: names }
  );
}; 