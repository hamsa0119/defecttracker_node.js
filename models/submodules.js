const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const submodules = sequelize.define('submodules', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },

  submodule_id: {
     type: DataTypes.STRING,
        allowNull: false
  },

  submodule_name: {
     type: DataTypes.STRING,
        allowNull: false
  },
   module_id: {
     type: DataTypes.INTEGER,
        allowNull: false
  },
   }, {
  tableName: 'submodules',   // Explicit table name
  timestamps: false        // Disable createdAt and updatedAt
});

//   // Set up the association
// // Make sure submodule is required at the top if not already
// const modules = require('./modules');
// // const submodule = require('./submodule');
// submodules.belongsTo(modules, {
//   foreignKey: 'moduleid',
//   as: 'module',
// });

module.exports = submodules;
