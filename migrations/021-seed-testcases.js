// Seed Testcases using plain sequelize connection with FK resolution.

module.exports.up = async (sequelize) => {
  const rows = [
    ['Login works with valid credentials', 'Open login page -> enter valid email/password -> click login', 5001, 'Functional', 'Authentication', 'Acme Platform', 'Minor', 'Login'],
    ['Invoice generation totals correctly', 'Create invoice -> add items -> generate -> verify totals', 5002, 'Functional', 'Billing', 'Acme Platform', 'Major', 'Invoice']
  ];

  for (const [description, steps, testcase_id, defect_type_name, modulename, projectname, severity_name, submodule_name] of rows) {
    await sequelize.query(
      'INSERT INTO testcase (description, steps, testcase_id, type_id, module_id, project_id, severity_id, sub_module_id) ' +
        'SELECT ?, ?, ?, dt.id, m.id, p.id, s.id, sb.id ' +
        'FROM defecttype dt ' +
        'JOIN modules m ' +
        'JOIN project p ' +
        'JOIN severity s ' +
        'JOIN submodules sb ' +
        'WHERE dt.defect_type_name = ? ' +
        'AND m.modulename = ? ' +
        'AND p.projectname = ? ' +
        'AND s.severity_name = ? ' +
        'AND sb.submodule_name = ?',
      { replacements: [description, steps, testcase_id, defect_type_name, modulename, projectname, severity_name, submodule_name] }
    );
  }
};

module.exports.down = async (sequelize) => {
  const ids = [5001, 5002];
  await sequelize.query(
    `DELETE FROM \`testcase\` WHERE \`testcase_id\` IN (${ids.map(() => '?').join(',')})`,
    { replacements: ids }
  );
}; 