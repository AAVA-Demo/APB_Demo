const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/databaseConfig');

const User = sequelize.define('users', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  email: {
    type: DataTypes.STRING(255),
    allowNull: false,
    unique: true,
    validate: {
      isEmail: true
    }
  },
  passwordHash: {
    type: DataTypes.STRING(255),
    allowNull: false,
    field: 'password_hash'
  },
  region: {
    type: DataTypes.ENUM('IN', 'EU'),
    allowNull: false,
    defaultValue: 'IN'
  },
  createdAt: {
    type: DataTypes.DATE,
    allowNull: false,
    field: 'created_at'
  },
  updatedAt: {
    type: DataTypes.DATE,
    allowNull: false,
    field: 'updated_at'
  }
}, {
  indexes: [
    {
      unique: true,
      fields: ['email']
    }
  ]
});

module.exports = User;