
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const defecthistory = sequelize.define('defecthistory', {
        id: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true
    },
    assigned_by: {
        type: DataTypes.STRING,
        allowNull: false
    },
    assigned_to: {
        type: DataTypes.STRING,
        allowNull: false
    },
    defectdate: {
        type: DataTypes.DATE
    },
    
    defect_ref_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    defectstatus: {
        type: DataTypes.STRING,
        allowNull: false
    },
    defecttime: {
        type: DataTypes.TIME,
        allowNull: false
    },
    previous_status: {
        type: DataTypes.STRING,
        allowNull: false
    },
    record_status: {
        type: DataTypes.STRING,
        allowNull: false
    },
    release_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    defect_id: {
        type: DataTypes.BIGINT,
        allowNull: false
    }

    }, {
  tableName: 'defecthistory',   // Explicit table name
  timestamps: false        // Disable createdAt and updatedAt
});


module.exports = defecthistory;