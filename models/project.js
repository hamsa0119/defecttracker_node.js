
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const project = sequelize.define('project', {
     id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
    clientname: {
        type: DataTypes.STRING,
        allowNull: false
    },
    country: {
        type: DataTypes.STRING,
        allowNull: false
    },
    description: {
        type: DataTypes.STRING
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: {
            isEmail: true
        }
    },
    end_date: {
        type: DataTypes.DATE,
        allowNull: false
    },
    kloc: {
        type: DataTypes.DOUBLE,
        allowNull: false
    },
    phoneno: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    projectid: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    projectname: {
        type: DataTypes.STRING,
        allowNull: false
    },
    projectstatus: {
        type: DataTypes.STRING,
        allowNull: false
    },
     start_date: {
        type: DataTypes.DATE,
        allowNull: false
    },
    state: {
        type: DataTypes.STRING,
        allowNull: false
    },
    user_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    }

    }, {
  tableName: 'project',   // Explicit table name
  timestamps: false        // Disable createdAt and updatedAt
});

// // Set up the association
// // Make sure User is required at the top if not already
// const User = require('./User');
// // const Designation = require('./Designation');
// project.belongsTo(User, {
//   foreignKey: 'userid',
//   as: 'user',
// });


module.exports = project;