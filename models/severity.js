const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const severity = sequelize.define('severity', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  severity_color: {
    type: DataTypes.STRING,
    allowNull: false
  },
   severity_name: {
    type: DataTypes.STRING,
    allowNull: false
  },
   weight: {
    type: DataTypes.STRING,
    allowNull: false
  }

   }, {
  tableName: 'severity',   // Explicit table name
  timestamps: false        // Disable createdAt and updatedAt
  // Add more fields if needed
  // Add more fields if needed
});

module.exports = severity;
