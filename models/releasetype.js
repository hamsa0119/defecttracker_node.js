const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const releasetype = sequelize.define('releasetype', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  release_type_name: {
    type: DataTypes.STRING,
    allowNull: false
  }

   }, {
  tableName: 'releasetype',   // Explicit table name
  timestamps: false        // Disable createdAt and updatedAt
  // Add more fields if needed
});

module.exports = releasetype;
