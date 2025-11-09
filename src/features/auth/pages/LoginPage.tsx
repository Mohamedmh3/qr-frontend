import React from 'react';
import { Link } from 'react-router-dom';
import { Formik, Form, Field, type FieldProps } from 'formik';
import { Input, Button, Navigation } from '@shared/components';
import { loginSchema } from '@shared/utils/validation';
import { useLogin } from '@services/queries/useAuth';
import type { LoginCredentials } from '@shared/types';
import logo from '@assets/logo.png';
import './AuthPages.scss';

const LoginPage: React.FC = () => {
  const loginMutation = useLogin();

  const initialValues: LoginCredentials = {
    email: '',
    password: '',
  };

  const handleSubmit = (values: LoginCredentials) => {
    loginMutation.mutate(values);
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
            <h1 className="auth-title pixel-text">Sign In</h1>
            <p className="auth-subtitle">Welcome back to Microbots 2025!</p>
          </div>

          {/* Form */}
          <Formik
            initialValues={initialValues}
            validationSchema={loginSchema}
            onSubmit={handleSubmit}
          >
            {({ errors, touched }) => (
              <Form className="auth-form">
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
                      placeholder="Enter your password"
                      error={
                        touched.password && errors.password ? errors.password : ''
                      }
                    />
                  )}
                </Field>

                <Button
                  type="submit"
                  variant="primary"
                  fullWidth
                  loading={loginMutation.isPending}
                >
                  {loginMutation.isPending ? 'Signing In...' : 'Sign In'}
                </Button>
              </Form>
            )}
          </Formik>

          {/* Footer */}
          <div className="auth-footer">
            <p>
              Don't have an account?{' '}
              <Link to="/signup" className="auth-link">
                Sign Up
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
