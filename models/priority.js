const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const priority = sequelize.define('priority', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  color: {
    type: DataTypes.STRING,
    allowNull: false
  },
   priority: {
    type: DataTypes.STRING,
    allowNull: false
  }
   }, {
  tableName: 'priority',   // Explicit table name
  timestamps: false        // Disable createdAt and updatedAt
  // Add more fields if needed
  // Add more fields if needed
});

module.exports = priority;
