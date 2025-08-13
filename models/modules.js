const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const modules = sequelize.define('modules', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },

  module_id: {
     type: DataTypes.INTEGER,
        allowNull: false
  },

  modulename: {
     type: DataTypes.STRING,
        allowNull: false
  },
   project_id: {
     type: DataTypes.INTEGER,
        allowNull: false
  },
   }, {
  tableName: 'modules',   // Explicit table name
  timestamps: false        // Disable createdAt and updatedAt
});

//   // Set up the association
// // Make sure Designation is required at the top if not already
// const project = require('./project');
// // const Designation = require('./Designation');
// modules.belongsTo(project, {
//   foreignKey: 'projectid',
//   as: 'project',

// });

module.exports = modules;
