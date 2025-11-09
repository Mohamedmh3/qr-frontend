import React from 'react';
import { Link } from 'react-router-dom';
import { Formik, Form, Field, type FieldProps } from 'formik';
import { Input, Button, Navigation } from '@shared/components';
import { signupSchema } from '@shared/utils/validation';
import { useRegister } from '@services/queries/useAuth';
import type { RegisterCredentials } from '@shared/types';
import logo from '@assets/logo.png';
import './AuthPages.scss';

const SignupPage: React.FC = () => {
  const registerMutation = useRegister();

  const initialValues: RegisterCredentials = {
    name: '',
    email: '',
    password: '',
    password_confirm: '',
  };

  const handleSubmit = (values: RegisterCredentials) => {
    registerMutation.mutate(values);
  };

  return (
    <div className="auth-page">
      {/* Navigation */}
      <Navigation />
      
      {/* Animated Background */}
      <div className="auth-background">
        <div className="minecraft-particles"></div>
      </div>

      <div className="auth-container">
        <div className="auth-card">
          {/* Logo Section */}
          <div className="auth-logo-section">
            <div className="logo-wrapper">
              <img src={logo} alt="Microbots Logo" className="auth-logo" />
              <div className="logo-glow"></div>
            </div>
          </div>

          {/* Header */}
          <div className="auth-header">
            <h1 className="auth-title pixel-text">Sign Up</h1>
            <p className="auth-subtitle">Join the Microbots 2025 adventure!</p>
          </div>

          {/* Form */}
          <Formik
            initialValues={initialValues}
            validationSchema={signupSchema}
            onSubmit={handleSubmit}
          >
            {({ errors, touched }) => (
              <Form className="auth-form">
                <Field name="name">
                  {({ field }: FieldProps) => (
                    <Input
                      {...field}
                      type="text"
                      label="Name"
                      placeholder="Your name"
                      error={touched.name && errors.name ? errors.name : ''}
                    />
                  )}
                </Field>

                <Field name="email">
                  {({ field }: FieldProps) => (
                    <Input
                      {...field}
                      type="email"
                      label="Email"
                      placeholder="your.email@example.com"
                      error={touched.email && errors.email ? errors.email : ''}
                    />
                  )}
                </Field>

                <Field name="password">
                  {({ field }: FieldProps) => (
                    <Input
                      {...field}
                      type="password"
                      label="Password"
                      placeholder="Min 8 chars, Upper & lowercase"
                      error={
                        touched.password && errors.password ? errors.password : ''
                      }
                    />
                  )}
                </Field>

                <Field name="password_confirm">
                  {({ field }: FieldProps) => (
                    <Input
                      {...field}
                      type="password"
                      label="Confirm Password"
                      placeholder="Re-enter your password"
                      error={
                        touched.password_confirm && errors.password_confirm
                          ? errors.password_confirm
                          : ''
                      }
                    />
                  )}
                </Field>

                {/* Password Requirements */}
                <div className="password-requirements">
                  <p className="requirements-title">Password must contain:</p>
                  <ul>
                    <li>At least 8 characters</li>
                    <li>One uppercase letter (A-Z)</li>
                    <li>One lowercase letter (a-z)</li>
                  </ul>
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  fullWidth
                  loading={registerMutation.isPending}
                >
                  {registerMutation.isPending ? 'Creating Account...' : 'Create Account'}
                </Button>
              </Form>
            )}
          </Formik>

          {/* Footer */}
          <div className="auth-footer">
            <p>
              Already have an account?{' '}
              <Link to="/login" className="auth-link">
                Sign In
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
