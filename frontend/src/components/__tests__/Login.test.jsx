import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';
import Login from '../Login';

/**
 * Login Component Test Suite
 * 
 * Comprehensive tests covering:
 * - UI rendering and display
 * - Form validation (mandatory fields and email format)
 * - Password visibility toggle
 * - Forgot password navigation
 * - Form submission
 * - Accessibility compliance
 * - Responsive behavior
 */

describe('Login Component', () => {
  // Setup and teardown
  beforeEach(() => {
    // Clear console logs before each test
    jest.spyOn(console, 'log').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  // ========================================
  // AC-01: Login Page Display
  // ========================================
  describe('AC-01: Login Page Display', () => {
    test('should render application logo', () => {
      render(<Login />);
      const logo = screen.getByAltText('Application Logo');
      expect(logo).toBeInTheDocument();
    });

    test('should render login title', () => {
      render(<Login />);
      const title = screen.getByRole('heading', { name: /login/i });
      expect(title).toBeInTheDocument();
    });

    test('should render email/username input field', () => {
      render(<Login />);
      const identifierInput = screen.getByLabelText(/email or username/i);
      expect(identifierInput).toBeInTheDocument();
      expect(identifierInput).toHaveAttribute('type', 'text');
    });

    test('should render password input field', () => {
      render(<Login />);
      const passwordInput = screen.getByLabelText(/^password/i);
      expect(passwordInput).toBeInTheDocument();
      expect(passwordInput).toHaveAttribute('type', 'password');
    });

    test('should render Login button', () => {
      render(<Login />);
      const loginButton = screen.getByRole('button', { name: /^login$/i });
      expect(loginButton).toBeInTheDocument();
    });

    test('should render Forgot Password link', () => {
      render(<Login />);
      const forgotPasswordLink = screen.getByRole('link', { name: /forgot password/i });
      expect(forgotPasswordLink).toBeInTheDocument();
    });

    test('should render Show/Hide Password control', () => {
      render(<Login />);
      const toggleButton = screen.getByRole('button', { name: /show password|hide password/i });
      expect(toggleButton).toBeInTheDocument();
    });

    test('should display all required form elements', () => {
      render(<Login />);
      
      expect(screen.getByLabelText(/email or username/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/^password/i)).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /^login$/i })).toBeInTheDocument();
      expect(screen.getByRole('link', { name: /forgot password/i })).toBeInTheDocument();
    });
  });

  // ========================================
  // AC-02: Mandatory Field Validation
  // ========================================
  describe('AC-02: Mandatory Field Validation', () => {
    test('should display error when identifier field is empty on submit', async () => {
      render(<Login />);
      const loginButton = screen.getByRole('button', { name: /^login$/i });
      
      fireEvent.click(loginButton);
      
      await waitFor(() => {
        expect(screen.getByText(/email or username is required/i)).toBeInTheDocument();
      });
    });

    test('should display error when password field is empty on submit', async () => {
      render(<Login />);
      const loginButton = screen.getByRole('button', { name: /^login$/i });
      
      fireEvent.click(loginButton);
      
      await waitFor(() => {
        expect(screen.getByText(/password is required/i)).toBeInTheDocument();
      });
    });

    test('should display both errors when all fields are empty', async () => {
      render(<Login />);
      const loginButton = screen.getByRole('button', { name: /^login$/i });
      
      fireEvent.click(loginButton);
      
      await waitFor(() => {
        expect(screen.getByText(/email or username is required/i)).toBeInTheDocument();
        expect(screen.getByText(/password is required/i)).toBeInTheDocument();
      });
    });

    test('should prevent form submission when mandatory fields are empty', async () => {
      const consoleSpy = jest.spyOn(console, 'log');
      render(<Login />);
      const loginButton = screen.getByRole('button', { name: /^login$/i });
      
      fireEvent.click(loginButton);
      
      await waitFor(() => {
        expect(screen.getByText(/email or username is required/i)).toBeInTheDocument();
      });
      
      expect(consoleSpy).not.toHaveBeenCalledWith(
        expect.stringContaining('Form validation passed')
      );
    });

    test('should clear error when user starts typing in identifier field', async () => {
      render(<Login />);
      const identifierInput = screen.getByLabelText(/email or username/i);
      const loginButton = screen.getByRole('button', { name: /^login$/i });
      
      // Trigger validation error
      fireEvent.click(loginButton);
      await waitFor(() => {
        expect(screen.getByText(/email or username is required/i)).toBeInTheDocument();
      });
      
      // Start typing
      fireEvent.change(identifierInput, { target: { value: 'test' } });
      
      await waitFor(() => {
        expect(screen.queryByText(/email or username is required/i)).not.toBeInTheDocument();
      });
    });

    test('should clear error when user starts typing in password field', async () => {
      render(<Login />);
      const passwordInput = screen.getByLabelText(/^password/i);
      const loginButton = screen.getByRole('button', { name: /^login$/i });
      
      // Trigger validation error
      fireEvent.click(loginButton);
      await waitFor(() => {
        expect(screen.getByText(/password is required/i)).toBeInTheDocument();
      });
      
      // Start typing
      fireEvent.change(passwordInput, { target: { value: 'test' } });
      
      await waitFor(() => {
        expect(screen.queryByText(/password is required/i)).not.toBeInTheDocument();
      });
    });
  });

  // ========================================
  // AC-03: Email Validation
  // ========================================
  describe('AC-03: Email Validation', () => {
    test('should display error for invalid email format', async () => {
      render(<Login />);
      const identifierInput = screen.getByLabelText(/email or username/i);
      const passwordInput = screen.getByLabelText(/^password/i);
      const loginButton = screen.getByRole('button', { name: /^login$/i });
      
      fireEvent.change(identifierInput, { target: { value: 'invalid@email' } });
      fireEvent.change(passwordInput, { target: { value: 'password123' } });
      fireEvent.click(loginButton);
      
      await waitFor(() => {
        expect(screen.getByText(/please enter a valid email address/i)).toBeInTheDocument();
      });
    });

    test('should accept valid email format', async () => {
      render(<Login />);
      const identifierInput = screen.getByLabelText(/email or username/i);
      const passwordInput = screen.getByLabelText(/^password/i);
      const loginButton = screen.getByRole('button', { name: /^login$/i });
      
      fireEvent.change(identifierInput, { target: { value: 'user@example.com' } });
      fireEvent.change(passwordInput, { target: { value: 'password123' } });
      fireEvent.click(loginButton);
      
      await waitFor(() => {
        expect(screen.queryByText(/please enter a valid email address/i)).not.toBeInTheDocument();
      });
    });

    test('should not apply email validation to username without @ symbol', async () => {
      render(<Login />);
      const identifierInput = screen.getByLabelText(/email or username/i);
      const passwordInput = screen.getByLabelText(/^password/i);
      const loginButton = screen.getByRole('button', { name: /^login$/i });
      
      fireEvent.change(identifierInput, { target: { value: 'username123' } });
      fireEvent.change(passwordInput, { target: { value: 'password123' } });
      fireEvent.click(loginButton);
      
      await waitFor(() => {
        expect(screen.queryByText(/please enter a valid email address/i)).not.toBeInTheDocument();
      });
    });

    test('should validate multiple invalid email formats', async () => {
      const invalidEmails = [
        'invalid@',
        '@invalid.com',
        'invalid@domain',
        'invalid.email@',
        'invalid..email@domain.com'
      ];

      for (const email of invalidEmails) {
        const { unmount } = render(<Login />);
        const identifierInput = screen.getByLabelText(/email or username/i);
        const passwordInput = screen.getByLabelText(/^password/i);
        const loginButton = screen.getByRole('button', { name: /^login$/i });
        
        fireEvent.change(identifierInput, { target: { value: email } });
        fireEvent.change(passwordInput, { target: { value: 'password123' } });
        fireEvent.click(loginButton);
        
        await waitFor(() => {
          expect(screen.getByText(/please enter a valid email address/i)).toBeInTheDocument();
        });
        
        unmount();
      }
    });
  });

  // ========================================
  // AC-04: Password Masking
  // ========================================
  describe('AC-04: Password Masking', () => {
    test('should mask password by default', () => {
      render(<Login />);
      const passwordInput = screen.getByLabelText(/^password/i);
      expect(passwordInput).toHaveAttribute('type', 'password');
    });

    test('should keep password masked when typing', async () => {
      render(<Login />);
      const passwordInput = screen.getByLabelText(/^password/i);
      
      fireEvent.change(passwordInput, { target: { value: 'SecretPassword123' } });
      
      expect(passwordInput).toHaveAttribute('type', 'password');
    });
  });

  // ========================================
  // AC-05: Show/Hide Password
  // ========================================
  describe('AC-05: Show/Hide Password', () => {
    test('should toggle password visibility when clicking show/hide button', async () => {
      render(<Login />);
      const passwordInput = screen.getByLabelText(/^password/i);
      const toggleButton = screen.getByRole('button', { name: /show password/i });
      
      // Initially masked
      expect(passwordInput).toHaveAttribute('type', 'password');
      
      // Click to show
      fireEvent.click(toggleButton);
      await waitFor(() => {
        expect(passwordInput).toHaveAttribute('type', 'text');
      });
      
      // Click to hide again
      const hideButton = screen.getByRole('button', { name: /hide password/i });
      fireEvent.click(hideButton);
      await waitFor(() => {
        expect(passwordInput).toHaveAttribute('type', 'password');
      });
    });

    test('should not clear password value when toggling visibility', async () => {
      render(<Login />);
      const passwordInput = screen.getByLabelText(/^password/i);
      const toggleButton = screen.getByRole('button', { name: /show password/i });
      
      // Enter password
      fireEvent.change(passwordInput, { target: { value: 'MyPassword123' } });
      expect(passwordInput).toHaveValue('MyPassword123');
      
      // Toggle visibility
      fireEvent.click(toggleButton);
      await waitFor(() => {
        expect(passwordInput).toHaveAttribute('type', 'text');
      });
      expect(passwordInput).toHaveValue('MyPassword123');
      
      // Toggle back
      const hideButton = screen.getByRole('button', { name: /hide password/i });
      fireEvent.click(hideButton);
      await waitFor(() => {
        expect(passwordInput).toHaveAttribute('type', 'password');
      });
      expect(passwordInput).toHaveValue('MyPassword123');
    });

    test('should maintain password value through multiple toggles', async () => {
      render(<Login />);
      const passwordInput = screen.getByLabelText(/^password/i);
      const toggleButton = screen.getByRole('button', { name: /show password/i });
      
      fireEvent.change(passwordInput, { target: { value: 'TestPassword' } });
      
      // Multiple toggles
      for (let i = 0; i < 3; i++) {
        fireEvent.click(toggleButton);
        await waitFor(() => {
          expect(passwordInput).toHaveValue('TestPassword');
        });
      }
    });
  });

  // ========================================
  // AC-06: Valid Form Submission
  // ========================================
  describe('AC-06: Valid Form Submission', () => {
    test('should trigger submission handler with valid credentials', async () => {
      const consoleSpy = jest.spyOn(console, 'log');
      render(<Login />);
      const identifierInput = screen.getByLabelText(/email or username/i);
      const passwordInput = screen.getByLabelText(/^password/i);
      const loginButton = screen.getByRole('button', { name: /^login$/i });
      
      fireEvent.change(identifierInput, { target: { value: 'user@example.com' } });
      fireEvent.change(passwordInput, { target: { value: 'password123' } });
      fireEvent.click(loginButton);
      
      await waitFor(() => {
        expect(consoleSpy).toHaveBeenCalledWith(
          expect.stringContaining('Form validation passed')
        );
      });
    });

    test('should pass validation with username instead of email', async () => {
      const consoleSpy = jest.spyOn(console, 'log');
      render(<Login />);
      const identifierInput = screen.getByLabelText(/email or username/i);
      const passwordInput = screen.getByLabelText(/^password/i);
      const loginButton = screen.getByRole('button', { name: /^login$/i });
      
      fireEvent.change(identifierInput, { target: { value: 'johndoe' } });
      fireEvent.change(passwordInput, { target: { value: 'SecurePass123' } });
      fireEvent.click(loginButton);
      
      await waitFor(() => {
        expect(consoleSpy).toHaveBeenCalledWith(
          expect.stringContaining('Form validation passed')
        );
      });
    });

    test('should disable login button during submission', async () => {
      render(<Login />);
      const identifierInput = screen.getByLabelText(/email or username/i);
      const passwordInput = screen.getByLabelText(/^password/i);
      const loginButton = screen.getByRole('button', { name: /^login$/i });
      
      fireEvent.change(identifierInput, { target: { value: 'user@example.com' } });
      fireEvent.change(passwordInput, { target: { value: 'password123' } });
      fireEvent.click(loginButton);
      
      await waitFor(() => {
        expect(loginButton).toBeDisabled();
        expect(loginButton).toHaveTextContent(/logging in/i);
      });
    });
  });

  // ========================================
  // AC-07: Forgot Password Navigation
  // ========================================
  describe('AC-07: Forgot Password Navigation', () => {
    test('should render Forgot Password link with correct href', () => {
      render(<Login />);
      const forgotPasswordLink = screen.getByRole('link', { name: /forgot password/i });
      expect(forgotPasswordLink).toHaveAttribute('href', '/forgot-password');
    });

    test('should trigger navigation when Forgot Password is clicked', () => {
      const consoleSpy = jest.spyOn(console, 'log');
      delete window.location;
      window.location = { href: '' };
      
      render(<Login />);
      const forgotPasswordLink = screen.getByRole('link', { name: /forgot password/i });
      
      fireEvent.click(forgotPasswordLink);
      
      expect(consoleSpy).toHaveBeenCalledWith(
        expect.stringContaining('Navigating to password recovery')
      );
    });
  });

  // ========================================
  // AC-08: Responsive UI (Structure Tests)
  // ========================================
  describe('AC-08: Responsive UI', () => {
    test('should render with responsive container classes', () => {
      const { container } = render(<Login />);
      const loginContainer = container.querySelector('.login-container');
      expect(loginContainer).toBeInTheDocument();
    });

    test('should render form elements with responsive classes', () => {
      const { container } = render(<Login />);
      const formInputs = container.querySelectorAll('.form-input');
      expect(formInputs.length).toBeGreaterThan(0);
    });
  });

  // ========================================
  // AC-09: Validation Error Display
  // ========================================
  describe('AC-09: Validation Error Display', () => {
    test('should display field-specific error messages', async () => {
      render(<Login />);
      const loginButton = screen.getByRole('button', { name: /^login$/i });
      
      fireEvent.click(loginButton);
      
      await waitFor(() => {
        const identifierError = screen.getByText(/email or username is required/i);
        const passwordError = screen.getByText(/password is required/i);
        
        expect(identifierError).toBeInTheDocument();
        expect(passwordError).toBeInTheDocument();
      });
    });

    test('should display clear validation messages', async () => {
      render(<Login />);
      const identifierInput = screen.getByLabelText(/email or username/i);
      const loginButton = screen.getByRole('button', { name: /^login$/i });
      
      fireEvent.change(identifierInput, { target: { value: 'invalid@' } });
      fireEvent.click(loginButton);
      
      await waitFor(() => {
        const errorMessage = screen.getByText(/please enter a valid email address/i);
        expect(errorMessage).toBeInTheDocument();
        expect(errorMessage).toHaveClass('error-message');
      });
    });
  });

  // ========================================
  // AC-10: Keyboard Accessibility
  // ========================================
  describe('AC-10: Keyboard Accessibility', () => {
    test('should support keyboard navigation through form fields', async () => {
      const user = userEvent.setup();
      render(<Login />);
      
      const identifierInput = screen.getByLabelText(/email or username/i);
      const passwordInput = screen.getByLabelText(/^password/i);
      const toggleButton = screen.getByRole('button', { name: /show password/i });
      const forgotPasswordLink = screen.getByRole('link', { name: /forgot password/i });
      const loginButton = screen.getByRole('button', { name: /^login$/i });
      
      // Tab through elements
      await user.tab();
      expect(identifierInput).toHaveFocus();
      
      await user.tab();
      expect(passwordInput).toHaveFocus();
      
      await user.tab();
      expect(toggleButton).toHaveFocus();
      
      await user.tab();
      expect(forgotPasswordLink).toHaveFocus();
      
      await user.tab();
      expect(loginButton).toHaveFocus();
    });

    test('should have proper ARIA attributes for accessibility', () => {
      render(<Login />);
      const identifierInput = screen.getByLabelText(/email or username/i);
      const passwordInput = screen.getByLabelText(/^password/i);
      
      expect(identifierInput).toHaveAttribute('aria-required', 'true');
      expect(passwordInput).toHaveAttribute('aria-required', 'true');
    });

    test('should associate error messages with form fields using aria-describedby', async () => {
      render(<Login />);
      const identifierInput = screen.getByLabelText(/email or username/i);
      const loginButton = screen.getByRole('button', { name: /^login$/i });
      
      fireEvent.click(loginButton);
      
      await waitFor(() => {
        expect(identifierInput).toHaveAttribute('aria-invalid', 'true');
        expect(identifierInput).toHaveAttribute('aria-describedby', 'identifier-error');
      });
    });

    test('should have accessible labels for all form controls', () => {
      render(<Login />);
      
      expect(screen.getByLabelText(/email or username/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/^password/i)).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /show password/i })).toBeInTheDocument();
    });
  });

  // ========================================
  // Additional Security Tests
  // ========================================
  describe('Security Requirements', () => {
    test('should not log actual password in console', async () => {
      const consoleSpy = jest.spyOn(console, 'log');
      render(<Login />);
      const identifierInput = screen.getByLabelText(/email or username/i);
      const passwordInput = screen.getByLabelText(/^password/i);
      const loginButton = screen.getByRole('button', { name: /^login$/i });
      
      fireEvent.change(identifierInput, { target: { value: 'user@example.com' } });
      fireEvent.change(passwordInput, { target: { value: 'SecretPassword123' } });
      fireEvent.click(loginButton);
      
      await waitFor(() => {
        const logCalls = consoleSpy.mock.calls.flat().join(' ');
        expect(logCalls).not.toContain('SecretPassword123');
        expect(logCalls).toContain('[MASKED]');
      });
    });

    test('should have autocomplete attributes for password managers', () => {
      render(<Login />);
      const identifierInput = screen.getByLabelText(/email or username/i);
      const passwordInput = screen.getByLabelText(/^password/i);
      
      expect(identifierInput).toHaveAttribute('autocomplete', 'username');
      expect(passwordInput).toHaveAttribute('autocomplete', 'current-password');
    });
  });

  // ========================================
  // Form Behavior Tests
  // ========================================
  describe('Form Behavior', () => {
    test('should prevent default form submission', async () => {
      render(<Login />);
      const form = screen.getByRole('form', { name: /login form/i });
      const identifierInput = screen.getByLabelText(/email or username/i);
      const passwordInput = screen.getByLabelText(/^password/i);
      
      fireEvent.change(identifierInput, { target: { value: 'user@example.com' } });
      fireEvent.change(passwordInput, { target: { value: 'password123' } });
      
      const submitEvent = new Event('submit', { bubbles: true, cancelable: true });
      const preventDefaultSpy = jest.spyOn(submitEvent, 'preventDefault');
      
      fireEvent(form, submitEvent);
      
      expect(preventDefaultSpy).toHaveBeenCalled();
    });

    test('should trim whitespace from identifier field', async () => {
      render(<Login />);
      const identifierInput = screen.getByLabelText(/email or username/i);
      const passwordInput = screen.getByLabelText(/^password/i);
      const loginButton = screen.getByRole('button', { name: /^login$/i });
      
      fireEvent.change(identifierInput, { target: { value: '   ' } });
      fireEvent.change(passwordInput, { target: { value: 'password123' } });
      fireEvent.click(loginButton);
      
      await waitFor(() => {
        expect(screen.getByText(/email or username is required/i)).toBeInTheDocument();
      });
    });
  });
});