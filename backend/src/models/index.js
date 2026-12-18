const { Sequelize } = require('sequelize');
const logger = require('../utils/logger');

// Initialize Sequelize
const sequelize = new Sequelize(process.env.DATABASE_URL, {
  dialect: 'postgres',
  logging: (msg) => logger.debug(msg),
  pool: {
    min: parseInt(process.env.DB_POOL_MIN) || 2,
    max: parseInt(process.env.DB_POOL_MAX) || 10,
    acquire: 30000,
    idle: 10000
  },
  dialectOptions: {
    ssl: process.env.DB_SSL === 'true' ? {
      require: true,
      rejectUnauthorized: false
    } : false
  }
});

// Import models
const User = require('./User')(sequelize);
const PasswordResetToken = require('./PasswordResetToken')(sequelize);
const Appointment = require('./Appointment')(sequelize);
const AuditLog = require('./AuditLog')(sequelize);

// Define associations
User.hasMany(PasswordResetToken, {
  foreignKey: 'userId',
  as: 'resetTokens'
});
PasswordResetToken.belongsTo(User, {
  foreignKey: 'userId'
});

User.hasMany(Appointment, {
  foreignKey: 'userId',
  as: 'appointments'
});
Appointment.belongsTo(User, {
  foreignKey: 'userId'
});

User.hasMany(AuditLog, {
  foreignKey: 'userId',
  as: 'auditLogs'
});
AuditLog.belongsTo(User, {
  foreignKey: 'userId'
});

module.exports = {
  sequelize,
  User,
  PasswordResetToken,
  Appointment,
  AuditLog
};