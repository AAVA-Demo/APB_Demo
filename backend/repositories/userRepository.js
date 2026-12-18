const User = require('../models/User');
const logger = require('../utils/logger');

/**
 * Find user by email address
 * @param {string} email - User email
 * @returns {Promise<Object|null>} User object or null
 */
const findByEmail = async (email) => {
  try {
    const user = await User.findOne({ 
      where: { email: email.toLowerCase() } 
    });
    return user;
  } catch (error) {
    logger.error('Error finding user by email:', error);
    throw error;
  }
};

/**
 * Find user by ID
 * @param {string} userId - User ID
 * @returns {Promise<Object|null>} User object or null
 */
const findById = async (userId) => {
  try {
    const user = await User.findByPk(userId);
    return user;
  } catch (error) {
    logger.error('Error finding user by ID:', error);
    throw error;
  }
};

/**
 * Update user password
 * @param {string} userId - User ID
 * @param {string} passwordHash - New password hash
 * @returns {Promise<boolean>} Success status
 */
const updatePassword = async (userId, passwordHash) => {
  try {
    const [updatedCount] = await User.update(
      { passwordHash },
      { where: { id: userId } }
    );
    return updatedCount > 0;
  } catch (error) {
    logger.error('Error updating user password:', error);
    throw error;
  }
};

/**
 * Create new user (for testing/seeding)
 * @param {Object} userData - User data
 * @returns {Promise<Object>} Created user
 */
const createUser = async (userData) => {
  try {
    const user = await User.create({
      email: userData.email.toLowerCase(),
      passwordHash: userData.passwordHash,
      region: userData.region || 'IN'
    });
    return user;
  } catch (error) {
    logger.error('Error creating user:', error);
    throw error;
  }
};

module.exports = {
  findByEmail,
  findById,
  updatePassword,
  createUser
};