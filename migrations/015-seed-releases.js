// Seed initial Release data using a plain sequelize connection.
// Resolves project_id by project name and release_type_id by release type name.

module.exports.up = async (sequelize) => {
  const inserts = [
    ['REL-001', 202401, '2024-06-30', 1, 'Acme Platform', 'Major'],
    ['REL-002', 20240101, '2024-07-15', 0, 'Acme Platform', 'Patch']
  ];

  for (const [release_id, release_name, release_date, status, projectname, release_type_name] of inserts) {
    await sequelize.query(
      'INSERT INTO `release` (release_id, release_name, release_date, status, project_id, release_type_id) ' +
        'SELECT ?, ?, ?, ?, p.id, rt.id FROM project p JOIN releasetype rt ' +
        'WHERE p.projectname = ? AND rt.release_type_name = ?',
      { replacements: [release_id, release_name, release_date, status, projectname, release_type_name] }
    );
  }
};

module.exports.down = async (sequelize) => {
  const ids = ['REL-001', 'REL-002'];
  await sequelize.query(
    `DELETE FROM \`release\` WHERE \`release_id\` IN (${ids.map(() => '?').join(',')})`,
    { replacements: ids }
  );
}; 