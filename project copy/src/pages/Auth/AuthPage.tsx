import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import LoginForm from './LoginForm';
import SignupForm from './SignupForm';
import OTPVerification from './OTPVerification';
import ForgotPassword from './ForgotPassword';
import { Clock } from 'lucide-react';

type AuthMode = 'login' | 'signup' | 'otp' | 'forgot';

const AuthPage: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const [mode, setMode] = useState<AuthMode>('login');
  const [email, setEmail] = useState('');

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  const renderForm = () => {
    switch (mode) {
      case 'login':
        return (
          <LoginForm 
            onSwitchToSignup={() => setMode('signup')}
            onForgotPassword={() => setMode('forgot')}
          />
        );
      case 'signup':
        return (
          <SignupForm 
            onSwitchToLogin={() => setMode('login')}
            onSignupSuccess={(userEmail) => {
              setEmail(userEmail);
              setMode('otp');
            }}
          />
        );
      case 'otp':
        return (
          <OTPVerification 
            email={email}
            onBack={() => setMode('signup')}
          />
        );
      case 'forgot':
        return (
          <ForgotPassword 
            onBack={() => setMode('login')}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-red-50 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-600 rounded-full mb-4">
            <Clock className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">TimeTracker</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">Management System</p>
        </div>

        {/* Form Container */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
          {renderForm()}
        </div>

        {/* Demo Credentials */}
        <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
          <h3 className="text-sm font-medium text-blue-800 dark:text-blue-300 mb-2">Demo Credentials:</h3>
          <div className="text-xs text-blue-700 dark:text-blue-400 space-y-1">
            <p><strong>Manager:</strong> manager@test.com / password123</p>
            <p><strong>Employee:</strong> employee@test.com / password123</p>
            <p><strong>OTP for verification:</strong> 123456</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;