// Seed DefectHistory using plain sequelize connection with FK resolution.

module.exports.up = async (sequelize) => {
  const rows = [
    ['alice@example.com', 'bob@example.com', 'Open', 'None', 'New', '2024-07-01', '10:05:00', 'REL-001', 'DEF-0001-NEW'],
    ['bob@example.com', 'alice@example.com', 'Resolved', 'Open', 'Updated', '2024-07-16', '15:00:00', 'REL-002', 'DEF-0002']
  ];

  for (const [assigned_by, assigned_to, defectstatus, previous_status, record_status, defectdate, defecttime, release_code, defect_code] of rows) {
    await sequelize.query(
      'INSERT INTO defecthistory (assigned_by, assigned_to, defectdate, defect_ref_id, defectstatus, defecttime, previous_status, record_status, release_id, defect_id) ' +
        'SELECT ?, ?, ?, d.id, ?, ?, ?, ?, r.id, d.id ' +
        'FROM `release` r JOIN defect d WHERE r.release_id = ? AND d.defect_id = ?',
      { replacements: [assigned_by, assigned_to, defectdate, defectstatus, defecttime, previous_status, record_status, release_code, defect_code] }
    );
  }
};

module.exports.down = async (sequelize) => {
  const statuses = ['Open', 'Resolved'];
  await sequelize.query(
    `DELETE FROM \`defecthistory\` WHERE \`defectstatus\` IN (${statuses.map(() => '?').join(',')})`,
    { replacements: statuses }
  );
}; 