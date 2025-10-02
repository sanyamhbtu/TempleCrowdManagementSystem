import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TempleAnnouncements = ({ temple }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const announcements = [
    {
      id: 1,
      title: 'Special Darshan Timings for Janmashtami',
      content: `Extended darshan hours from 4:00 AM to 11:00 PM on Janmashtami (26th August). Special arrangements for devotees with advance booking priority.\n\nAdditional facilities:\n• Free prasadam distribution\n• Live streaming of celebrations\n• Enhanced security measures`,
      category: 'festival',
      priority: 'high',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
      author: 'Temple Administration',
      isActive: true
    },
    {
      id: 2,
      title: 'Temporary Parking Restrictions',
      content: `Due to ongoing construction work, the main parking area will be closed from 15th to 20th October. Alternative parking arrangements have been made at the community center (200m from temple).\n\nFree shuttle service available every 10 minutes.`,
      category: 'facility',
      priority: 'medium',
      timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000), // 6 hours ago
      author: 'Facilities Team',
      isActive: true
    },
    {
      id: 3,
      title: 'New Online Donation Portal Launched',
      content: `We are pleased to announce the launch of our secure online donation portal. Devotees can now make offerings digitally with instant receipt generation.\n\nSupported payment methods:\n• UPI\n• Credit/Debit Cards\n• Net Banking\n• Digital Wallets`,
      category: 'service',
      priority: 'low',
      timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
      author: 'Digital Services',
      isActive: true
    },
    {
      id: 4,
      title: 'COVID-19 Safety Guidelines Updated',
      content: `Updated safety protocols effective immediately:\n\n• Masks recommended for elderly devotees\n• Hand sanitization stations available\n• Maintain social distancing in queue areas\n• Temperature screening at entry points`,
      category: 'health',
      priority: 'medium',
      timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
      author: 'Health & Safety Committee',
      isActive: true
    },
    {
      id: 5,
      title: 'Volunteer Registration Open',
      content: `Join our temple volunteer program! We are looking for dedicated individuals to help with:\n\n• Crowd management during festivals\n• Assistance for elderly and disabled devotees\n• Event coordination\n• Digital services support\n\nTraining provided. Contact temple office for registration.`,
      category: 'volunteer',
      priority: 'low',
      timestamp: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // 1 week ago
      author: 'Volunteer Coordination',
      isActive: true
    }
  ];

  const categories = [
    { id: 'all', name: 'All Announcements', icon: 'Bell' },
    { id: 'festival', name: 'Festivals', icon: 'Calendar' },
    { id: 'facility', name: 'Facilities', icon: 'Building' },
    { id: 'service', name: 'Services', icon: 'Settings' },
    { id: 'health', name: 'Health & Safety', icon: 'Shield' },
    { id: 'volunteer', name: 'Volunteer', icon: 'Users' }
  ];

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'text-error bg-error/10 border-error/20';
      case 'medium': return 'text-warning bg-warning/10 border-warning/20';
      case 'low': return 'text-success bg-success/10 border-success/20';
      default: return 'text-muted-foreground bg-muted border-border';
    }
  };

  const formatTimestamp = (timestamp) => {
    const now = new Date();
    const diff = now - timestamp;
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(hours / 24);

    if (days > 0) return `${days} day${days > 1 ? 's' : ''} ago`;
    if (hours > 0) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
    return 'Just now';
  };

  const filteredAnnouncements = selectedCategory === 'all' 
    ? announcements 
    : announcements?.filter(ann => ann?.category === selectedCategory);

  return (
    <div className="bg-card rounded-lg shadow-soft p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-heading font-bold text-foreground flex items-center">
          <Icon name="Megaphone" size={24} className="mr-2 text-primary" />
          Temple Announcements
        </h2>
        
        <Button
          variant="outline"
          size="sm"
          iconName="RefreshCw"
          iconPosition="left"
          onClick={() => window.location?.reload()}
        >
          Refresh
        </Button>
      </div>
      {/* Category Filter */}
      <div className="mb-6">
        <div className="flex flex-wrap gap-2">
          {categories?.map((category) => (
            <Button
              key={category?.id}
              variant={selectedCategory === category?.id ? 'default' : 'outline'}
              size="sm"
              iconName={category?.icon}
              iconPosition="left"
              iconSize={16}
              onClick={() => setSelectedCategory(category?.id)}
              className="font-body"
            >
              {category?.name}
            </Button>
          ))}
        </div>
      </div>
      {/* Announcements List */}
      <div className="space-y-4">
        {filteredAnnouncements?.length > 0 ? (
          filteredAnnouncements?.map((announcement) => (
            <div
              key={announcement?.id}
              className="border border-border rounded-lg p-4 hover:shadow-soft transition-hover"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h3 className="text-lg font-heading font-semibold text-foreground mb-1">
                    {announcement?.title}
                  </h3>
                  <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                    <span className="flex items-center space-x-1">
                      <Icon name="User" size={14} />
                      <span>{announcement?.author}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <Icon name="Clock" size={14} />
                      <span>{formatTimestamp(announcement?.timestamp)}</span>
                    </span>
                  </div>
                </div>
                
                <div className={`px-2 py-1 rounded border text-xs font-medium ${
                  getPriorityColor(announcement?.priority)
                }`}>
                  {announcement?.priority?.toUpperCase()}
                </div>
              </div>

              {/* Content */}
              <div className="mb-3">
                <p className="text-foreground font-body leading-relaxed whitespace-pre-line">
                  {announcement?.content}
                </p>
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between pt-3 border-t border-border">
                <div className="flex items-center space-x-2">
                  <Icon 
                    name={categories?.find(cat => cat?.id === announcement?.category)?.icon || 'Bell'} 
                    size={16} 
                    className="text-primary" 
                  />
                  <span className="text-sm text-muted-foreground capitalize">
                    {announcement?.category}
                  </span>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    iconName="Share2"
                    iconPosition="left"
                    iconSize={14}
                  >
                    Share
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    iconName="Bookmark"
                    iconPosition="left"
                    iconSize={14}
                  >
                    Save
                  </Button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-8">
            <Icon name="Bell" size={48} className="mx-auto text-muted-foreground mb-4" />
            <p className="text-muted-foreground font-body">
              No announcements found for the selected category.
            </p>
          </div>
        )}
      </div>
      {/* Emergency Announcements Banner */}
      <div className="mt-6 bg-error/5 border border-error/20 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <Icon name="AlertTriangle" size={20} className="text-error mt-0.5" />
          <div>
            <h4 className="font-medium text-error mb-1">Emergency Notifications</h4>
            <p className="text-sm text-muted-foreground">
              In case of emergencies, announcements will be broadcast through the temple's PA system, 
              mobile app notifications, and SMS alerts. Use the SOS button for immediate assistance.
            </p>
          </div>
        </div>
      </div>
      {/* Subscription Notice */}
      <div className="mt-4 bg-primary/5 border border-primary/20 rounded-lg p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Icon name="Bell" size={20} className="text-primary" />
            <div>
              <p className="font-medium text-foreground">Stay Updated</p>
              <p className="text-sm text-muted-foreground">
                Enable notifications to receive important temple announcements
              </p>
            </div>
          </div>
          <Button
            variant="default"
            size="sm"
            iconName="Settings"
            iconPosition="left"
          >
            Manage Notifications
          </Button>
        </div>
      </div>
    </div>
  );
};

export default TempleAnnouncements;