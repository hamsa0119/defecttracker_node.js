
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database.js');

const groupprivilege = sequelize.define('groupprivilege', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  privilege_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  role_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  }
  
}, {
  tableName: 'groupprivilege',   // Explicit table name
  timestamps: false        // Disable createdAt and updatedAt
});

// groupprivilege.belongsTo(privilege, {
//   foreignKey: 'privilege_id',
//   as: 'privilege',
// });
// groupprivilege.belongsTo(role, {
//   foreignKey: 'role_id',
//   as: 'role',
// });



module.exports = groupprivilege;
