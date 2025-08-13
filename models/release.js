
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const release = sequelize.define('release', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  release_id: {
    type: DataTypes.STRING,
    allowNull: false
  },
  release_name: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  release_date: {
    type: DataTypes.DATE,
    allowNull: false
  },
  status: {
    type: DataTypes.BOOLEAN,
    allowNull: false
  },
  project_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  release_type_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  }
  
  
}, {
  tableName: 'release',   // Explicit table name
  timestamps: false        // Disable createdAt and updatedAt
});

// // Type association removed because './type' model does not exist
// release.belongsTo(project, {
//   foreignKey: 'project_id',
//   as: 'project',
// });
// release.belongsTo(releasetype, {
//   foreignKey: 'release_type_id',
//   as: 'releasetype',
// });



module.exports = release;
