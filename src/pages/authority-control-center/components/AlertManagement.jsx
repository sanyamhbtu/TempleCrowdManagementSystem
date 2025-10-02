import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AlertManagement = ({ temples, onBroadcastAlert }) => {
  const [activeTab, setActiveTab] = useState('broadcast');
  const [alertHistory, setAlertHistory] = useState([]);
  const [newAlert, setNewAlert] = useState({
    type: 'general',
    priority: 'medium',
    title: '',
    message: '',
    targetTemples: [],
    channels: ['app', 'sms']
  });

  const tabs = [
    { id: 'broadcast', label: 'Broadcast Alerts', icon: 'Megaphone' },
    { id: 'history', label: 'Alert History', icon: 'History' },
    { id: 'templates', label: 'Templates', icon: 'FileText' },
    { id: 'settings', label: 'Settings', icon: 'Settings' }
  ];

  const alertTypes = [
    { value: 'general', label: 'General Announcement', icon: 'Info' },
    { value: 'emergency', label: 'Emergency Alert', icon: 'AlertTriangle' },
    { value: 'crowd_control', label: 'Crowd Control', icon: 'Users' },
    { value: 'weather', label: 'Weather Warning', icon: 'Cloud' },
    { value: 'security', label: 'Security Notice', icon: 'Shield' },
    { value: 'maintenance', label: 'Maintenance Update', icon: 'Tool' }
  ];

  const priorityLevels = [
    { value: 'low', label: 'Low', color: 'text-success' },
    { value: 'medium', label: 'Medium', color: 'text-warning' },
    { value: 'high', label: 'High', color: 'text-error' },
    { value: 'critical', label: 'Critical', color: 'text-error' }
  ];

  const broadcastChannels = [
    { id: 'app', label: 'Mobile App', icon: 'Smartphone' },
    { id: 'sms', label: 'SMS', icon: 'MessageSquare' },
    { id: 'loudspeaker', label: 'Temple Speakers', icon: 'Volume2' },
    { id: 'display', label: 'Digital Displays', icon: 'Monitor' },
    { id: 'website', label: 'Website Banner', icon: 'Globe' }
  ];

  const alertTemplates = [
    {
      id: 1,
      name: 'Crowd Overflow Warning',
      type: 'crowd_control',
      priority: 'high',
      message: `Temple capacity is reaching maximum limit. Please consider visiting during off-peak hours for a better darshan experience.\n\nAlternative timings: 6:00 AM - 8:00 AM or 7:00 PM - 9:00 PM`
    },
    {
      id: 2,
      name: 'Emergency Evacuation',
      type: 'emergency',
      priority: 'critical',
      message: `EMERGENCY: Please evacuate the temple premises immediately and follow the instructions of temple staff and volunteers.\n\nAssembly point: Main parking area\nEmergency contact: 108`
    },
    {
      id: 3,
      name: 'Weather Alert',
      type: 'weather',
      priority: 'medium',
      message: `Weather Alert: Heavy rainfall expected in the next 2 hours. Please plan your visit accordingly.\n\nTemple remains open with covered walkways available.`
    },
    {
      id: 4,
      name: 'Festival Announcement',
      type: 'general',
      priority: 'medium',
      message: `Special festival celebrations today! Extended darshan timings and special prasadam distribution.\n\nTimings: 4:00 AM - 11:00 PM\nSpecial events: 6:00 PM onwards`
    }
  ];

  useEffect(() => {
    // Load alert history from localStorage or API
    const savedHistory = localStorage.getItem('alert-history');
    if (savedHistory) {
      setAlertHistory(JSON.parse(savedHistory));
    }
  }, []);

  const handleSendAlert = () => {
    const alert = {
      id: Date.now(),
      ...newAlert,
      timestamp: new Date(),
      status: 'sent',
      recipientCount: newAlert?.targetTemples?.length === 0 ? temples?.length : newAlert?.targetTemples?.length
    };

    const updatedHistory = [alert, ...alertHistory];
    setAlertHistory(updatedHistory);
    localStorage.setItem('alert-history', JSON.stringify(updatedHistory));

    onBroadcastAlert(alert);

    // Reset form
    setNewAlert({
      type: 'general',
      priority: 'medium',
      title: '',
      message: '',
      targetTemples: [],
      channels: ['app', 'sms']
    });
  };

  const handleUseTemplate = (template) => {
    setNewAlert({
      ...newAlert,
      type: template?.type,
      priority: template?.priority,
      title: template?.name,
      message: template?.message
    });
    setActiveTab('broadcast');
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'critical': return 'bg-error text-error-foreground';
      case 'high': return 'bg-error/80 text-error-foreground';
      case 'medium': return 'bg-warning text-warning-foreground';
      case 'low': return 'bg-success text-success-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getTypeIcon = (type) => {
    const alertType = alertTypes?.find(t => t?.value === type);
    return alertType ? alertType?.icon : 'Info';
  };

  return (
    <div className="bg-card border border-border rounded-lg h-full flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <h3 className="font-heading font-semibold text-lg text-foreground mb-4">Alert Management System</h3>

        {/* Tabs */}
        <div className="flex space-x-1 bg-muted rounded-lg p-1">
          {tabs?.map((tab) => (
            <button
              key={tab?.id}
              onClick={() => setActiveTab(tab?.id)}
              className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-body transition-hover ${
                activeTab === tab?.id
                  ? 'bg-card text-foreground shadow-soft'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Icon name={tab?.icon} size={14} />
              <span>{tab?.label}</span>
            </button>
          ))}
        </div>
      </div>
      {/* Content */}
      <div className="flex-1 p-4 overflow-y-auto">
        {/* Broadcast Alerts Tab */}
        {activeTab === 'broadcast' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Alert Composition */}
              <div className="space-y-4">
                <h4 className="font-body font-semibold text-foreground">Compose Alert</h4>

                {/* Alert Type */}
                <div>
                  <label className="block text-sm font-body text-foreground mb-2">Alert Type</label>
                  <div className="grid grid-cols-2 gap-2">
                    {alertTypes?.map((type) => (
                      <button
                        key={type?.value}
                        onClick={() => setNewAlert({...newAlert, type: type?.value})}
                        className={`p-3 border rounded-lg text-left transition-hover ${
                          newAlert?.type === type?.value
                            ? 'border-primary bg-primary/10 text-primary' :'border-border hover:border-primary/50'
                        }`}
                      >
                        <div className="flex items-center space-x-2">
                          <Icon name={type?.icon} size={16} />
                          <span className="text-sm font-body">{type?.label}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Priority */}
                <div>
                  <label className="block text-sm font-body text-foreground mb-2">Priority Level</label>
                  <div className="flex space-x-2">
                    {priorityLevels?.map((priority) => (
                      <button
                        key={priority?.value}
                        onClick={() => setNewAlert({...newAlert, priority: priority?.value})}
                        className={`px-3 py-2 rounded-md text-sm font-body transition-hover ${
                          newAlert?.priority === priority?.value
                            ? getPriorityColor(priority?.value)
                            : 'border border-border hover:border-primary/50'
                        }`}
                      >
                        {priority?.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Title */}
                <div>
                  <label className="block text-sm font-body text-foreground mb-1">Alert Title</label>
                  <input
                    type="text"
                    value={newAlert?.title}
                    onChange={(e) => setNewAlert({...newAlert, title: e?.target?.value})}
                    className="w-full px-3 py-2 border border-border rounded-md text-sm font-body bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="Enter alert title"
                  />
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-body text-foreground mb-1">Message Content</label>
                  <textarea
                    value={newAlert?.message}
                    onChange={(e) => setNewAlert({...newAlert, message: e?.target?.value})}
                    className="w-full px-3 py-2 border border-border rounded-md text-sm font-body bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    rows={4}
                    placeholder="Enter your message here..."
                  />
                  <div className="text-xs text-muted-foreground mt-1">
                    {newAlert?.message?.length}/500 characters
                  </div>
                </div>
              </div>

              {/* Targeting & Channels */}
              <div className="space-y-4">
                <h4 className="font-body font-semibold text-foreground">Targeting & Distribution</h4>

                {/* Target Temples */}
                <div>
                  <label className="block text-sm font-body text-foreground mb-2">Target Temples</label>
                  <div className="border border-border rounded-lg p-3 max-h-40 overflow-y-auto">
                    <div className="space-y-2">
                      <label className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          checked={newAlert?.targetTemples?.length === 0}
                          onChange={(e) => {
                            if (e?.target?.checked) {
                              setNewAlert({...newAlert, targetTemples: []});
                            }
                          }}
                          className="rounded"
                        />
                        <span className="text-sm font-body text-foreground font-medium">All Temples</span>
                      </label>
                      {temples?.slice(0, 8)?.map((temple) => (
                        <label key={temple?.id} className="flex items-center space-x-2">
                          <input
                            type="checkbox"
                            checked={newAlert?.targetTemples?.includes(temple?.id)}
                            onChange={(e) => {
                              if (e?.target?.checked) {
                                setNewAlert({
                                  ...newAlert,
                                  targetTemples: [...newAlert?.targetTemples, temple?.id]
                                });
                              } else {
                                setNewAlert({
                                  ...newAlert,
                                  targetTemples: newAlert?.targetTemples?.filter(id => id !== temple?.id)
                                });
                              }
                            }}
                            className="rounded"
                          />
                          <span className="text-sm font-body text-foreground">{temple?.name}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Broadcast Channels */}
                <div>
                  <label className="block text-sm font-body text-foreground mb-2">Broadcast Channels</label>
                  <div className="space-y-2">
                    {broadcastChannels?.map((channel) => (
                      <label key={channel?.id} className="flex items-center space-x-3 p-2 border border-border rounded-lg hover:bg-muted transition-hover">
                        <input
                          type="checkbox"
                          checked={newAlert?.channels?.includes(channel?.id)}
                          onChange={(e) => {
                            if (e?.target?.checked) {
                              setNewAlert({
                                ...newAlert,
                                channels: [...newAlert?.channels, channel?.id]
                              });
                            } else {
                              setNewAlert({
                                ...newAlert,
                                channels: newAlert?.channels?.filter(c => c !== channel?.id)
                              });
                            }
                          }}
                          className="rounded"
                        />
                        <Icon name={channel?.icon} size={16} className="text-muted-foreground" />
                        <span className="text-sm font-body text-foreground">{channel?.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Send Button */}
                <Button
                  variant="default"
                  fullWidth
                  iconName="Send"
                  iconPosition="left"
                  onClick={handleSendAlert}
                  disabled={!newAlert?.title || !newAlert?.message || newAlert?.channels?.length === 0}
                >
                  Send Alert
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Alert History Tab */}
        {activeTab === 'history' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="font-body font-semibold text-foreground">Recent Alerts</h4>
              <div className="text-sm text-muted-foreground">
                {alertHistory?.length} alerts sent
              </div>
            </div>

            {alertHistory?.length === 0 ? (
              <div className="text-center py-8">
                <Icon name="MessageSquare" size={48} className="text-muted-foreground mx-auto mb-3" />
                <div className="font-body text-foreground mb-1">No alerts sent yet</div>
                <div className="text-sm text-muted-foreground">Your broadcast history will appear here</div>
              </div>
            ) : (
              <div className="space-y-3">
                {alertHistory?.map((alert) => (
                  <div key={alert?.id} className="border border-border rounded-lg p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center space-x-3">
                        <Icon name={getTypeIcon(alert?.type)} size={16} className="text-muted-foreground" />
                        <div>
                          <div className="font-body font-medium text-foreground">{alert?.title}</div>
                          <div className="text-sm text-muted-foreground">
                            {new Date(alert.timestamp)?.toLocaleString('en-IN')}
                          </div>
                        </div>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs font-caption ${getPriorityColor(alert?.priority)}`}>
                        {alert?.priority?.toUpperCase()}
                      </span>
                    </div>
                    
                    <p className="text-sm text-foreground mb-3 line-clamp-2">{alert?.message}</p>
                    
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <div className="flex items-center space-x-4">
                        <span>Recipients: {alert?.recipientCount}</span>
                        <span>Channels: {alert?.channels?.join(', ')}</span>
                      </div>
                      <span className="text-success">Delivered</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Templates Tab */}
        {activeTab === 'templates' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="font-body font-semibold text-foreground">Alert Templates</h4>
              <Button variant="outline" size="sm" iconName="Plus">
                Create Template
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {alertTemplates?.map((template) => (
                <div key={template?.id} className="border border-border rounded-lg p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      <Icon name={getTypeIcon(template?.type)} size={16} className="text-muted-foreground" />
                      <div>
                        <div className="font-body font-medium text-foreground">{template?.name}</div>
                        <span className={`text-xs px-2 py-1 rounded-full ${getPriorityColor(template?.priority)}`}>
                          {template?.priority?.toUpperCase()}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <p className="text-sm text-muted-foreground mb-3 line-clamp-3">{template?.message}</p>
                  
                  <div className="flex space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      fullWidth
                      onClick={() => handleUseTemplate(template)}
                    >
                      Use Template
                    </Button>
                    <Button variant="ghost" size="sm" iconName="Edit">
                      Edit
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Settings Tab */}
        {activeTab === 'settings' && (
          <div className="space-y-6">
            <h4 className="font-body font-semibold text-foreground">Alert System Settings</h4>

            <div className="space-y-4">
              <div className="border border-border rounded-lg p-4">
                <h5 className="font-body font-medium text-foreground mb-3">Default Settings</h5>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-body text-foreground">Auto-save drafts</span>
                    <input type="checkbox" defaultChecked className="rounded" />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-body text-foreground">Require confirmation for critical alerts</span>
                    <input type="checkbox" defaultChecked className="rounded" />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-body text-foreground">Send delivery reports</span>
                    <input type="checkbox" defaultChecked className="rounded" />
                  </div>
                </div>
              </div>

              <div className="border border-border rounded-lg p-4">
                <h5 className="font-body font-medium text-foreground mb-3">Rate Limiting</h5>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-body text-foreground">Max alerts per hour</span>
                    <input 
                      type="number" 
                      defaultValue={10} 
                      className="w-20 px-2 py-1 border border-border rounded text-sm"
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-body text-foreground">Cooldown between alerts (minutes)</span>
                    <input 
                      type="number" 
                      defaultValue={5} 
                      className="w-20 px-2 py-1 border border-border rounded text-sm"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AlertManagement;