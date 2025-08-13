const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const defectstatus = sequelize.define('defectstatus', {
   color_code: {
    type: DataTypes.STRING,
    allowNull: false
  },
  defect_status_name: {
    type: DataTypes.STRING,
    allowNull: false
  }

  }, {
  tableName: 'defectstatus',   // Explicit table name
  timestamps: false        // Disable createdAt and updatedAt

  // Add more fields if needed
});

module.exports = defectstatus;
