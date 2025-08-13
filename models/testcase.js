
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const testcase = sequelize.define('testcase', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  description: {
    type: DataTypes.STRING,
    allowNull: false
  },
  steps: {
    type: DataTypes.STRING,
    allowNull: false
  },
  testcase_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  type_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  module_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  project_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  severity_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  sub_module_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  }
}, {
  tableName: 'testcase',   // Explicit table name
  timestamps: false        // Disable createdAt and updatedAt
});

// Type association removed because './type' model does not exist
// testcase.belongsTo(testcaseModule, {
//   foreignKey: 'module_id',
//   as: 'module',
// });
// testcase.belongsTo(project, {
//   foreignKey: 'project_id',
//   as: 'project',
// });
// const severity = require('./severity');
// testcase.belongsTo(severity, {
//   foreignKey: 'severity_id',
//   as: 'severity',
// });
// const submodule = require('./submodules');
// testcase.belongsTo(submodule, {
//   foreignKey: 'submodule_id',
//   as: 'submodule',
// });

module.exports = testcase;
