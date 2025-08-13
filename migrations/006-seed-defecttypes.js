// Seed initial Defect Type data using a plain sequelize connection.
// Works with @sequelize/core v7 via sequelize.query

module.exports.up = async (sequelize) => {
  const inserts = [
    ['Functional'],
    ['UI'],
    ['Performance'],
    ['Security'],
    ['Compatibility']
  ];

  for (const [defect_type_name] of inserts) {
    await sequelize.query(
      'INSERT INTO defecttype (defect_type_name) VALUES (?)',
      { replacements: [defect_type_name] }
    );
  }
};

module.exports.down = async (sequelize) => {
  const names = ['Functional', 'UI', 'Performance', 'Security', 'Compatibility'];
  await sequelize.query(
    `DELETE FROM \`defecttype\` WHERE \`defect_type_name\` IN (${names.map(() => '?').join(',')})`,
    { replacements: names }
  );
}; 