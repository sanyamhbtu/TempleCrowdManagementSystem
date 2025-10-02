import React, { useState, useEffect } from 'react';

import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const OTPVerification = ({ mobile, onVerificationComplete, onBack }) => {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [isLoading, setIsLoading] = useState(false);
  const [timer, setTimer] = useState(30);
  const [canResend, setCanResend] = useState(false);
  const [error, setError] = useState('');

  const mockOTP = '123456';

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => {
        setTimer(prev => prev - 1);
      }, 1000);
      return () => clearInterval(interval);
    } else {
      setCanResend(true);
    }
  }, [timer]);

  const handleOtpChange = (index, value) => {
    if (value?.length > 1) return;
    
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    setError('');

    // Auto-focus next input
    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      if (nextInput) nextInput?.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e?.key === 'Backspace' && !otp?.[index] && index > 0) {
      const prevInput = document.getElementById(`otp-${index - 1}`);
      if (prevInput) prevInput?.focus();
    }
  };

  const handleVerify = () => {
    const otpString = otp?.join('');
    
    if (otpString?.length !== 6) {
      setError('Please enter complete OTP');
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      if (otpString === mockOTP) {
        onVerificationComplete();
      } else {
        setError('Invalid OTP. Please try again.');
      }
      setIsLoading(false);
    }, 1500);
  };

  const handleResendOTP = () => {
    setTimer(30);
    setCanResend(false);
    setOtp(['', '', '', '', '', '']);
    setError('');
    // Mock resend OTP
    alert('OTP resent successfully!');
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
          <Icon name="Smartphone" size={24} color="var(--color-primary)" />
        </div>
        <h3 className="text-xl font-semibold text-foreground font-heading mb-2">
          Verify Your Mobile Number
        </h3>
        <p className="text-sm text-muted-foreground font-body">
          We've sent a 6-digit OTP to <span className="font-semibold text-foreground">+91 {mobile}</span>
        </p>
      </div>
      <div className="space-y-4">
        <div className="flex justify-center space-x-3">
          {otp?.map((digit, index) => (
            <input
              key={index}
              id={`otp-${index}`}
              type="text"
              maxLength={1}
              value={digit}
              onChange={(e) => handleOtpChange(index, e?.target?.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              className="w-12 h-12 text-center text-lg font-semibold border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-input text-foreground"
            />
          ))}
        </div>

        {error && (
          <div className="bg-error/10 border border-error/20 rounded-lg p-3 flex items-center space-x-2">
            <Icon name="AlertCircle" size={16} color="var(--color-error)" />
            <span className="text-sm text-error font-body">{error}</span>
          </div>
        )}

        <div className="text-center">
          {!canResend ? (
            <p className="text-sm text-muted-foreground font-body">
              Resend OTP in <span className="font-semibold text-primary">{timer}s</span>
            </p>
          ) : (
            <Button
              variant="link"
              size="sm"
              onClick={handleResendOTP}
              className="text-primary hover:text-primary/80 font-body"
            >
              Resend OTP
            </Button>
          )}
        </div>

        <Button
          onClick={handleVerify}
          variant="default"
          size="lg"
          loading={isLoading}
          fullWidth
          iconName="CheckCircle"
          iconPosition="left"
          iconSize={16}
          className="font-body"
        >
          Verify OTP
        </Button>

        <Button
          onClick={onBack}
          variant="ghost"
          size="sm"
          fullWidth
          iconName="ArrowLeft"
          iconPosition="left"
          iconSize={16}
          className="font-body"
        >
          Back to Login
        </Button>
      </div>
      {/* Mock OTP Display */}
      <div className="mt-6 p-4 bg-muted/50 rounded-lg border border-border">
        <h4 className="text-sm font-semibold text-foreground mb-2 font-heading">Demo OTP:</h4>
        <div className="text-lg font-bold text-primary font-data tracking-wider">
          {mockOTP}
        </div>
      </div>
    </div>
  );
};

export default OTPVerification;