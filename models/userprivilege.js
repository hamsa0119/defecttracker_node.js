
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database.js');

const userprivilege = sequelize.define('userprivilege', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },

  privilege_id: {
     type: DataTypes.INTEGER,
        allowNull: false
  },

  project_id: {
     type: DataTypes.INTEGER,
        allowNull: false
  },
   user_id: {
     type: DataTypes.INTEGER,
        allowNull: false
  },
   }, {
  tableName: 'userprivilege',   // Explicit table name
  timestamps: false        // Disable createdAt and updatedAt
});

//   // Set up the association
// // Make sure userprivilege is required at the top if not already
// const privilege = require('./privilege.js');
// // const userprivilege = require('./userprivilege');
// userprivilege.belongsTo(privilege, {
//   foreignKey: 'privilege_id',
//   as: 'privilege',
// });
//    // Set up the association
// // Make sure userprivilege is required at the top if not already
// userprivilege.belongsTo(project, {
//   foreignKey: 'project_id',
//   as: 'project',
// });

//    // Set up the association
// // Make sure userprivilege is required at the top if not already
// const User = require('./User.js');
// userprivilege.belongsTo(User, {
//   foreignKey: 'userid',
//   as: 'user',
// });

module.exports = userprivilege;
