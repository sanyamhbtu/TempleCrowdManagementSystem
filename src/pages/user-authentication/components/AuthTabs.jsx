import React from 'react';
import Button from '../../../components/ui/Button';

const AuthTabs = ({ activeTab, onTabChange }) => {
  const tabs = [
    { id: 'login', label: 'Sign In', icon: 'LogIn' },
    { id: 'register', label: 'Create Account', icon: 'UserPlus' }
  ];

  return (
    <div className="flex bg-muted rounded-lg p-1 mb-6">
      {tabs?.map((tab) => (
        <Button
          key={tab?.id}
          variant={activeTab === tab?.id ? "default" : "ghost"}
          size="sm"
          iconName={tab?.icon}
          iconPosition="left"
          iconSize={16}
          onClick={() => onTabChange(tab?.id)}
          className="flex-1 font-body"
        >
          {tab?.label}
        </Button>
      ))}
    </div>
  );
};

export default AuthTabs;