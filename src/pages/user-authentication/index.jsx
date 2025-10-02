import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Header from '../../components/ui/Header';
import AuthTabs from './components/AuthTabs';
import LoginForm from './components/LoginForm';
import RegisterForm from './components/RegisterForm';
import OTPVerification from './components/OTPVerification';
import ForgotPassword from './components/ForgotPassword';
import TrustSignals from './components/TrustSignals';
import LanguageSelector from './components/LanguageSelector';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const UserAuthentication = () => {
  const [activeTab, setActiveTab] = useState('login');
  const [currentView, setCurrentView] = useState('auth'); // auth, otp, forgotPassword
  const [otpData, setOtpData] = useState({ mobile: '', type: 'login' });
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const savedLanguage = localStorage.getItem('temple-language') || 'en';
    setCurrentLanguage(savedLanguage);

    // Check if user is already authenticated
    const isAuthenticated = localStorage.getItem('is-authenticated') === 'true';
    if (isAuthenticated) {
      const userRole = localStorage.getItem('user-role') || 'devotee';
      if (userRole === 'admin') {
        navigate('/temple-admin-dashboard');
      } else if (userRole === 'authority') {
        navigate('/authority-control-center');
      } else {
        navigate('/my-bookings-dashboard');
      }
    }

    // Handle language change events
    const handleLanguageChange = (event) => {
      setCurrentLanguage(event?.detail);
    };

    window.addEventListener('languageChanged', handleLanguageChange);
    return () => window.removeEventListener('languageChanged', handleLanguageChange);
  }, [navigate]);

  const handleSwitchToRegister = () => {
    setActiveTab('register');
  };

  const handleSwitchToLogin = () => {
    setActiveTab('login');
  };

  const handleForgotPassword = () => {
    setCurrentView('forgotPassword');
  };

  const handleOTPVerification = (mobile, type = 'login') => {
    setOtpData({ mobile, type });
    setCurrentView('otp');
  };

  const handleVerificationComplete = () => {
    // Mock successful verification
    localStorage.setItem('is-authenticated', 'true');
    localStorage.setItem('user-role', 'devotee');
    localStorage.setItem('user-mobile', otpData?.mobile);
    
    navigate('/my-bookings-dashboard');
  };

  const handlePasswordReset = () => {
    setCurrentView('auth');
    setActiveTab('login');
    // Show success message
    alert('Password reset successfully! Please login with your new password.');
  };

  const handleBackToAuth = () => {
    setCurrentView('auth');
  };

  const handleGuestAccess = () => {
    navigate('/temple-discovery-home');
  };

  const getContent = () => {
    switch (currentView) {
      case 'otp':
        return (
          <OTPVerification
            mobile={otpData?.mobile}
            onVerificationComplete={handleVerificationComplete}
            onBack={handleBackToAuth}
          />
        );
      case 'forgotPassword':
        return (
          <ForgotPassword
            onBack={handleBackToAuth}
            onPasswordReset={handlePasswordReset}
          />
        );
      default:
        return (
          <div className="space-y-6">
            <AuthTabs activeTab={activeTab} onTabChange={setActiveTab} />
            
            {activeTab === 'login' ? (
              <LoginForm
                onSwitchToRegister={handleSwitchToRegister}
                onForgotPassword={handleForgotPassword}
              />
            ) : (
              <RegisterForm
                onSwitchToLogin={handleSwitchToLogin}
              />
            )}
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            {/* Left Column - Branding & Trust Signals */}
            <div className="space-y-6">
              {/* Hero Section */}
              <div className="text-center lg:text-left">
                <div className="flex items-center justify-center lg:justify-start space-x-3 mb-4">
                  <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center">
                    <Icon name="Home" size={24} color="white" />
                  </div>
                  <h1 className="text-2xl font-bold text-foreground font-heading">
                    Temple Crowd Manager
                  </h1>
                </div>
                
                <h2 className="text-3xl lg:text-4xl font-bold text-foreground font-heading mb-4">
                  Your Spiritual Journey Starts Here
                </h2>
                
                <p className="text-lg text-muted-foreground font-body mb-6">
                  Book darshan slots, avoid crowds, and experience divine peace with our intelligent temple management system.
                </p>

                <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
                  <div className="flex items-center space-x-2 bg-success/10 px-3 py-2 rounded-full">
                    <Icon name="CheckCircle" size={16} color="var(--color-success)" />
                    <span className="text-sm font-medium text-success font-caption">Real-time Crowd Updates</span>
                  </div>
                  <div className="flex items-center space-x-2 bg-primary/10 px-3 py-2 rounded-full">
                    <Icon name="Calendar" size={16} color="var(--color-primary)" />
                    <span className="text-sm font-medium text-primary font-caption">Easy Slot Booking</span>
                  </div>
                  <div className="flex items-center space-x-2 bg-warning/10 px-3 py-2 rounded-full">
                    <Icon name="Shield" size={16} color="var(--color-warning)" />
                    <span className="text-sm font-medium text-warning font-caption">Secure & Verified</span>
                  </div>
                </div>
              </div>

              {/* Trust Signals */}
              <TrustSignals />

              {/* Guest Access */}
              <div className="bg-card border border-border rounded-lg p-6">
                <div className="text-center">
                  <h3 className="text-lg font-semibold text-foreground font-heading mb-2">
                    Just Browsing?
                  </h3>
                  <p className="text-sm text-muted-foreground font-body mb-4">
                    Explore temples and check crowd status without creating an account
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleGuestAccess}
                    iconName="Search"
                    iconPosition="left"
                    iconSize={16}
                    className="font-body"
                  >
                    Continue as Guest
                  </Button>
                </div>
              </div>

              {/* Language Selector */}
              <div className="flex justify-center lg:justify-start">
                <LanguageSelector />
              </div>
            </div>

            {/* Right Column - Authentication Form */}
            <div className="w-full">
              <div className="bg-card border border-border rounded-xl shadow-soft p-6 lg:p-8">
                {getContent()}
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Footer */}
      <footer className="bg-card border-t border-border mt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Icon name="Home" size={16} color="white" />
              </div>
              <span className="font-heading font-semibold text-foreground">Temple Crowd Manager</span>
            </div>
            
            <p className="text-sm text-muted-foreground font-body mb-4">
              Connecting devotees with divine experiences through intelligent crowd management
            </p>
            
            <div className="flex items-center justify-center space-x-6 text-sm text-muted-foreground font-caption">
              <a href="#" className="hover:text-primary transition-hover">Privacy Policy</a>
              <a href="#" className="hover:text-primary transition-hover">Terms of Service</a>
              <a href="#" className="hover:text-primary transition-hover">Support</a>
            </div>
            
            <div className="mt-4 pt-4 border-t border-border">
              <p className="text-xs text-muted-foreground font-caption">
                © {new Date()?.getFullYear()} Temple Crowd Manager. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default UserAuthentication;