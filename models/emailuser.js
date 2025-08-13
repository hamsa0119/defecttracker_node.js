const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const emailuser = sequelize.define('emailuser', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },

  defect_email_status: {
     type: DataTypes.INTEGER,
        allowNull: false
  },

  module_allocation_email_status : {
     type: DataTypes.BOOLEAN,
        allowNull: false
  },
   project_allocation_email_status : {
     type: DataTypes.BOOLEAN,
        allowNull: false
  },
   submodule_allocation_email_status : {
     type: DataTypes.BOOLEAN,
        allowNull: false
  },

   user_id: {
     type: DataTypes.INTEGER,
        allowNull: false
  },
   }, {
  tableName: 'emailuser',   // Explicit table name
  timestamps: false        // Disable createdAt and updatedAt
});

//   // Set up the association
// // Make sure emailuser is required at the top if not already
// const User = require('./User');
// // const emailuser = require('./emailuser');
// emailuser.belongsTo(User, {
//   foreignKey: 'userid',
//   as: 'user',
// });

module.exports = emailuser;
