const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');


const comments = sequelize.define('comments', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  attachment: {
    type: DataTypes.STRING,
    allowNull: false
  },
  comment: {
    type: DataTypes.STRING,
    allowNull: false
  },
  
  defect_id: {
    type: DataTypes.BIGINT,
    allowNull: false
  },
  user_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  }
  
  
}, {
  tableName: 'comments',   // Explicit table name
  timestamps: false        // Disable createdAt and updatedAt
});

// // Type association removed because './type' model does not exist
// comments.belongsTo(defect, {
//   foreignKey: 'defect_id',
//   as: 'defect',
// });
// comments.belongsTo(User, {
//   foreignKey: 'user_id',
//   as: 'User',
// });



module.exports = comments;
