
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const smtpconfig = sequelize.define('smtpconfig', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  fromemail: {
    type: DataTypes.STRING,
    allowNull: false
  },
  fromname: {
    type: DataTypes.STRING,
    allowNull: false
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false
  },
  smtphost: {
    type: DataTypes.STRING,
    allowNull: false
  },
  smtpport: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  username: {
    type: DataTypes.STRING,
    allowNull: false
  }
}, {
  tableName: 'smtpconfig',   // Explicit table name
  timestamps: false        // Disable createdAt and updatedAt
});


module.exports = smtpconfig;
