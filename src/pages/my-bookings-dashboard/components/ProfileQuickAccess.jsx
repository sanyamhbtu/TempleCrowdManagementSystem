import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const ProfileQuickAccess = ({ userProfile, savedTemples, onUpdateProfile }) => {
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const navigate = useNavigate();

  useEffect(() => {
    const savedLanguage = localStorage.getItem('temple-language') || 'en';
    setCurrentLanguage(savedLanguage);
  }, []);

  const getKYCStatusColor = (status) => {
    switch (status) {
      case 'verified': return 'text-success bg-success/10 border-success/20';
      case 'pending': return 'text-warning bg-warning/10 border-warning/20';
      case 'rejected': return 'text-error bg-error/10 border-error/20';
      default: return 'text-muted-foreground bg-muted border-border';
    }
  };

  const getKYCStatusIcon = (status) => {
    switch (status) {
      case 'verified': return 'CheckCircle';
      case 'pending': return 'Clock';
      case 'rejected': return 'XCircle';
      default: return 'AlertCircle';
    }
  };

  const handleEditProfile = () => {
    navigate('/user-authentication?tab=profile');
  };

  const handleKYCVerification = () => {
    navigate('/user-authentication?tab=kyc');
  };

  const handleViewSavedTemples = () => {
    navigate('/temple-discovery-home?view=saved');
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-soft">
      <div className="p-6 border-b border-border">
        <h2 className="font-heading font-semibold text-xl text-foreground">
          Profile Overview
        </h2>
      </div>
      <div className="p-6 space-y-6">
        {/* User Info */}
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 rounded-full overflow-hidden bg-muted flex items-center justify-center">
            {userProfile?.avatar ? (
              <Image
                src={userProfile?.avatar}
                alt={userProfile?.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <Icon name="User" size={32} className="text-muted-foreground" />
            )}
          </div>
          
          <div className="flex-1">
            <h3 className="font-heading font-semibold text-lg text-foreground">
              {userProfile?.name}
            </h3>
            <p className="text-sm text-muted-foreground font-body">
              {userProfile?.email}
            </p>
            <p className="text-sm text-muted-foreground font-body">
              {userProfile?.phone}
            </p>
          </div>
          
          <Button
            variant="ghost"
            size="sm"
            iconName="Edit"
            iconPosition="left"
            iconSize={14}
            onClick={handleEditProfile}
          >
            Edit
          </Button>
        </div>

        {/* KYC Status */}
        <div className="bg-muted rounded-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-heading font-medium text-foreground">
              KYC Verification
            </h4>
            <div className={`flex items-center space-x-2 px-2 py-1 rounded-full border ${getKYCStatusColor(userProfile?.kycStatus)}`}>
              <Icon name={getKYCStatusIcon(userProfile?.kycStatus)} size={14} />
              <span className="text-xs font-caption">
                {userProfile?.kycStatus?.charAt(0)?.toUpperCase() + userProfile?.kycStatus?.slice(1)}
              </span>
            </div>
          </div>
          
          <div className="space-y-2 text-sm">
            <div className="flex items-center justify-between">
              <span className="font-caption text-muted-foreground">Aadhaar</span>
              <span className={`font-semibold ${userProfile?.documents?.aadhaar ? 'text-success' : 'text-error'}`}>
                {userProfile?.documents?.aadhaar ? 'Verified' : 'Not Verified'}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-caption text-muted-foreground">Phone</span>
              <span className={`font-semibold ${userProfile?.documents?.phone ? 'text-success' : 'text-error'}`}>
                {userProfile?.documents?.phone ? 'Verified' : 'Not Verified'}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-caption text-muted-foreground">Email</span>
              <span className={`font-semibold ${userProfile?.documents?.email ? 'text-success' : 'text-error'}`}>
                {userProfile?.documents?.email ? 'Verified' : 'Not Verified'}
              </span>
            </div>
          </div>
          
          {userProfile?.kycStatus !== 'verified' && (
            <Button
              variant="outline"
              size="sm"
              iconName="Shield"
              iconPosition="left"
              iconSize={14}
              onClick={handleKYCVerification}
              className="w-full mt-3"
            >
              Complete KYC Verification
            </Button>
          )}
        </div>

        {/* Saved Temples */}
        <div className="bg-muted rounded-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-heading font-medium text-foreground">
              Saved Temples
            </h4>
            <Button
              variant="ghost"
              size="sm"
              iconName="Eye"
              iconPosition="left"
              iconSize={14}
              onClick={handleViewSavedTemples}
            >
              View All
            </Button>
          </div>
          
          {savedTemples?.length === 0 ? (
            <p className="text-sm text-muted-foreground font-body text-center py-4">
              No saved temples yet
            </p>
          ) : (
            <div className="space-y-2">
              {savedTemples?.slice(0, 3)?.map((temple) => (
                <div key={temple?.id} className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded overflow-hidden">
                    <Image
                      src={temple?.image}
                      alt={temple?.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-foreground truncate">
                      {temple?.name}
                    </p>
                    <p className="text-xs text-muted-foreground font-body truncate">
                      {temple?.location}
                    </p>
                  </div>
                </div>
              ))}
              
              {savedTemples?.length > 3 && (
                <p className="text-xs text-muted-foreground font-caption text-center pt-2">
                  +{savedTemples?.length - 3} more temples
                </p>
              )}
            </div>
          )}
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-primary/10 rounded-lg p-3 text-center">
            <p className="text-2xl font-semibold text-primary">
              {userProfile?.stats?.totalBookings}
            </p>
            <p className="text-xs font-caption text-muted-foreground">
              Total Bookings
            </p>
          </div>
          
          <div className="bg-success/10 rounded-lg p-3 text-center">
            <p className="text-2xl font-semibold text-success">
              {userProfile?.stats?.completedVisits}
            </p>
            <p className="text-xs font-caption text-muted-foreground">
              Completed Visits
            </p>
          </div>
        </div>

        {/* Account Preferences */}
        <div className="space-y-3">
          <h4 className="font-heading font-medium text-foreground">
            Quick Actions
          </h4>
          
          <div className="space-y-2">
            <Button
              variant="ghost"
              size="sm"
              iconName="Bell"
              iconPosition="left"
              iconSize={14}
              onClick={() => navigate('/user-authentication?tab=notifications')}
              className="w-full justify-start"
            >
              Notification Settings
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              iconName="CreditCard"
              iconPosition="left"
              iconSize={14}
              onClick={() => navigate('/user-authentication?tab=payments')}
              className="w-full justify-start"
            >
              Payment Methods
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              iconName="HelpCircle"
              iconPosition="left"
              iconSize={14}
              onClick={() => navigate('/help-support')}
              className="w-full justify-start"
            >
              Help & Support
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileQuickAccess;