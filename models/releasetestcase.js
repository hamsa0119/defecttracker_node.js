
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const releasetestcase = sequelize.define('releasetestcase', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  description: {
    type: DataTypes.STRING,
    allowNull: false
  },
  release_testcase_id: {
    type: DataTypes.STRING,
    allowNull: false
  },
  test_date: {
    type: DataTypes.DATE,
    allowNull: false
  },
  test_time: {
    type: DataTypes.TIME,
    allowNull: false
  },
  owner_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  release_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  testcase_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  }
  
}, {
  tableName: 'releasetestcase',   // Explicit table name
  timestamps: false        // Disable createdAt and updatedAt
});

// const User = require('./User');
// const release = require('./release');
// const testcase = require('./testcase');
// releasetestcase.belongsTo(User, {
//   foreignKey: 'owner_id',
//   as: 'owner',
// });
// releasetestcase.belongsTo(release, {
//   foreignKey: 'release_id',
//   as: 'release',
// });
// releasetestcase.belongsTo(testcase, {
//   foreignKey: 'testcase_id',
//   as: 'testcase',
// });


module.exports = releasetestcase;
