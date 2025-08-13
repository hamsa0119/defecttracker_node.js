
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const projectallocation = sequelize.define('projectallocation', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  allocation_percentage: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  end_date: {
    type: DataTypes.DATE,
    allowNull: false
  },
  start_date: {
    type: DataTypes.DATE,
    allowNull: false
  },
  project_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  role_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  user_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  }
}, {
  tableName: 'projectallocation',   // Explicit table name
  timestamps: false        // Disable createdAt and updatedAt
});


module.exports = projectallocation;
