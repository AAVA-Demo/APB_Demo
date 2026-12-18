const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/databaseConfig');
const User = require('./User');

const ResetToken = sequelize.define('reset_tokens', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  userId: {
    type: DataTypes.UUID,
    allowNull: false,
    field: 'user_id',
    references: {
      model: User,
      key: 'id'
    }
  },
  token: {
    type: DataTypes.STRING(255),
    allowNull: false,
    unique: true
  },
  expiresAt: {
    type: DataTypes.DATE,
    allowNull: false,
    field: 'expires_at'
  },
  used: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: false
  },
  createdAt: {
    type: DataTypes.DATE,
    allowNull: false,
    field: 'created_at'
  }
}, {
  indexes: [
    {
      unique: true,
      fields: ['token']
    },
    {
      fields: ['expires_at']
    },
    {
      fields: ['user_id']
    }
  ],
  updatedAt: false
});

// Define associations
ResetToken.belongsTo(User, { foreignKey: 'userId' });
User.hasMany(ResetToken, { foreignKey: 'userId' });

module.exports = ResetToken;