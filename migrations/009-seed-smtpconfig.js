// Seed initial SMTP Config data using a plain sequelize connection.
// Works with @sequelize/core v7 via sequelize.query

module.exports.up = async (sequelize) => {
  const inserts = [
    ['noreply@example.com', 'No Reply', 'SMTP', 'secret', 'smtp.example.com', 587, 'noreply@example.com']
  ];

  for (const [fromemail, fromname, name, password, smtphost, smtpport, username] of inserts) {
    await sequelize.query(
      'INSERT INTO smtpconfig (fromemail, fromname, name, password, smtphost, smtpport, username) VALUES (?, ?, ?, ?, ?, ?, ?)',
      { replacements: [fromemail, fromname, name, password, smtphost, smtpport, username] }
    );
  }
};

module.exports.down = async (sequelize) => {
  const rows = [
    ['noreply@example.com', 'SMTP']
  ];

  for (const [fromemail, name] of rows) {
    await sequelize.query(
      'DELETE FROM `smtpconfig` WHERE `fromemail` = ? AND `name` = ?',
      { replacements: [fromemail, name] }
    );
  }
}; 