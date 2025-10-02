import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const EmergencyCoordination = ({ emergencyAlerts, onAlertUpdate, volunteers }) => {
  const [activeTab, setActiveTab] = useState('incidents');
  const [newIncident, setNewIncident] = useState({
    templeName: '',
    type: '',
    severity: 'medium',
    description: '',
    location: ''
  });
  const [showNewIncidentForm, setShowNewIncidentForm] = useState(false);

  const tabs = [
    { id: 'incidents', label: 'Active Incidents', icon: 'AlertTriangle', count: emergencyAlerts?.length },
    { id: 'volunteers', label: 'Volunteer Deployment', icon: 'Users', count: volunteers?.filter(v => v?.status === 'active')?.length },
    { id: 'communication', label: 'Communication Hub', icon: 'MessageSquare', count: 0 },
    { id: 'resources', label: 'Resource Management', icon: 'Package', count: 0 }
  ];

  const incidentTypes = [
    { value: 'crowd_overflow', label: 'Crowd Overflow' },
    { value: 'medical_emergency', label: 'Medical Emergency' },
    { value: 'security_threat', label: 'Security Threat' },
    { value: 'infrastructure_issue', label: 'Infrastructure Issue' },
    { value: 'weather_related', label: 'Weather Related' },
    { value: 'other', label: 'Other' }
  ];

  const severityLevels = [
    { value: 'low', label: 'Low', color: 'text-success' },
    { value: 'medium', label: 'Medium', color: 'text-warning' },
    { value: 'high', label: 'High', color: 'text-error' },
    { value: 'critical', label: 'Critical', color: 'text-error' }
  ];

  const handleCreateIncident = () => {
    const incident = {
      id: Date.now(),
      ...newIncident,
      timestamp: new Date(),
      status: 'active',
      assignedVolunteers: [],
      updates: []
    };
    
    onAlertUpdate([...emergencyAlerts, incident]);
    setNewIncident({
      templeName: '',
      type: '',
      severity: 'medium',
      description: '',
      location: ''
    });
    setShowNewIncidentForm(false);
  };

  const handleUpdateIncidentStatus = (incidentId, newStatus) => {
    const updatedAlerts = emergencyAlerts?.map(alert =>
      alert?.id === incidentId ? { ...alert, status: newStatus } : alert
    );
    onAlertUpdate(updatedAlerts);
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'critical': return 'bg-error text-error-foreground';
      case 'high': return 'bg-error/80 text-error-foreground';
      case 'medium': return 'bg-warning text-warning-foreground';
      case 'low': return 'bg-success text-success-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'bg-error text-error-foreground';
      case 'investigating': return 'bg-warning text-warning-foreground';
      case 'resolved': return 'bg-success text-success-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg h-full flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between">
          <h3 className="font-heading font-semibold text-lg text-foreground">Emergency Coordination</h3>
          <Button
            variant="default"
            size="sm"
            iconName="Plus"
            iconPosition="left"
            onClick={() => setShowNewIncidentForm(true)}
          >
            Report Incident
          </Button>
        </div>

        {/* Tabs */}
        <div className="flex space-x-1 mt-4 bg-muted rounded-lg p-1">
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
              {tab?.count > 0 && (
                <span className="bg-primary text-primary-foreground text-xs px-1.5 py-0.5 rounded-full">
                  {tab?.count}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>
      {/* Content */}
      <div className="flex-1 p-4 overflow-y-auto">
        {/* Active Incidents Tab */}
        {activeTab === 'incidents' && (
          <div className="space-y-4">
            {emergencyAlerts?.length === 0 ? (
              <div className="text-center py-8">
                <Icon name="CheckCircle" size={48} className="text-success mx-auto mb-3" />
                <div className="font-body text-foreground mb-1">No Active Incidents</div>
                <div className="text-sm text-muted-foreground">All temples are operating normally</div>
              </div>
            ) : (
              emergencyAlerts?.map((alert) => (
                <div key={alert?.id} className="border border-border rounded-lg p-4 space-y-3">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <span className={`px-2 py-1 rounded-full text-xs font-caption ${getSeverityColor(alert?.severity)}`}>
                          {alert?.severity?.toUpperCase()}
                        </span>
                        <span className={`px-2 py-1 rounded-full text-xs font-caption ${getStatusColor(alert?.status)}`}>
                          {alert?.status?.toUpperCase()}
                        </span>
                      </div>
                      <h4 className="font-body font-semibold text-foreground">{alert?.templeName || alert?.title}</h4>
                      <p className="text-sm text-muted-foreground mt-1">{alert?.type || alert?.description}</p>
                      <div className="text-xs text-muted-foreground mt-2">
                        {alert?.timestamp ? new Date(alert.timestamp)?.toLocaleString('en-IN') : 'Just now'}
                      </div>
                    </div>
                    
                    <div className="flex space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        iconName="Eye"
                        onClick={() => {}}
                      >
                        View
                      </Button>
                      <Button
                        variant="default"
                        size="sm"
                        iconName="Users"
                        onClick={() => {}}
                      >
                        Assign
                      </Button>
                    </div>
                  </div>

                  {/* Quick Actions */}
                  <div className="flex space-x-2 pt-2 border-t border-border">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleUpdateIncidentStatus(alert?.id, 'investigating')}
                      disabled={alert?.status === 'investigating'}
                    >
                      Mark Investigating
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleUpdateIncidentStatus(alert?.id, 'resolved')}
                      disabled={alert?.status === 'resolved'}
                    >
                      Mark Resolved
                    </Button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Volunteer Deployment Tab */}
        {activeTab === 'volunteers' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {volunteers?.map((volunteer) => (
                <div key={volunteer?.id} className="border border-border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                        <Icon name="User" size={20} className="text-primary" />
                      </div>
                      <div>
                        <div className="font-body font-medium text-foreground">{volunteer?.name}</div>
                        <div className="text-sm text-muted-foreground">{volunteer?.role}</div>
                      </div>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-xs font-caption ${
                      volunteer?.status === 'active' ? 'bg-success text-success-foreground' :
                      volunteer?.status === 'deployed' ? 'bg-warning text-warning-foreground' :
                      'bg-muted text-muted-foreground'
                    }`}>
                      {volunteer?.status?.toUpperCase()}
                    </span>
                  </div>
                  
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Location:</span>
                      <span className="text-foreground">{volunteer?.currentLocation}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Contact:</span>
                      <span className="text-foreground">{volunteer?.phone}</span>
                    </div>
                  </div>

                  <div className="flex space-x-2 mt-3">
                    <Button variant="outline" size="sm" fullWidth>
                      Contact
                    </Button>
                    <Button variant="default" size="sm" fullWidth>
                      Deploy
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Communication Hub Tab */}
        {activeTab === 'communication' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="border border-border rounded-lg p-4">
                <h4 className="font-body font-semibold text-foreground mb-3">Broadcast Alerts</h4>
                <div className="space-y-3">
                  <Button variant="outline" fullWidth iconName="Megaphone" iconPosition="left">
                    Temple Announcements
                  </Button>
                  <Button variant="outline" fullWidth iconName="MessageSquare" iconPosition="left">
                    SMS Notifications
                  </Button>
                  <Button variant="outline" fullWidth iconName="Smartphone" iconPosition="left">
                    Push Notifications
                  </Button>
                </div>
              </div>

              <div className="border border-border rounded-lg p-4">
                <h4 className="font-body font-semibold text-foreground mb-3">Emergency Contacts</h4>
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-2 bg-muted rounded">
                    <span className="text-sm font-body">Police Control Room</span>
                    <Button variant="ghost" size="sm" iconName="Phone">
                      Call
                    </Button>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-muted rounded">
                    <span className="text-sm font-body">Medical Emergency</span>
                    <Button variant="ghost" size="sm" iconName="Phone">
                      Call
                    </Button>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-muted rounded">
                    <span className="text-sm font-body">Fire Department</span>
                    <Button variant="ghost" size="sm" iconName="Phone">
                      Call
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Resource Management Tab */}
        {activeTab === 'resources' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="border border-border rounded-lg p-4 text-center">
                <Icon name="Users" size={32} className="text-primary mx-auto mb-2" />
                <div className="font-body font-semibold text-foreground">Available Volunteers</div>
                <div className="text-2xl font-heading font-bold text-primary mt-1">24</div>
              </div>
              
              <div className="border border-border rounded-lg p-4 text-center">
                <Icon name="Truck" size={32} className="text-accent mx-auto mb-2" />
                <div className="font-body font-semibold text-foreground">Emergency Vehicles</div>
                <div className="text-2xl font-heading font-bold text-accent mt-1">8</div>
              </div>
              
              <div className="border border-border rounded-lg p-4 text-center">
                <Icon name="Package" size={32} className="text-success mx-auto mb-2" />
                <div className="font-body font-semibold text-foreground">Medical Supplies</div>
                <div className="text-2xl font-heading font-bold text-success mt-1">95%</div>
              </div>
            </div>
          </div>
        )}
      </div>
      {/* New Incident Form Modal */}
      {showNewIncidentForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-300 p-4">
          <div className="bg-card border border-border rounded-lg max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-heading font-semibold text-lg text-foreground">Report New Incident</h3>
              <Button
                variant="ghost"
                size="sm"
                iconName="X"
                onClick={() => setShowNewIncidentForm(false)}
              />
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-body text-foreground mb-1">Temple Name</label>
                <input
                  type="text"
                  value={newIncident?.templeName}
                  onChange={(e) => setNewIncident({...newIncident, templeName: e?.target?.value})}
                  className="w-full px-3 py-2 border border-border rounded-md text-sm font-body bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Enter temple name"
                />
              </div>

              <div>
                <label className="block text-sm font-body text-foreground mb-1">Incident Type</label>
                <select
                  value={newIncident?.type}
                  onChange={(e) => setNewIncident({...newIncident, type: e?.target?.value})}
                  className="w-full px-3 py-2 border border-border rounded-md text-sm font-body bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="">Select incident type</option>
                  {incidentTypes?.map((type) => (
                    <option key={type?.value} value={type?.value}>{type?.label}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-body text-foreground mb-1">Severity</label>
                <select
                  value={newIncident?.severity}
                  onChange={(e) => setNewIncident({...newIncident, severity: e?.target?.value})}
                  className="w-full px-3 py-2 border border-border rounded-md text-sm font-body bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  {severityLevels?.map((level) => (
                    <option key={level?.value} value={level?.value}>{level?.label}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-body text-foreground mb-1">Description</label>
                <textarea
                  value={newIncident?.description}
                  onChange={(e) => setNewIncident({...newIncident, description: e?.target?.value})}
                  className="w-full px-3 py-2 border border-border rounded-md text-sm font-body bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  rows={3}
                  placeholder="Describe the incident..."
                />
              </div>

              <div className="flex space-x-3">
                <Button
                  variant="outline"
                  fullWidth
                  onClick={() => setShowNewIncidentForm(false)}
                >
                  Cancel
                </Button>
                <Button
                  variant="default"
                  fullWidth
                  onClick={handleCreateIncident}
                  disabled={!newIncident?.templeName || !newIncident?.type}
                >
                  Create Incident
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EmergencyCoordination;