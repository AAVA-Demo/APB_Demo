const nodemailer = require('nodemailer');
const logger = require('../utils/logger');

const createTransporter = () => {
  const config = {
    host: process.env.EMAIL_HOST,
    port: parseInt(process.env.EMAIL_PORT || '587'),
    secure: process.env.EMAIL_SECURE === 'true',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASSWORD
    }
  };

  const transporter = nodemailer.createTransporter(config);

  // Verify transporter configuration
  transporter.verify((error, success) => {
    if (error) {
      logger.error('Email transporter verification failed:', error);
    } else {
      logger.info('Email transporter is ready');
    }
  });

  return transporter;
};

const emailConfig = {
  from: {
    address: process.env.EMAIL_FROM_ADDRESS || 'noreply@example.com',
    name: process.env.EMAIL_FROM_NAME || 'Password Reset Service'
  },
  transporter: createTransporter()
};

module.exports = emailConfig;