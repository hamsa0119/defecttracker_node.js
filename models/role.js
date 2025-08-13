const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const role = sequelize.define('role', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  role_name: {
    type: DataTypes.STRING,
    allowNull: false
  }
   }, {
  tableName: 'role',   // Explicit table name
  timestamps: false        // Disable createdAt and updatedAt
  // Add more fields if needed
  // Add more fields if needed
});

module.exports = role;
