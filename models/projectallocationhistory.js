
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const ProjectAllocationHistory = sequelize.define('projectallocationhistory', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  enddate: {
    type: DataTypes.DATE,
    allowNull: false
  },
  percentage: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  start_date: {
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
  role_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  user_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  }
}, {
  tableName: 'projectallocationhistory',   // Explicit table name
  timestamps: false        // Disable createdAt and updatedAt
});

// ProjectAllocationHistory.belongsTo(project, {
//   foreignKey: 'project_id',
//   as: 'project',
// });
// ProjectAllocationHistory.belongsTo(role, {
//   foreignKey: 'role_id',
//   as: 'role',
// });
// const User = require('./User');
// ProjectAllocationHistory.belongsTo(User, {
//   foreignKey: 'user_id',
//   as: 'user',
// });


module.exports = ProjectAllocationHistory;
