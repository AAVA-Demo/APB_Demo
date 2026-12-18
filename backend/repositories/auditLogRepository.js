const AuditLog = require('../models/AuditLog');
const logger = require('../utils/logger');
const { Op } = require('sequelize');

/**
 * Create audit log entry
 * @param {Object} logData - Log data
 * @returns {Promise<Object>} Created audit log
 */
const createAuditLog = async (logData) => {
  try {
    const auditLog = await AuditLog.create({
      userId: logData.userId || null,
      eventType: logData.eventType,
      eventData: logData.eventData || {},
      ipAddress: logData.ipAddress,
      userAgent: logData.userAgent,
      region: logData.region,
      timestamp: new Date()
    });
    return auditLog;
  } catch (error) {
    logger.error('Error creating audit log:', error);
    throw error;
  }
};

/**
 * Find audit logs by user ID
 * @param {string} userId - User ID
 * @param {Object} options - Query options (limit, offset)
 * @returns {Promise<Array>} Array of audit logs
 */
const findByUserId = async (userId, options = {}) => {
  try {
    const { limit = 100, offset = 0 } = options;
    const logs = await AuditLog.findAll({
      where: { userId },
      order: [['timestamp', 'DESC']],
      limit,
      offset
    });
    return logs;
  } catch (error) {
    logger.error('Error finding audit logs by user ID:', error);
    throw error;
  }
};

/**
 * Find audit logs by event type
 * @param {string} eventType - Event type
 * @param {Object} options - Query options
 * @returns {Promise<Array>} Array of audit logs
 */
const findByEventType = async (eventType, options = {}) => {
  try {
    const { limit = 100, offset = 0, startDate, endDate } = options;
    const where = { eventType };
    
    if (startDate || endDate) {
      where.timestamp = {};
      if (startDate) where.timestamp[Op.gte] = startDate;
      if (endDate) where.timestamp[Op.lte] = endDate;
    }

    const logs = await AuditLog.findAll({
      where,
      order: [['timestamp', 'DESC']],
      limit,
      offset
    });
    return logs;
  } catch (error) {
    logger.error('Error finding audit logs by event type:', error);
    throw error;
  }
};

/**
 * Delete old audit logs based on retention policy
 * @param {number} retentionDays - Number of days to retain
 * @returns {Promise<number>} Number of deleted logs
 */
const deleteOldLogs = async (retentionDays = 90) => {
  try {
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - retentionDays);

    const deletedCount = await AuditLog.destroy({
      where: {
        timestamp: {
          [Op.lt]: cutoffDate
        }
      }
    });
    logger.info(`Deleted ${deletedCount} old audit logs`);
    return deletedCount;
  } catch (error) {
    logger.error('Error deleting old audit logs:', error);
    throw error;
  }
};

module.exports = {
  createAuditLog,
  findByUserId,
  findByEventType,
  deleteOldLogs
};