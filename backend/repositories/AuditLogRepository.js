/**
 * Audit Log Repository
 * 
 * Data access layer for audit logs.
 * 
 * @module AuditLogRepository
 */

const { v4: uuidv4 } = require('uuid');

// In-memory storage for demonstration (replace with actual database in production)
const auditLogs = [];

/**
 * Create audit log entry
 * 
 * @param {Object} data - Audit log data
 * @returns {Promise<Object>} Created audit log
 */
const create = async (data) => {
  const auditLog = {
    id: uuidv4(),
    ...data,
    createdAt: new Date()
  };

  auditLogs.push(auditLog);
  return auditLog;
};

/**
 * Find audit logs by criteria
 * 
 * @param {Object} criteria - Search criteria
 * @returns {Promise<Array>} Matching audit logs
 */
const find = async (criteria) => {
  return auditLogs.filter(log => {
    for (const [key, value] of Object.entries(criteria)) {
      if (log[key] !== value) {
        return false;
      }
    }
    return true;
  });
};

module.exports = {
  create,
  find
};