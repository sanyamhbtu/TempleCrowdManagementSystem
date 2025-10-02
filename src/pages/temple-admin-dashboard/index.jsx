import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import LiveCrowdMonitor from './components/LiveCrowdMonitor';
import SlotManagement from './components/SlotManagement';
import RevenueTracking from './components/RevenueTracking';
import CommunicationCenter from './components/CommunicationCenter';
import BookingManagement from './components/BookingManagement';
import StaffRoster from './components/StaffRoster';

const TempleAdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('crowd-monitor');
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [notifications, setNotifications] = useState([]);

  const mockNotifications = [
    {
      id: 1,
      type: 'warning',
      message: 'Crowd capacity reaching 85% - Consider crowd control measures',
      timestamp: new Date(Date.now() - 300000),
      read: false
    },
    {
      id: 2,
      type: 'info',
      message: 'New booking received for VIP darshan slot',
      timestamp: new Date(Date.now() - 600000),
      read: false
    },
    {
      id: 3,
      type: 'success',
      message: 'Revenue target for today achieved - ₹5,25,000',
      timestamp: new Date(Date.now() - 900000),
      read: true
    }
  ];

  useEffect(() => {
    const savedLanguage = localStorage.getItem('temple-language') || 'en';
    setCurrentLanguage(savedLanguage);
    setNotifications(mockNotifications);
  }, []);

  const navigationTabs = [
    {
      id: 'crowd-monitor',
      label: 'Live Crowd Monitor',
      icon: 'Users',
      component: LiveCrowdMonitor
    },
    {
      id: 'slot-management',
      label: 'Slot Management',
      icon: 'Calendar',
      component: SlotManagement
    },
    {
      id: 'revenue-tracking',
      label: 'Revenue Analytics',
      icon: 'IndianRupee',
      component: RevenueTracking
    },
    {
      id: 'booking-management',
      label: 'Booking Management',
      icon: 'Ticket',
      component: BookingManagement
    },
    {
      id: 'communication',
      label: 'Communication Center',
      icon: 'Megaphone',
      component: CommunicationCenter
    },
    {
      id: 'staff-roster',
      label: 'Staff Roster',
      icon: 'UserCheck',
      component: StaffRoster
    }
  ];

  const ActiveComponent = navigationTabs?.find(tab => tab?.id === activeTab)?.component || LiveCrowdMonitor;

  const unreadCount = notifications?.filter(n => !n?.read)?.length;

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'warning': return 'AlertTriangle';
      case 'error': return 'XCircle';
      case 'success': return 'CheckCircle';
      default: return 'Info';
    }
  };

  const getNotificationColor = (type) => {
    switch (type) {
      case 'warning': return 'text-warning bg-warning/10 border-warning/20';
      case 'error': return 'text-error bg-error/10 border-error/20';
      case 'success': return 'text-success bg-success/10 border-success/20';
      default: return 'text-primary bg-primary/10 border-primary/20';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Dashboard Header */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 mb-8">
          <div>
            <h1 className="font-heading font-bold text-3xl text-foreground">Temple Admin Dashboard</h1>
            <p className="font-body text-muted-foreground mt-2">
              Comprehensive temple management and crowd monitoring system
            </p>
          </div>
          
          {/* Quick Stats */}
          <div className="flex items-center space-x-4">
            <div className="p-4 bg-card border border-border rounded-lg">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-success rounded-full animate-pulse"></div>
                <span className="font-caption text-sm text-foreground">System Online</span>
              </div>
            </div>
            <div className="p-4 bg-card border border-border rounded-lg">
              <div className="flex items-center space-x-2">
                <Icon name="Users" size={16} className="text-primary" />
                <span className="font-body font-medium text-foreground">1,250</span>
                <span className="font-caption text-xs text-muted-foreground">Current Visitors</span>
              </div>
            </div>
            <div className="relative">
              <Button
                variant="ghost"
                size="sm"
                iconName="Bell"
                iconSize={16}
              >
                Notifications
              </Button>
              {unreadCount > 0 && (
                <div className="absolute -top-1 -right-1 w-5 h-5 bg-error text-error-foreground rounded-full flex items-center justify-center text-xs font-caption">
                  {unreadCount}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="border-b border-border mb-8">
          <nav className="flex space-x-1 overflow-x-auto">
            {navigationTabs?.map((tab) => (
              <button
                key={tab?.id}
                onClick={() => setActiveTab(tab?.id)}
                className={`flex items-center space-x-2 px-4 py-3 border-b-2 font-body text-sm whitespace-nowrap transition-colors ${
                  activeTab === tab?.id
                    ? 'border-primary text-primary bg-primary/5' :'border-transparent text-muted-foreground hover:text-foreground hover:bg-muted/50'
                }`}
              >
                <Icon name={tab?.icon} size={16} />
                <span>{tab?.label}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Notifications Panel */}
        {unreadCount > 0 && (
          <div className="mb-6 p-4 bg-card border border-border rounded-lg">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-heading font-semibold text-foreground">Recent Notifications</h3>
              <Button variant="ghost" size="sm" iconName="X" iconSize={14}>
                Dismiss All
              </Button>
            </div>
            <div className="space-y-2">
              {notifications?.filter(n => !n?.read)?.slice(0, 3)?.map((notification) => (
                <div key={notification?.id} className={`p-3 rounded-lg border ${getNotificationColor(notification?.type)}`}>
                  <div className="flex items-start space-x-3">
                    <Icon name={getNotificationIcon(notification?.type)} size={16} />
                    <div className="flex-1">
                      <p className="font-body text-sm">{notification?.message}</p>
                      <p className="font-caption text-xs opacity-75 mt-1">
                        {notification?.timestamp?.toLocaleTimeString()}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Main Content Area */}
        <div className="bg-card border border-border rounded-lg p-6">
          <ActiveComponent />
        </div>
      </div>
      {/* Emergency Alert Modal - Hidden by default */}
      <div className="hidden fixed inset-0 bg-black/50 flex items-center justify-center z-300 p-4" id="emergency-modal">
        <div className="bg-card border border-error rounded-lg w-full max-w-md">
          <div className="p-6">
            <div className="flex items-center space-x-3 mb-4">
              <div className="p-2 bg-error/10 rounded-lg">
                <Icon name="AlertTriangle" size={24} className="text-error" />
              </div>
              <div>
                <h3 className="font-heading font-semibold text-lg text-foreground">Emergency Alert</h3>
                <p className="font-body text-sm text-muted-foreground">Critical situation detected</p>
              </div>
            </div>
            <div className="space-y-4">
              <p className="font-body text-foreground">
                Crowd capacity has exceeded safe limits. Immediate action required.
              </p>
              <div className="flex items-center space-x-3">
                <Button variant="destructive">
                  Activate Emergency Protocol
                </Button>
                <Button variant="outline">
                  Dismiss
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TempleAdminDashboard;