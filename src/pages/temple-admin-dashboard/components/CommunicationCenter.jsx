import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';


const CommunicationCenter = () => {
  const [activeTab, setActiveTab] = useState('announcements');
  const [newAnnouncement, setNewAnnouncement] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('en');
  const [announcementType, setAnnouncementType] = useState('general');

  const recentAnnouncements = [
    {
      id: 1,
      message: "Special Aarti ceremony will begin at 6:00 PM today. All devotees are welcome to participate.",
      type: 'general',
      timestamp: new Date(Date.now() - 300000),
      language: 'en',
      status: 'active',
      reach: 1250
    },
    {
      id: 2,
      message: "Temple premises will be closed for cleaning from 2:00 PM to 3:00 PM.",
      type: 'maintenance',
      timestamp: new Date(Date.now() - 1800000),
      language: 'en',
      status: 'completed',
      reach: 890
    },
    {
      id: 3,
      message: "Emergency: Please maintain social distancing. Current capacity is at 85%.",
      type: 'emergency',
      timestamp: new Date(Date.now() - 3600000),
      language: 'en',
      status: 'active',
      reach: 2100
    }
  ];

  const emergencyContacts = [
    { name: 'Temple Security', phone: '+91 98765 43210', role: 'Security Chief', status: 'online' },
    { name: 'Medical Team', phone: '+91 98765 43211', role: 'Medical Officer', status: 'online' },
    { name: 'Fire Department', phone: '+91 98765 43212', role: 'Emergency Response', status: 'available' },
    { name: 'Police Station', phone: '+91 98765 43213', role: 'Law Enforcement', status: 'available' },
    { name: 'Temple Manager', phone: '+91 98765 43214', role: 'Operations Head', status: 'online' }
  ];

  const volunteerTeam = [
    { id: 1, name: 'Rajesh Kumar', role: 'Crowd Control', location: 'Main Entrance', status: 'active' },
    { id: 2, name: 'Priya Sharma', role: 'Information Desk', location: 'Reception', status: 'active' },
    { id: 3, name: 'Amit Patel', role: 'Queue Management', location: 'Darshan Queue', status: 'break' },
    { id: 4, name: 'Sunita Devi', role: 'Elderly Assistance', location: 'Prayer Hall', status: 'active' },
    { id: 5, name: 'Vikram Singh', role: 'Security Support', location: 'Courtyard', status: 'active' }
  ];

  const languages = [
    { code: 'en', name: 'English' },
    { code: 'hi', name: 'हिंदी' },
    { code: 'gu', name: 'ગુજરાતી' },
    { code: 'mr', name: 'मराठी' },
    { code: 'te', name: 'తెలుగు' },
    { code: 'bn', name: 'বাংলা' }
  ];

  const handleSendAnnouncement = () => {
    if (!newAnnouncement?.trim()) return;
    
    console.log('Sending announcement:', {
      message: newAnnouncement,
      type: announcementType,
      language: selectedLanguage
    });
    
    setNewAnnouncement('');
  };

  const handleEmergencyAlert = () => {
    console.log('Emergency alert triggered');
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'online': return 'text-success bg-success/10 border-success/20';
      case 'active': return 'text-success bg-success/10 border-success/20';
      case 'available': return 'text-warning bg-warning/10 border-warning/20';
      case 'break': return 'text-muted-foreground bg-muted border-border';
      case 'completed': return 'text-muted-foreground bg-muted border-border';
      default: return 'text-foreground bg-card border-border';
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'emergency': return 'text-error bg-error/10 border-error/20';
      case 'maintenance': return 'text-warning bg-warning/10 border-warning/20';
      default: return 'text-primary bg-primary/10 border-primary/20';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-heading font-semibold text-xl text-foreground">Communication Center</h2>
          <p className="font-body text-sm text-muted-foreground mt-1">Manage announcements and coordinate with team</p>
        </div>
        <Button
          variant="destructive"
          iconName="AlertTriangle"
          iconPosition="left"
          iconSize={16}
          onClick={handleEmergencyAlert}
        >
          Emergency Alert
        </Button>
      </div>
      {/* Tab Navigation */}
      <div className="border-b border-border">
        <nav className="flex space-x-8">
          {[
            { id: 'announcements', label: 'Announcements', icon: 'Megaphone' },
            { id: 'emergency', label: 'Emergency Contacts', icon: 'Phone' },
            { id: 'volunteers', label: 'Volunteer Team', icon: 'Users' }
          ]?.map((tab) => (
            <button
              key={tab?.id}
              onClick={() => setActiveTab(tab?.id)}
              className={`flex items-center space-x-2 py-3 px-1 border-b-2 font-body text-sm transition-colors ${
                activeTab === tab?.id
                  ? 'border-primary text-primary' :'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              <Icon name={tab?.icon} size={16} />
              <span>{tab?.label}</span>
            </button>
          ))}
        </nav>
      </div>
      {/* Announcements Tab */}
      {activeTab === 'announcements' && (
        <div className="space-y-6">
          {/* Create Announcement */}
          <div className="p-6 bg-card border border-border rounded-lg">
            <h3 className="font-heading font-semibold text-lg text-foreground mb-4">Create Announcement</h3>
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block font-body text-sm font-medium text-foreground mb-2">Language</label>
                  <select
                    value={selectedLanguage}
                    onChange={(e) => setSelectedLanguage(e?.target?.value)}
                    className="w-full p-3 border border-border rounded-lg bg-input text-foreground font-body"
                  >
                    {languages?.map((lang) => (
                      <option key={lang?.code} value={lang?.code}>{lang?.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-body text-sm font-medium text-foreground mb-2">Type</label>
                  <select
                    value={announcementType}
                    onChange={(e) => setAnnouncementType(e?.target?.value)}
                    className="w-full p-3 border border-border rounded-lg bg-input text-foreground font-body"
                  >
                    <option value="general">General</option>
                    <option value="maintenance">Maintenance</option>
                    <option value="emergency">Emergency</option>
                    <option value="event">Special Event</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block font-body text-sm font-medium text-foreground mb-2">Message</label>
                <textarea
                  value={newAnnouncement}
                  onChange={(e) => setNewAnnouncement(e?.target?.value)}
                  placeholder="Enter your announcement message..."
                  rows={4}
                  className="w-full p-3 border border-border rounded-lg bg-input text-foreground font-body resize-none"
                />
              </div>
              <div className="flex items-center space-x-3">
                <Button
                  variant="default"
                  iconName="Send"
                  iconPosition="left"
                  iconSize={16}
                  onClick={handleSendAnnouncement}
                  disabled={!newAnnouncement?.trim()}
                >
                  Send Announcement
                </Button>
                <Button
                  variant="outline"
                  iconName="Volume2"
                  iconPosition="left"
                  iconSize={16}
                >
                  Broadcast Audio
                </Button>
              </div>
            </div>
          </div>

          {/* Recent Announcements */}
          <div className="p-6 bg-card border border-border rounded-lg">
            <h3 className="font-heading font-semibold text-lg text-foreground mb-4">Recent Announcements</h3>
            <div className="space-y-4">
              {recentAnnouncements?.map((announcement) => (
                <div key={announcement?.id} className="p-4 bg-muted rounded-lg">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      <span className={`px-2 py-1 rounded-md text-xs font-caption border ${getTypeColor(announcement?.type)}`}>
                        {announcement?.type?.toUpperCase()}
                      </span>
                      <span className={`px-2 py-1 rounded-md text-xs font-caption border ${getStatusColor(announcement?.status)}`}>
                        {announcement?.status?.toUpperCase()}
                      </span>
                    </div>
                    <div className="text-right">
                      <div className="font-caption text-xs text-muted-foreground">
                        {announcement?.timestamp?.toLocaleTimeString()}
                      </div>
                      <div className="font-caption text-xs text-muted-foreground">
                        Reached: {announcement?.reach} people
                      </div>
                    </div>
                  </div>
                  <p className="font-body text-foreground mb-3">{announcement?.message}</p>
                  <div className="flex items-center space-x-2">
                    <Button variant="ghost" size="sm" iconName="Edit" iconSize={14}>
                      Edit
                    </Button>
                    <Button variant="ghost" size="sm" iconName="Copy" iconSize={14}>
                      Duplicate
                    </Button>
                    <Button variant="ghost" size="sm" iconName="Trash2" iconSize={14}>
                      Delete
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
      {/* Emergency Contacts Tab */}
      {activeTab === 'emergency' && (
        <div className="space-y-6">
          <div className="p-6 bg-card border border-border rounded-lg">
            <h3 className="font-heading font-semibold text-lg text-foreground mb-4">Emergency Contacts</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {emergencyContacts?.map((contact, index) => (
                <div key={index} className="p-4 bg-muted rounded-lg">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-error/10 rounded-lg">
                        <Icon name="Phone" size={16} className="text-error" />
                      </div>
                      <div>
                        <div className="font-body font-medium text-foreground">{contact?.name}</div>
                        <div className="font-caption text-xs text-muted-foreground">{contact?.role}</div>
                      </div>
                    </div>
                    <span className={`px-2 py-1 rounded-md text-xs font-caption border ${getStatusColor(contact?.status)}`}>
                      {contact?.status?.toUpperCase()}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      iconName="Phone"
                      iconPosition="left"
                      iconSize={14}
                    >
                      Call
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      iconName="MessageSquare"
                      iconSize={14}
                    >
                      Message
                    </Button>
                  </div>
                  <div className="mt-2 font-data text-sm text-muted-foreground">{contact?.phone}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
      {/* Volunteers Tab */}
      {activeTab === 'volunteers' && (
        <div className="space-y-6">
          <div className="p-6 bg-card border border-border rounded-lg">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-heading font-semibold text-lg text-foreground">Volunteer Team</h3>
              <Button
                variant="outline"
                iconName="UserPlus"
                iconPosition="left"
                iconSize={16}
              >
                Add Volunteer
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {volunteerTeam?.map((volunteer) => (
                <div key={volunteer?.id} className="p-4 bg-muted rounded-lg">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                        <Icon name="User" size={16} className="text-primary" />
                      </div>
                      <div>
                        <div className="font-body font-medium text-foreground">{volunteer?.name}</div>
                        <div className="font-caption text-xs text-muted-foreground">{volunteer?.role}</div>
                      </div>
                    </div>
                    <span className={`px-2 py-1 rounded-md text-xs font-caption border ${getStatusColor(volunteer?.status)}`}>
                      {volunteer?.status?.toUpperCase()}
                    </span>
                  </div>
                  <div className="mb-3">
                    <div className="flex items-center space-x-2">
                      <Icon name="MapPin" size={14} className="text-muted-foreground" />
                      <span className="font-caption text-sm text-muted-foreground">{volunteer?.location}</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      iconName="MessageSquare"
                      iconSize={14}
                    >
                      Message
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      iconName="MapPin"
                      iconSize={14}
                    >
                      Locate
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CommunicationCenter;