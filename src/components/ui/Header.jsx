import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [userRole, setUserRole] = useState('devotee');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const languages = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'hi', name: 'हिंदी', flag: '🇮🇳' },
    { code: 'gu', name: 'ગુજરાતી', flag: '🇮🇳' },
    { code: 'mr', name: 'मराठी', flag: '🇮🇳' },
    { code: 'te', name: 'తెలుగు', flag: '🇮🇳' },
    { code: 'bn', name: 'বাংলা', flag: '🇮🇳' },
  ];

  useEffect(() => {
    const savedLanguage = localStorage.getItem('temple-language') || 'en';
    const savedRole = localStorage.getItem('user-role') || 'devotee';
    const authStatus = localStorage.getItem('is-authenticated') === 'true';
    
    setCurrentLanguage(savedLanguage);
    setUserRole(savedRole);
    setIsAuthenticated(authStatus);
  }, []);

  const handleLanguageChange = (langCode) => {
    setCurrentLanguage(langCode);
    localStorage.setItem('temple-language', langCode);
  };

  const handleNavigation = (path) => {
    navigate(path);
    setIsMenuOpen(false);
  };

  const handleEmergencySOS = () => {
    // Emergency SOS functionality
    alert('Emergency SOS activated! Authorities have been notified.');
  };

  const getNavigationItems = () => {
    const baseItems = [
      { 
        label: 'Discover Temples', 
        path: '/temple-discovery-home', 
        icon: 'Search',
        roles: ['devotee', 'admin', 'authority', 'super-admin']
      },
      { 
        label: 'Book Darshan', 
        path: '/temple-details-booking', 
        icon: 'Calendar',
        roles: ['devotee', 'admin', 'authority', 'super-admin']
      },
      { 
        label: 'My Bookings', 
        path: '/my-bookings-dashboard', 
        icon: 'Ticket',
        roles: ['devotee'],
        requiresAuth: true
      },
      { 
        label: 'Temple Management', 
        path: '/temple-admin-dashboard', 
        icon: 'Settings',
        roles: ['admin']
      },
      { 
        label: 'Authority Center', 
        path: '/authority-control-center', 
        icon: 'Shield',
        roles: ['authority', 'super-admin']
      }
    ];

    return baseItems?.filter(item => 
      item?.roles?.includes(userRole) && 
      (!item?.requiresAuth || isAuthenticated)
    );
  };

  const primaryNavItems = getNavigationItems()?.slice(0, 4);
  const secondaryNavItems = getNavigationItems()?.slice(4);

  return (
    <>
      <header className="sticky top-0 z-100 bg-card border-b border-border shadow-soft">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center cursor-pointer" onClick={() => handleNavigation('/temple-discovery-home')}>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <Icon name="Home" size={20} color="white" />
                </div>
                <span className="font-heading font-semibold text-xl text-foreground">
                  Temple Crowd Manager
                </span>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-1">
              {primaryNavItems?.map((item) => (
                <Button
                  key={item?.path}
                  variant={location?.pathname === item?.path ? "default" : "ghost"}
                  size="sm"
                  iconName={item?.icon}
                  iconPosition="left"
                  iconSize={16}
                  onClick={() => handleNavigation(item?.path)}
                  className="font-body"
                >
                  {item?.label}
                </Button>
              ))}
              
              {secondaryNavItems?.length > 0 && (
                <div className="relative">
                  <Button
                    variant="ghost"
                    size="sm"
                    iconName="MoreHorizontal"
                    iconPosition="left"
                    iconSize={16}
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    className="font-body"
                  >
                    More
                  </Button>
                  
                  {isMenuOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-popover border border-border rounded-lg shadow-lg z-200">
                      {secondaryNavItems?.map((item) => (
                        <button
                          key={item?.path}
                          onClick={() => handleNavigation(item?.path)}
                          className="w-full text-left px-4 py-2 text-sm font-body text-popover-foreground hover:bg-muted transition-hover flex items-center space-x-2"
                        >
                          <Icon name={item?.icon} size={16} />
                          <span>{item?.label}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </nav>

            {/* Right Side Controls */}
            <div className="flex items-center space-x-3">
              {/* Language Selector */}
              <div className="relative">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                  className="font-caption"
                >
                  {languages?.find(lang => lang?.code === currentLanguage)?.flag} {currentLanguage?.toUpperCase()}
                </Button>
              </div>

              {/* Authentication */}
              {!isAuthenticated ? (
                <Button
                  variant="outline"
                  size="sm"
                  iconName="LogIn"
                  iconPosition="left"
                  iconSize={16}
                  onClick={() => handleNavigation('/user-authentication')}
                  className="font-body"
                >
                  Sign In
                </Button>
              ) : (
                <Button
                  variant="ghost"
                  size="sm"
                  iconName="User"
                  iconPosition="left"
                  iconSize={16}
                  onClick={() => handleNavigation('/my-bookings-dashboard')}
                  className="font-body"
                >
                  Profile
                </Button>
              )}

              {/* Mobile Menu Toggle */}
              <Button
                variant="ghost"
                size="sm"
                iconName={isMenuOpen ? "X" : "Menu"}
                iconSize={20}
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden"
              />
            </div>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-card border-t border-border">
            <div className="px-4 py-2 space-y-1">
              {getNavigationItems()?.map((item) => (
                <button
                  key={item?.path}
                  onClick={() => handleNavigation(item?.path)}
                  className={`w-full text-left px-3 py-2 rounded-md text-sm font-body transition-hover flex items-center space-x-3 ${
                    location?.pathname === item?.path
                      ? 'bg-primary text-primary-foreground'
                      : 'text-foreground hover:bg-muted'
                  }`}
                >
                  <Icon name={item?.icon} size={16} />
                  <span>{item?.label}</span>
                </button>
              ))}
              
              {/* Language Options in Mobile */}
              <div className="pt-2 border-t border-border mt-2">
                <div className="px-3 py-1 text-xs font-caption text-muted-foreground uppercase tracking-wide">
                  Language
                </div>
                <div className="grid grid-cols-2 gap-1">
                  {languages?.map((lang) => (
                    <button
                      key={lang?.code}
                      onClick={() => handleLanguageChange(lang?.code)}
                      className={`px-3 py-2 rounded-md text-sm font-caption transition-hover flex items-center space-x-2 ${
                        currentLanguage === lang?.code
                          ? 'bg-primary text-primary-foreground'
                          : 'text-foreground hover:bg-muted'
                      }`}
                    >
                      <span>{lang?.flag}</span>
                      <span>{lang?.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </header>
      {/* Emergency SOS Button */}
      <button
        onClick={handleEmergencySOS}
        className="fixed bottom-6 right-6 z-300 w-14 h-14 bg-error text-error-foreground rounded-full shadow-emergency hover:scale-105 transition-emergency flex items-center justify-center"
        aria-label="Emergency SOS"
      >
        <Icon name="AlertTriangle" size={24} color="white" />
      </button>
      {/* Crowd Status Indicator Component */}
      <div className="fixed bottom-6 left-6 z-200 bg-card border border-border rounded-lg shadow-soft p-3">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-success rounded-full animate-pulse-slow"></div>
          <span className="text-sm font-caption text-foreground">Temple Status: Normal</span>
        </div>
      </div>
    </>
  );
};

export default Header;