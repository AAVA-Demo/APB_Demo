/**
 * User Repository
 * 
 * Data access layer for user operations.
 * 
 * @module UserRepository
 */

const { v4: uuidv4 } = require('uuid');

// Mock user data for demonstration (replace with actual database in production)
const users = new Map([
  ['test@example.com', { id: uuidv4(), email: 'test@example.com', name: 'Test User' }],
  ['user@example.com', { id: uuidv4(), email: 'user@example.com', name: 'Demo User' }]
]);

/**
 * Find user by email
 * 
 * @param {string} email - User email address
 * @returns {Promise<Object|null>} User object or null
 */
const findByEmail = async (email) => {
  const normalizedEmail = email.toLowerCase().trim();
  return users.get(normalizedEmail) || null;
};

/**
 * Find user by ID
 * 
 * @param {string} id - User ID
 * @returns {Promise<Object|null>} User object or null
 */
const findById = async (id) => {
  for (const user of users.values()) {
    if (user.id === id) {
      return user;
    }
  }
  return null;
};

module.exports = {
  findByEmail,
  findById
};