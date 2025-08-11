import React, { useState } from 'react';
import { ArrowLeft, Mail, Lock } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useToast } from '../../contexts/ToastContext';
import Button from '../../components/UI/Button';
import Input from '../../components/UI/Input';

interface ForgotPasswordProps {
  onBack: () => void;
}

const ForgotPassword: React.FC<ForgotPasswordProps> = ({ onBack }) => {
  const [step, setStep] = useState<'email' | 'otp' | 'password'>('email');
  const [formData, setFormData] = useState({
    email: '',
    otp: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  
  const { sendOTP, resetPassword, loading } = useAuth();
  const { showToast } = useToast();

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.email) {
      setErrors({ email: 'Email is required' });
      return;
    }

    try {
      const success = await sendOTP(formData.email);
      if (success) {
        showToast('success', 'OTP sent', 'Check your email for the verification code');
        setStep('otp');
      } else {
        showToast('error', 'Failed to send OTP', 'Please try again');
      }
    } catch (error) {
      showToast('error', 'Error', 'An error occurred');
    }
  };

  const handleOtpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.otp || formData.otp.length !== 6) {
      setErrors({ otp: 'Please enter a valid 6-digit OTP' });
      return;
    }
    setStep('password');
  };

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};
    
    if (!formData.newPassword) newErrors.newPassword = 'Password is required';
    if (formData.newPassword.length < 6) newErrors.newPassword = 'Password must be at least 6 characters';
    if (formData.newPassword !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      const success = await resetPassword(formData.email, formData.otp, formData.newPassword);
      if (success) {
        showToast('success', 'Password reset successful', 'You can now login with your new password');
        onBack();
      } else {
        showToast('error', 'Password reset failed', 'Invalid OTP or expired code');
      }
    } catch (error) {
      showToast('error', 'Error', 'An error occurred during password reset');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
    if (errors[e.target.name]) {
      setErrors(prev => ({
        ...prev,
        [e.target.name]: ''
      }));
    }
  };

  const renderStep = () => {
    switch (step) {
      case 'email':
        return (
          <form onSubmit={handleEmailSubmit} className="space-y-6">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Forgot Password</h2>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Enter your email address and we'll send you a verification code
              </p>
            </div>

            <Input
              label="Email Address"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              icon={<Mail className="w-5 h-5" />}
              error={errors.email}
            />

            <Button
              type="submit"
              variant="primary"
              size="lg"
              loading={loading}
              className="w-full"
            >
              Send Verification Code
            </Button>
          </form>
        );

      case 'otp':
        return (
          <form onSubmit={handleOtpSubmit} className="space-y-6">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Enter Verification Code</h2>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                We've sent a 6-digit code to {formData.email}
              </p>
            </div>

            <Input
              label="Verification Code"
              type="text"
              name="otp"
              value={formData.otp}
              onChange={handleChange}
              placeholder="Enter 6-digit code"
              maxLength={6}
              error={errors.otp}
            />

            <Button
              type="submit"
              variant="primary"
              size="lg"
              loading={loading}
              className="w-full"
            >
              Verify Code
            </Button>

            <div className="text-center">
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Demo OTP: <span className="font-mono font-bold">123456</span>
              </p>
            </div>
          </form>
        );

      case 'password':
        return (
          <form onSubmit={handlePasswordSubmit} className="space-y-6">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Reset Password</h2>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Enter your new password
              </p>
            </div>

            <div className="space-y-4">
              <Input
                label="New Password"
                type="password"
                name="newPassword"
                value={formData.newPassword}
                onChange={handleChange}
                placeholder="Enter new password"
                icon={<Lock className="w-5 h-5" />}
                error={errors.newPassword}
              />

              <Input
                label="Confirm New Password"
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm new password"
                icon={<Lock className="w-5 h-5" />}
                error={errors.confirmPassword}
              />
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              loading={loading}
              className="w-full"
            >
              Reset Password
            </Button>
          </form>
        );

      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center text-purple-600 hover:text-purple-500"
      >
        <ArrowLeft className="w-4 h-4 mr-1" />
        Back to Login
      </button>
      
      {renderStep()}
    </div>
  );
};

export default ForgotPassword;