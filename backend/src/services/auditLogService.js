const { AuditLog } = require('../models');
const logger = require('../utils/logger');

class AuditLogService {
  /**
   * Log password reset request
   */
  async logPasswordResetRequest(userId, email, ip, userAgent) {
    return this.createLog({
      eventType: 'PASSWORD_RESET_REQUESTED',
      userId,
      metadata: {
        email,
        timestamp: new Date().toISOString()
      },
      ipAddress: ip,
      userAgent
    });
  }

  /**
   * Log password reset completion
   */
  async logPasswordResetComplete(userId, email, ip, userAgent) {
    return this.createLog({
      eventType: 'PASSWORD_RESET_COMPLETED',
      userId,
      metadata: {
        email,
        timestamp: new Date().toISOString()
      },
      ipAddress: ip,
      userAgent
    });
  }

  /**
   * Log appointment reschedule
   */
  async logAppointmentReschedule(appointmentId, userId, oldDateTime, newDateTime, reason, ip, userAgent) {
    return this.createLog({
      eventType: 'APPOINTMENT_RESCHEDULED',
      userId,
      metadata: {
        appointmentId,
        oldDate: oldDateTime.date,
        oldTime: oldDateTime.time,
        newDate: newDateTime.date,
        newTime: newDateTime.time,
        reason,
        timestamp: new Date().toISOString()
      },
      ipAddress: ip,
      userAgent
    });
  }

  /**
   * Create audit log entry
   */
  async createLog(logData) {
    try {
      const auditLog = await AuditLog.create(logData);
      logger.info('Audit log created', {
        eventType: logData.eventType,
        userId: logData.userId,
        logId: auditLog.id
      });
      return auditLog;
    } catch (error) {
      logger.error('Failed to create audit log', {
        error: error.message,
        eventType: logData.eventType
      });
      // Don't throw - audit logging should not break main flow
      return null;
    }
  }

  /**
   * Get audit logs by user
   */
  async getLogsByUser(userId, filters = {}) {
    try {
      const where = { userId };

      if (filters.eventType) {
        where.eventType = filters.eventType;
      }

      if (filters.startDate || filters.endDate) {
        where.timestamp = {};
        if (filters.startDate) {
          where.timestamp[require('sequelize').Op.gte] = new Date(filters.startDate);
        }
        if (filters.endDate) {
          where.timestamp[require('sequelize').Op.lte] = new Date(filters.endDate);
        }
      }

      const logs = await AuditLog.findAll({
        where,
        order: [['timestamp', 'DESC']],
        limit: filters.limit || 100
      });

      return logs;
    } catch (error) {
      logger.error('Error retrieving audit logs', {
        error: error.message,
        userId
      });
      throw error;
    }
  }

  /**
   * Get audit logs by event type
   */
  async getLogsByEventType(eventType, filters = {}) {
    try {
      const where = { eventType };

      if (filters.startDate || filters.endDate) {
        where.timestamp = {};
        if (filters.startDate) {
          where.timestamp[require('sequelize').Op.gte] = new Date(filters.startDate);
        }
        if (filters.endDate) {
          where.timestamp[require('sequelize').Op.lte] = new Date(filters.endDate);
        }
      }

      const logs = await AuditLog.findAll({
        where,
        order: [['timestamp', 'DESC']],
        limit: filters.limit || 100
      });

      return logs;
    } catch (error) {
      logger.error('Error retrieving audit logs by event type', {
        error: error.message,
        eventType
      });
      throw error;
    }
  }

  /**
   * Clean up old audit logs (scheduled job)
   * TODO: Implement based on retention policy (GAP-04)
   */
  async cleanupOldLogs() {
    try {
      const retentionDays = parseInt(process.env.AUDIT_LOG_RETENTION_DAYS || 90);
      const cutoffDate = new Date();
      cutoffDate.setDate(cutoffDate.getDate() - retentionDays);

      const result = await AuditLog.destroy({
        where: {
          timestamp: {
            [require('sequelize').Op.lt]: cutoffDate
          }
        }
      });

      logger.info(`Cleaned up ${result} old audit logs`);
      return result;
    } catch (error) {
      logger.error('Error cleaning up old audit logs', {
        error: error.message
      });
      throw error;
    }
  }
}

module.exports = new AuditLogService();