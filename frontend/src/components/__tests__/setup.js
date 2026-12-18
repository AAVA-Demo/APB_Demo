// Jest setup file for Login component tests
import '@testing-library/jest-dom';

// Mock window.location
delete window.location;
window.location = { href: '' };

// Suppress console errors during tests
global.console = {
  ...console,
  error: jest.fn(),
  warn: jest.fn(),
};