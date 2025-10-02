import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const NotificationPanel = ({ notifications, onMarkAsRead, onMarkAllAsRead }) => {
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('temple-language') || 'en';
    setCurrentLanguage(savedLanguage);
  }, []);

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'booking': return 'Calendar';
      case 'temple': return 'Home';
      case 'emergency': return 'AlertTriangle';
      case 'payment': return 'CreditCard';
      case 'crowd': return 'Users';
      default: return 'Bell';
    }
  };

  const getNotificationColor = (type, priority) => {
    if (priority === 'high' || type === 'emergency') {
      return 'text-error bg-error/10 border-error/20';
    }
    switch (type) {
      case 'booking': return 'text-primary bg-primary/10 border-primary/20';
      case 'temple': return 'text-secondary bg-secondary/10 border-secondary/20';
      case 'payment': return 'text-success bg-success/10 border-success/20';
      case 'crowd': return 'text-warning bg-warning/10 border-warning/20';
      default: return 'text-muted-foreground bg-muted border-border';
    }
  };

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const notificationTime = new Date(timestamp);
    const diffInMinutes = Math.floor((now - notificationTime) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours}h ago`;
    
    const diffInDays = Math.floor(diffInHours / 24);
    return `${diffInDays}d ago`;
  };

  const filteredNotifications = notifications?.filter(notification => {
    if (filter === 'all') return true;
    if (filter === 'unread') return !notification?.read;
    return notification?.type === filter;
  });

  const unreadCount = notifications?.filter(n => !n?.read)?.length;

  const filterOptions = [
    { value: 'all', label: 'All', count: notifications?.length },
    { value: 'unread', label: 'Unread', count: unreadCount },
    { value: 'emergency', label: 'Emergency', count: notifications?.filter(n => n?.type === 'emergency')?.length },
    { value: 'booking', label: 'Bookings', count: notifications?.filter(n => n?.type === 'booking')?.length },
    { value: 'temple', label: 'Temple', count: notifications?.filter(n => n?.type === 'temple')?.length }
  ];

  return (
    <div className="bg-card border border-border rounded-lg shadow-soft">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <Icon name="Bell" size={20} className="text-foreground" />
            <h2 className="font-heading font-semibold text-xl text-foreground">
              Notifications
            </h2>
            {unreadCount > 0 && (
              <span className="bg-error text-error-foreground text-xs font-semibold px-2 py-1 rounded-full">
                {unreadCount}
              </span>
            )}
          </div>
          
          {unreadCount > 0 && (
            <Button
              variant="ghost"
              size="sm"
              iconName="CheckCheck"
              iconPosition="left"
              iconSize={14}
              onClick={onMarkAllAsRead}
            >
              Mark All Read
            </Button>
          )}
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-2">
          {filterOptions?.map(option => (
            <button
              key={option?.value}
              onClick={() => setFilter(option?.value)}
              className={`px-3 py-1 rounded-full text-sm font-caption transition-smooth ${
                filter === option?.value
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground hover:bg-muted/80'
              }`}
            >
              {option?.label}
              {option?.count > 0 && (
                <span className="ml-1 text-xs">({option?.count})</span>
              )}
            </button>
          ))}
        </div>
      </div>
      <div className="max-h-96 overflow-y-auto">
        {filteredNotifications?.length === 0 ? (
          <div className="text-center py-12">
            <Icon name="Bell" size={48} className="mx-auto text-muted-foreground mb-4" />
            <h3 className="font-heading font-medium text-lg text-foreground mb-2">
              No notifications
            </h3>
            <p className="text-muted-foreground font-body">
              {filter === 'all' ? "You're all caught up!"
                : `No ${filter} notifications found.`
              }
            </p>
          </div>
        ) : (
          <div className="divide-y divide-border">
            {filteredNotifications?.map((notification) => (
              <div
                key={notification?.id}
                className={`p-4 hover:bg-muted/50 transition-smooth cursor-pointer ${
                  !notification?.read ? 'bg-primary/5' : ''
                }`}
                onClick={() => onMarkAsRead(notification?.id)}
              >
                <div className="flex items-start space-x-3">
                  {/* Notification Icon */}
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 border ${getNotificationColor(notification?.type, notification?.priority)}`}>
                    <Icon 
                      name={getNotificationIcon(notification?.type)} 
                      size={16}
                    />
                  </div>

                  {/* Notification Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between">
                      <h4 className={`font-heading font-medium text-foreground ${!notification?.read ? 'font-semibold' : ''}`}>
                        {notification?.title}
                      </h4>
                      <div className="flex items-center space-x-2 flex-shrink-0 ml-2">
                        <span className="text-xs font-caption text-muted-foreground">
                          {formatTimeAgo(notification?.timestamp)}
                        </span>
                        {!notification?.read && (
                          <div className="w-2 h-2 bg-primary rounded-full"></div>
                        )}
                      </div>
                    </div>
                    
                    <p className="text-sm font-body text-muted-foreground mt-1 line-clamp-2">
                      {notification?.message}
                    </p>

                    {/* Additional Info */}
                    {notification?.temple && (
                      <div className="flex items-center mt-2 text-xs text-muted-foreground">
                        <Icon name="MapPin" size={12} className="mr-1" />
                        <span className="font-body">{notification?.temple}</span>
                      </div>
                    )}

                    {/* Action Buttons for Emergency */}
                    {notification?.type === 'emergency' && notification?.actions && (
                      <div className="flex gap-2 mt-3">
                        {notification?.actions?.map((action, index) => (
                          <Button
                            key={index}
                            variant={action?.type === 'primary' ? 'default' : 'outline'}
                            size="xs"
                            onClick={(e) => {
                              e?.stopPropagation();
                              action?.handler();
                            }}
                          >
                            {action?.label}
                          </Button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default NotificationPanel;