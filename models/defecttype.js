const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const defecttype = sequelize.define('defecttype', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  defect_type_name: {
    type: DataTypes.STRING,
    allowNull: false
  }

  }, {
  tableName: 'defecttype',   // Explicit table name
  timestamps: false        // Disable createdAt and updatedAt

  // Add more fields if needed
});

module.exports = defecttype;
