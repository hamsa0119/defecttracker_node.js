// models/User.js
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const bench = sequelize.define('bench', {
    id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
    allocated: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    availability: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    bench_id: {
        type: DataTypes.STRING
    },
   
    user_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    }

    }, {
  tableName: 'bench',   // Explicit table name
  timestamps: false        // Disable createdAt and updatedAt
});


// // Set up the association
// // Make sure user is required at the top if not already
// const User = require('./User');
// // const user = require('./User');
// bench.belongsTo(User, {
//   foreignKey: 'Userid',
//   as: 'user',
// });

module.exports = bench;