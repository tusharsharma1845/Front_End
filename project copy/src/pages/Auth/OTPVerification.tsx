import React, { useState, useEffect } from 'react';
import { ArrowLeft, RefreshCw } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useToast } from '../../contexts/ToastContext';
import Button from '../../components/UI/Button';

interface OTPVerificationProps {
  email: string;
  onBack: () => void;
}

const OTPVerification: React.FC<OTPVerificationProps> = ({ email, onBack }) => {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [resendTimer, setResendTimer] = useState(60);
  const [canResend, setCanResend] = useState(false);
  
  const { verifyOTP, sendOTP, loading } = useAuth();
  const { showToast } = useToast();

  useEffect(() => {
    if (resendTimer > 0) {
      const timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      setCanResend(true);
    }
  }, [resendTimer]);

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return;
    
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      const prevInput = document.getElementById(`otp-${index - 1}`);
      prevInput?.focus();
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const otpString = otp.join('');
    
    if (otpString.length !== 6) {
      showToast('error', 'Invalid OTP', 'Please enter all 6 digits');
      return;
    }

    try {
      const success = await verifyOTP(otpString);
      if (success) {
        showToast('success', 'Account verified', 'Welcome to TimeTracker!');
      } else {
        showToast('error', 'Invalid OTP', 'Please check your code and try again');
      }
    } catch (error) {
      showToast('error', 'Verification failed', 'An error occurred during verification');
    }
  };

  const handleResend = async () => {
    if (!canResend) return;
    
    try {
      const success = await sendOTP(email);
      if (success) {
        showToast('success', 'OTP sent', 'A new verification code has been sent');
        setResendTimer(60);
        setCanResend(false);
        setOtp(['', '', '', '', '', '']);
      } else {
        showToast('error', 'Failed to send OTP', 'Please try again');
      }
    } catch (error) {
      showToast('error', 'Failed to send OTP', 'An error occurred');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="text-center">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center text-purple-600 hover:text-purple-500 mb-4"
        >
          <ArrowLeft className="w-4 h-4 mr-1" />
          Back
        </button>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Verify Your Email</h2>
        <p className="text-gray-600 dark:text-gray-400 mt-2">
          We've sent a 6-digit code to<br />
          <span className="font-medium">{email}</span>
        </p>
      </div>

      <div className="space-y-4">
        <div className="flex justify-center space-x-3">
          {otp.map((digit, index) => (
            <input
              key={index}
              id={`otp-${index}`}
              type="text"
              maxLength={1}
              value={digit}
              onChange={(e) => handleOtpChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              className="w-12 h-12 text-center text-lg font-semibold border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
            />
          ))}
        </div>

        <div className="text-center">
          {canResend ? (
            <button
              type="button"
              onClick={handleResend}
              className="inline-flex items-center text-purple-600 hover:text-purple-500 text-sm"
            >
              <RefreshCw className="w-4 h-4 mr-1" />
              Resend Code
            </button>
          ) : (
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Resend code in {resendTimer}s
            </p>
          )}
        </div>
      </div>

      <Button
        type="submit"
        variant="primary"
        size="lg"
        loading={loading}
        className="w-full"
      >
        Verify Account
      </Button>

      <div className="text-center">
        <p className="text-xs text-gray-500 dark:text-gray-400">
          Demo OTP: <span className="font-mono font-bold">123456</span>
        </p>
      </div>
    </form>
  );
};

export default OTPVerification;