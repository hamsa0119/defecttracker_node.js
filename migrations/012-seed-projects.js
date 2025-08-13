// Seed initial Project data using a plain sequelize connection.
// Resolves user_id by user email via SELECT.

module.exports.up = async (sequelize) => {
  const inserts = [
    {
      clientname: 'Acme Corp',
      country: 'US',
      description: 'Internal platform',
      email: 'contact@acme.example',
      end_date: '2025-12-31',
      kloc: 120.5,
      phoneno: 1112223333,
      projectid: 2001,
      projectname: 'Acme Platform',
      projectstatus: 'Active',
      start_date: '2024-03-01',
      state: 'CA',
      userEmail: 'alice@example.com'
    }
  ];

  for (const p of inserts) {
    await sequelize.query(
      'INSERT INTO `project` ' +
        '(`clientname`, `country`, `description`, `email`, `end_date`, `kloc`, `phoneno`, `projectid`, `projectname`, `projectstatus`, `start_date`, `state`, `user_id`) ' +
        'SELECT ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, u.id FROM `user` u WHERE u.email = ?',
      {
        replacements: [
          p.clientname,
          p.country,
          p.description,
          p.email,
          p.end_date,
          p.kloc,
          p.phoneno,
          p.projectid,
          p.projectname,
          p.projectstatus,
          p.start_date,
          p.state,
          p.userEmail
        ]
      }
    );
  }
};

module.exports.down = async (sequelize) => {
  const ids = [2001];
  await sequelize.query(
    `DELETE FROM \`project\` WHERE \`projectid\` IN (${ids.map(() => '?').join(',')})`,
    { replacements: ids }
  );
}; 