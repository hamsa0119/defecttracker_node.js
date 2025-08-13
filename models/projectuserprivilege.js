
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const projectuserprivilege = sequelize.define('projectuserprivilege', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  privilege_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  project_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  user_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  }
}, {
  tableName: 'projectuserprivilege',   // Explicit table name
  timestamps: false        // Disable createdAt and updatedAt
});



module.exports = projectuserprivilege;
