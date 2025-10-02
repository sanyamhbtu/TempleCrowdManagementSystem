import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';
import Icon from '../../../components/AppIcon';

const RegisterForm = ({ onSwitchToLogin }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    mobile: '',
    email: '',
    password: '',
    confirmPassword: '',
    age: '',
    aadhaar: '',
    agreeTerms: false,
    agreeKyc: false
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e?.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    if (errors?.[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData?.fullName?.trim()) {
      newErrors.fullName = 'Full name is required';
    } else if (formData?.fullName?.trim()?.length < 2) {
      newErrors.fullName = 'Name must be at least 2 characters';
    }
    
    if (!formData?.mobile) {
      newErrors.mobile = 'Mobile number is required';
    } else if (!/^[6-9]\d{9}$/?.test(formData?.mobile)) {
      newErrors.mobile = 'Please enter a valid 10-digit mobile number';
    }
    
    if (!formData?.email) {
      newErrors.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/?.test(formData?.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    if (!formData?.password) {
      newErrors.password = 'Password is required';
    } else if (formData?.password?.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    
    if (!formData?.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData?.password !== formData?.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    
    if (!formData?.age) {
      newErrors.age = 'Age is required';
    } else if (parseInt(formData?.age) < 13 || parseInt(formData?.age) > 120) {
      newErrors.age = 'Age must be between 13 and 120';
    }
    
    if (formData?.aadhaar && !/^\d{12}$/?.test(formData?.aadhaar)) {
      newErrors.aadhaar = 'Aadhaar number must be 12 digits';
    }
    
    if (!formData?.agreeTerms) {
      newErrors.agreeTerms = 'You must agree to the terms and conditions';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    
    if (!validateForm()) return;
    
    setIsLoading(true);
    
    // Mock registration
    setTimeout(() => {
      localStorage.setItem('is-authenticated', 'true');
      localStorage.setItem('user-role', 'devotee');
      localStorage.setItem('user-mobile', formData?.mobile);
      localStorage.setItem('user-email', formData?.email);
      localStorage.setItem('user-name', formData?.fullName);
      
      navigate('/my-bookings-dashboard');
      setIsLoading(false);
    }, 2000);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          label="Full Name"
          type="text"
          name="fullName"
          placeholder="Enter your full name"
          value={formData?.fullName}
          onChange={handleInputChange}
          error={errors?.fullName}
          required
        />

        <Input
          label="Age"
          type="number"
          name="age"
          placeholder="Enter your age"
          value={formData?.age}
          onChange={handleInputChange}
          error={errors?.age}
          required
          min="13"
          max="120"
        />
      </div>
      <Input
        label="Mobile Number"
        type="tel"
        name="mobile"
        placeholder="Enter 10-digit mobile number"
        value={formData?.mobile}
        onChange={handleInputChange}
        error={errors?.mobile}
        required
        maxLength={10}
      />
      <Input
        label="Email Address"
        type="email"
        name="email"
        placeholder="Enter your email address"
        value={formData?.email}
        onChange={handleInputChange}
        error={errors?.email}
        required
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="relative">
          <Input
            label="Password"
            type={showPassword ? "text" : "password"}
            name="password"
            placeholder="Create a password"
            value={formData?.password}
            onChange={handleInputChange}
            error={errors?.password}
            required
            minLength={6}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-9 text-muted-foreground hover:text-foreground transition-hover"
          >
            <Icon name={showPassword ? "EyeOff" : "Eye"} size={16} />
          </button>
        </div>

        <div className="relative">
          <Input
            label="Confirm Password"
            type={showConfirmPassword ? "text" : "password"}
            name="confirmPassword"
            placeholder="Confirm your password"
            value={formData?.confirmPassword}
            onChange={handleInputChange}
            error={errors?.confirmPassword}
            required
          />
          <button
            type="button"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            className="absolute right-3 top-9 text-muted-foreground hover:text-foreground transition-hover"
          >
            <Icon name={showConfirmPassword ? "EyeOff" : "Eye"} size={16} />
          </button>
        </div>
      </div>
      <div className="bg-muted/50 rounded-lg p-4 border border-border">
        <div className="flex items-center space-x-2 mb-3">
          <Icon name="Shield" size={16} color="var(--color-primary)" />
          <span className="text-sm font-semibold text-foreground font-heading">KYC Verification (Optional)</span>
        </div>
        
        <Input
          label="Aadhaar Number"
          type="text"
          name="aadhaar"
          placeholder="Enter 12-digit Aadhaar number (optional)"
          value={formData?.aadhaar}
          onChange={handleInputChange}
          error={errors?.aadhaar}
          maxLength={12}
          description="Required for one-person-one-token policy compliance"
        />

        <Checkbox
          label="I agree to KYC verification for enhanced booking privileges"
          checked={formData?.agreeKyc}
          onChange={handleInputChange}
          name="agreeKyc"
          className="mt-3"
        />
      </div>
      <div className="space-y-3">
        <Checkbox
          label="I agree to the Terms and Conditions and Privacy Policy"
          checked={formData?.agreeTerms}
          onChange={handleInputChange}
          name="agreeTerms"
          error={errors?.agreeTerms}
          required
        />
      </div>
      <Button
        type="submit"
        variant="default"
        size="lg"
        loading={isLoading}
        fullWidth
        iconName="UserPlus"
        iconPosition="left"
        iconSize={16}
        className="font-body"
      >
        Create Account
      </Button>
      <div className="text-center mt-6">
        <span className="text-sm text-muted-foreground font-body">
          Already have an account?{' '}
        </span>
        <Button
          variant="link"
          size="sm"
          onClick={onSwitchToLogin}
          className="text-primary hover:text-primary/80 font-body p-0"
        >
          Sign In
        </Button>
      </div>
    </form>
  );
};

export default RegisterForm;