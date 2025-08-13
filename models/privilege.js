const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const privilege = sequelize.define('privilege', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  privilege_name: {
    type: DataTypes.STRING,
    allowNull: false
  }

  }, {
  tableName: 'privilege',   // Explicit table name
  timestamps: false        // Disable createdAt and updatedAt

  // Add more fields if needed
});

module.exports = privilege;
