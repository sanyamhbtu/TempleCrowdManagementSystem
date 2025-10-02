import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const LoginForm = ({ onSwitchToRegister, onForgotPassword }) => {
  const [formData, setFormData] = useState({
    mobile: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const mockCredentials = {
    devotee: { mobile: '9876543210', password: 'devotee123' },
    admin: { mobile: '9876543211', password: 'admin123' },
    authority: { mobile: '9876543212', password: 'authority123' }
  };

  const handleInputChange = (e) => {
    const { name, value } = e?.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors?.[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData?.mobile) {
      newErrors.mobile = 'Mobile number is required';
    } else if (!/^[6-9]\d{9}$/?.test(formData?.mobile)) {
      newErrors.mobile = 'Please enter a valid 10-digit mobile number';
    }
    
    if (!formData?.password) {
      newErrors.password = 'Password is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    
    if (!validateForm()) return;
    
    setIsLoading(true);
    
    // Mock authentication
    setTimeout(() => {
      let userRole = 'devotee';
      let isValidCredentials = false;
      
      // Check credentials against mock data
      Object.entries(mockCredentials)?.forEach(([role, creds]) => {
        if (formData?.mobile === creds?.mobile && formData?.password === creds?.password) {
          userRole = role;
          isValidCredentials = true;
        }
      });
      
      if (isValidCredentials) {
        localStorage.setItem('is-authenticated', 'true');
        localStorage.setItem('user-role', userRole);
        localStorage.setItem('user-mobile', formData?.mobile);
        
        // Navigate based on role
        if (userRole === 'admin') {
          navigate('/temple-admin-dashboard');
        } else if (userRole === 'authority') {
          navigate('/authority-control-center');
        } else {
          navigate('/my-bookings-dashboard');
        }
      } else {
        setErrors({
          general: 'Invalid credentials. Please check mobile number and password.'
        });
      }
      
      setIsLoading(false);
    }, 1500);
  };

  const handleSocialLogin = (provider) => {
    // Mock social login
    alert(`${provider} login will be integrated soon!`);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {errors?.general && (
        <div className="bg-error/10 border border-error/20 rounded-lg p-3 flex items-center space-x-2">
          <Icon name="AlertCircle" size={16} color="var(--color-error)" />
          <span className="text-sm text-error font-body">{errors?.general}</span>
        </div>
      )}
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
        className="mb-4"
      />
      <div className="relative">
        <Input
          label="Password"
          type={showPassword ? "text" : "password"}
          name="password"
          placeholder="Enter your password"
          value={formData?.password}
          onChange={handleInputChange}
          error={errors?.password}
          required
          className="mb-2"
        />
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-3 top-9 text-muted-foreground hover:text-foreground transition-hover"
        >
          <Icon name={showPassword ? "EyeOff" : "Eye"} size={16} />
        </button>
      </div>
      <div className="flex justify-end">
        <Button
          variant="link"
          size="sm"
          onClick={onForgotPassword}
          className="text-primary hover:text-primary/80 font-body p-0"
        >
          Forgot Password?
        </Button>
      </div>
      <Button
        type="submit"
        variant="default"
        size="lg"
        loading={isLoading}
        fullWidth
        iconName="LogIn"
        iconPosition="left"
        iconSize={16}
        className="font-body"
      >
        Sign In
      </Button>
      <div className="relative my-6">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-border"></div>
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="px-2 bg-card text-muted-foreground font-caption">Or continue with</span>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => handleSocialLogin('Google')}
          className="font-body"
        >
          <Icon name="Chrome" size={16} className="mr-2" />
          Google
        </Button>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => handleSocialLogin('Facebook')}
          className="font-body"
        >
          <Icon name="Facebook" size={16} className="mr-2" />
          Facebook
        </Button>
      </div>
      <div className="text-center mt-6">
        <span className="text-sm text-muted-foreground font-body">
          Don't have an account?{' '}
        </span>
        <Button
          variant="link"
          size="sm"
          onClick={onSwitchToRegister}
          className="text-primary hover:text-primary/80 font-body p-0"
        >
          Create Account
        </Button>
      </div>
      {/* Mock Credentials Display */}
      <div className="mt-6 p-4 bg-muted/50 rounded-lg border border-border">
        <h4 className="text-sm font-semibold text-foreground mb-2 font-heading">Demo Credentials:</h4>
        <div className="space-y-1 text-xs font-caption text-muted-foreground">
          <div>Devotee: 9876543210 / devotee123</div>
          <div>Admin: 9876543211 / admin123</div>
          <div>Authority: 9876543212 / authority123</div>
        </div>
      </div>
    </form>
  );
};

export default LoginForm;