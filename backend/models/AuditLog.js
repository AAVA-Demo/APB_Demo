const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/databaseConfig');
const User = require('./User');

const AuditLog = sequelize.define('audit_logs', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  userId: {
    type: DataTypes.UUID,
    allowNull: true,
    field: 'user_id',
    references: {
      model: User,
      key: 'id'
    }
  },
  eventType: {
    type: DataTypes.STRING(100),
    allowNull: false,
    field: 'event_type'
  },
  eventData: {
    type: DataTypes.JSONB,
    allowNull: true,
    field: 'event_data'
  },
  ipAddress: {
    type: DataTypes.STRING(45),
    allowNull: true,
    field: 'ip_address'
  },
  userAgent: {
    type: DataTypes.TEXT,
    allowNull: true,
    field: 'user_agent'
  },
  region: {
    type: DataTypes.ENUM('IN', 'EU'),
    allowNull: true
  },
  timestamp: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW
  }
}, {
  indexes: [
    {
      fields: ['user_id']
    },
    {
      fields: ['event_type']
    },
    {
      fields: ['timestamp']
    }
  ],
  timestamps: false
});

// Define associations
AuditLog.belongsTo(User, { foreignKey: 'userId' });
User.hasMany(AuditLog, { foreignKey: 'userId' });

module.exports = AuditLog;