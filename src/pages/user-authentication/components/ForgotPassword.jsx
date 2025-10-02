import React, { useState } from 'react';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const ForgotPassword = ({ onBack, onPasswordReset }) => {
  const [step, setStep] = useState('mobile'); // mobile, otp, newPassword
  const [formData, setFormData] = useState({
    mobile: '',
    otp: ['', '', '', '', '', ''],
    newPassword: '',
    confirmPassword: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [timer, setTimer] = useState(0);

  const mockOTP = '654321';

  const handleInputChange = (e) => {
    const { name, value } = e?.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors?.[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleOtpChange = (index, value) => {
    if (value?.length > 1) return;
    
    const newOtp = [...formData?.otp];
    newOtp[index] = value;
    setFormData(prev => ({ ...prev, otp: newOtp }));
    setErrors(prev => ({ ...prev, otp: '' }));

    if (value && index < 5) {
      const nextInput = document.getElementById(`reset-otp-${index + 1}`);
      if (nextInput) nextInput?.focus();
    }
  };

  const handleSendOTP = () => {
    if (!formData?.mobile) {
      setErrors({ mobile: 'Mobile number is required' });
      return;
    }
    
    if (!/^[6-9]\d{9}$/?.test(formData?.mobile)) {
      setErrors({ mobile: 'Please enter a valid 10-digit mobile number' });
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setStep('otp');
      setTimer(30);
      setIsLoading(false);
    }, 1000);
  };

  const handleVerifyOTP = () => {
    const otpString = formData?.otp?.join('');
    
    if (otpString?.length !== 6) {
      setErrors({ otp: 'Please enter complete OTP' });
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      if (otpString === mockOTP) {
        setStep('newPassword');
      } else {
        setErrors({ otp: 'Invalid OTP. Please try again.' });
      }
      setIsLoading(false);
    }, 1000);
  };

  const handleResetPassword = () => {
    const newErrors = {};
    
    if (!formData?.newPassword) {
      newErrors.newPassword = 'New password is required';
    } else if (formData?.newPassword?.length < 6) {
      newErrors.newPassword = 'Password must be at least 6 characters';
    }
    
    if (!formData?.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData?.newPassword !== formData?.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    
    if (Object.keys(newErrors)?.length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      onPasswordReset();
      setIsLoading(false);
    }, 1500);
  };

  const renderMobileStep = () => (
    <div className="space-y-4">
      <div className="text-center mb-6">
        <div className="w-16 h-16 bg-warning/10 rounded-full flex items-center justify-center mx-auto mb-4">
          <Icon name="KeyRound" size={24} color="var(--color-warning)" />
        </div>
        <h3 className="text-xl font-semibold text-foreground font-heading mb-2">
          Reset Password
        </h3>
        <p className="text-sm text-muted-foreground font-body">
          Enter your mobile number to receive a password reset OTP
        </p>
      </div>

      <Input
        label="Mobile Number"
        type="tel"
        name="mobile"
        placeholder="Enter your registered mobile number"
        value={formData?.mobile}
        onChange={handleInputChange}
        error={errors?.mobile}
        required
        maxLength={10}
      />

      <Button
        onClick={handleSendOTP}
        variant="default"
        size="lg"
        loading={isLoading}
        fullWidth
        iconName="Send"
        iconPosition="left"
        iconSize={16}
        className="font-body"
      >
        Send OTP
      </Button>
    </div>
  );

  const renderOTPStep = () => (
    <div className="space-y-4">
      <div className="text-center mb-6">
        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
          <Icon name="Shield" size={24} color="var(--color-primary)" />
        </div>
        <h3 className="text-xl font-semibold text-foreground font-heading mb-2">
          Verify OTP
        </h3>
        <p className="text-sm text-muted-foreground font-body">
          Enter the 6-digit OTP sent to +91 {formData?.mobile}
        </p>
      </div>

      <div className="flex justify-center space-x-3 mb-4">
        {formData?.otp?.map((digit, index) => (
          <input
            key={index}
            id={`reset-otp-${index}`}
            type="text"
            maxLength={1}
            value={digit}
            onChange={(e) => handleOtpChange(index, e?.target?.value)}
            className="w-12 h-12 text-center text-lg font-semibold border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-input text-foreground"
          />
        ))}
      </div>

      {errors?.otp && (
        <div className="bg-error/10 border border-error/20 rounded-lg p-3 flex items-center space-x-2">
          <Icon name="AlertCircle" size={16} color="var(--color-error)" />
          <span className="text-sm text-error font-body">{errors?.otp}</span>
        </div>
      )}

      <Button
        onClick={handleVerifyOTP}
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

      <div className="mt-4 p-3 bg-muted/50 rounded-lg border border-border">
        <p className="text-sm font-semibold text-foreground mb-1 font-heading">Demo OTP:</p>
        <p className="text-lg font-bold text-primary font-data">{mockOTP}</p>
      </div>
    </div>
  );

  const renderNewPasswordStep = () => (
    <div className="space-y-4">
      <div className="text-center mb-6">
        <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4">
          <Icon name="Lock" size={24} color="var(--color-success)" />
        </div>
        <h3 className="text-xl font-semibold text-foreground font-heading mb-2">
          Create New Password
        </h3>
        <p className="text-sm text-muted-foreground font-body">
          Enter a strong password for your account
        </p>
      </div>

      <Input
        label="New Password"
        type="password"
        name="newPassword"
        placeholder="Enter new password"
        value={formData?.newPassword}
        onChange={handleInputChange}
        error={errors?.newPassword}
        required
        minLength={6}
      />

      <Input
        label="Confirm New Password"
        type="password"
        name="confirmPassword"
        placeholder="Confirm new password"
        value={formData?.confirmPassword}
        onChange={handleInputChange}
        error={errors?.confirmPassword}
        required
      />

      <Button
        onClick={handleResetPassword}
        variant="default"
        size="lg"
        loading={isLoading}
        fullWidth
        iconName="Save"
        iconPosition="left"
        iconSize={16}
        className="font-body"
      >
        Reset Password
      </Button>
    </div>
  );

  return (
    <div className="space-y-6">
      {step === 'mobile' && renderMobileStep()}
      {step === 'otp' && renderOTPStep()}
      {step === 'newPassword' && renderNewPasswordStep()}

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
  );
};

export default ForgotPassword;