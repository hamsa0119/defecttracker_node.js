const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Designation = sequelize.define('Designation', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  designation: {
    type: DataTypes.STRING,
    allowNull: false
  }

  }, {
  tableName: 'designation',   // Explicit table name
  timestamps: false        // Disable createdAt and updatedAt

  // Add more fields if needed
});

module.exports = Designation;
