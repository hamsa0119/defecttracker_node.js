
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database.js');


const allocatemodules = sequelize.define('allocatemodules', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  modules_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  project_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
   sub_module_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
   user_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  }
  
}, {
  tableName: 'allocatemodules',   // Explicit table name
  timestamps: false        // Disable createdAt and updatedAt
});

// allocatemodules.belongsTo(modules, {
//   foreignKey: 'module_id',
//   as: 'module',
// });
// allocatemodules.belongsTo(project, {
//   foreignKey: 'project_id',
//   as: 'project',
// });
// allocatemodules.belongsTo(submodules, {
//   foreignKey: 'submodules_id',
//   as: 'submodules',
// });
// allocatemodules.belongsTo(User, {
//   foreignKey: 'user_id',
//   as: 'user',
// });




module.exports = allocatemodules;
