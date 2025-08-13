// Seed initial User data using a plain sequelize connection.
// Resolves designation_id by designation name via SELECT.

module.exports.up = async (sequelize) => {
  const inserts = [
    {
      firstName: 'Alice',
      lastName: 'Smith',
      email: 'alice@example.com',
      password: 123456,
      phoneno: 1234567890,
      usergender: 'Female',
      userid: 1001,
      userstatus: 'Active',
      joindate: '2024-01-10',
      designationName: 'Software Engineer'
    },
    {
      firstName: 'Bob',
      lastName: 'Johnson',
      email: 'bob@example.com',
      password: 123456,
      phoneno: 1987654321,
      usergender: 'Male',
      userid: 1002,
      userstatus: 'Active',
      joindate: '2024-02-15',
      designationName: 'Senior Software Engineer'
    }
  ];

  for (const row of inserts) {
    await sequelize.query(
      'INSERT INTO `user` ' +
        '(`firstName`, `joindate`, `lastName`, `email`, `password`, `phoneno`, `usergender`, `userid`, `userstatus`, `designation_id`) ' +
        'SELECT ?, ?, ?, ?, ?, ?, ?, ?, ?, d.id FROM designation d WHERE d.designation = ?',
      {
        replacements: [
          row.firstName,
          row.joindate,
          row.lastName,
          row.email,
          row.password,
          row.phoneno,
          row.usergender,
          row.userid,
          row.userstatus,
          row.designationName
        ]
      }
    );
  }
};

module.exports.down = async (sequelize) => {
  const emails = ['alice@example.com', 'bob@example.com'];
  await sequelize.query(
    `DELETE FROM \`user\` WHERE \`email\` IN (${emails.map(() => '?').join(',')})`,
    { replacements: emails }
  );
}; 