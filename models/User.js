// models/User.js
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const User = sequelize.define('User', {
    id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
    firstName: {
        type: DataTypes.STRING,
        allowNull: false
    },
    joindate: {
        type: DataTypes.DATE,
        allowNull: false
    },
    lastName: {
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
    password: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    phoneno: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    usergender: {
        type: DataTypes.STRING,
        allowNull: false
    },
    userid: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    userstatus: {
        type: DataTypes.STRING,
        allowNull: false
    },
    designation_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    }

    }, {
  tableName: 'user',   // Explicit table name
  timestamps: false        // Disable createdAt and updatedAt
});




module.exports = User;