import React, { useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import authService from '../../services/authService';
import NotificationMessage from '../common/NotificationMessage';
import '../../styles/Form.css';

const ForgotPasswordForm = () => {
  const [submitting, setSubmitting] = useState(false);
  const [notification, setNotification] = useState(null);

  const formik = useFormik({
    initialValues: {
      email: ''
    },
    validationSchema: Yup.object({
      email: Yup.string()
        .email('Invalid email address')
        .required('Email is required')
    }),
    onSubmit: async (values, { resetForm }) => {
      setSubmitting(true);
      setNotification(null);

      try {
        const result = await authService.requestPasswordReset(values.email);
        setNotification({
          type: 'success',
          message: result.message
        });
        resetForm();
      } catch (error) {
        setNotification({
          type: 'error',
          message: error.response?.data?.message || 'An error occurred. Please try again.'
        });
      } finally {
        setSubmitting(false);
      }
    }
  });

  return (
    <div className="form-container">
      {notification && (
        <NotificationMessage 
          type={notification.type} 
          message={notification.message} 
        />
      )}

      <form onSubmit={formik.handleSubmit}>
        <div className="form-group">
          <label htmlFor="email">Email Address</label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="Enter your email address"
            value={formik.values.email}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            className={formik.touched.email && formik.errors.email ? 'error' : ''}
          />
          {formik.touched.email && formik.errors.email && (
            <div className="error-message">{formik.errors.email}</div>
          )}
        </div>

        <button 
          type="submit" 
          className="btn btn-primary"
          disabled={submitting}
        >
          {submitting ? 'Sending...' : 'Send Reset Link'}
        </button>
      </form>
    </div>
  );
};

export default ForgotPasswordForm;