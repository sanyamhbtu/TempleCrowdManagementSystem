import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import RegionalMap from './components/RegionalMap';
import MetricsDashboard from './components/MetricsDashboard';
import EmergencyCoordination from './components/EmergencyCoordination';
import CrowdAnalytics from './components/CrowdAnalytics';
import AlertManagement from './components/AlertManagement';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const AuthorityControlCenter = () => {
  const [selectedTemple, setSelectedTemple] = useState(null);
  const [selectedTimeRange, setSelectedTimeRange] = useState('24h');
  const [activeView, setActiveView] = useState('overview');
  const [emergencyAlerts, setEmergencyAlerts] = useState([]);
  const [currentLanguage, setCurrentLanguage] = useState('en');

  // Mock data for temples
  const temples = [
    {
      id: 1,
      name: "Somnath Temple",
      location: "Somnath, Gujarat",
      currentCapacity: 2847,
      maxCapacity: 3500,
      crowdLevel: "high",
      activeIncidents: 2,
      incidentSeverity: "medium",
      predictedCrowd: "increasing",
      nextPeakTime: "2:30 PM",
      todayFootfall: 12450,
      todayRevenue: 2850000,
      coordinates: { lat: 20.8880, lng: 70.4017 }
    },
    {
      id: 2,
      name: "Dwarkadheesh Temple",
      location: "Dwarka, Gujarat",
      currentCapacity: 1650,
      maxCapacity: 2800,
      crowdLevel: "moderate",
      activeIncidents: 0,
      incidentSeverity: "low",
      predictedCrowd: "stable",
      nextPeakTime: "6:00 PM",
      todayFootfall: 8920,
      todayRevenue: 1950000,
      coordinates: { lat: 22.2394, lng: 68.9678 }
    },
    {
      id: 3,
      name: "Ambaji Temple",
      location: "Ambaji, Gujarat",
      currentCapacity: 980,
      maxCapacity: 2200,
      crowdLevel: "low",
      activeIncidents: 1,
      incidentSeverity: "low",
      predictedCrowd: "decreasing",
      nextPeakTime: "7:00 PM",
      todayFootfall: 5670,
      todayRevenue: 1250000,
      coordinates: { lat: 24.2170, lng: 72.8777 }
    },
    {
      id: 4,
      name: "Palitana Temples",
      location: "Palitana, Gujarat",
      currentCapacity: 1420,
      maxCapacity: 1800,
      crowdLevel: "high",
      activeIncidents: 1,
      incidentSeverity: "high",
      predictedCrowd: "increasing",
      nextPeakTime: "4:00 PM",
      todayFootfall: 7890,
      todayRevenue: 1680000,
      coordinates: { lat: 21.5222, lng: 71.8324 }
    },
    {
      id: 5,
      name: "Rukmini Temple",
      location: "Dwarka, Gujarat",
      currentCapacity: 750,
      maxCapacity: 1500,
      crowdLevel: "moderate",
      activeIncidents: 0,
      incidentSeverity: "low",
      predictedCrowd: "stable",
      nextPeakTime: "5:30 PM",
      todayFootfall: 4320,
      todayRevenue: 890000,
      coordinates: { lat: 22.2458, lng: 68.9734 }
    },
    {
      id: 6,
      name: "Nageshwar Temple",
      location: "Dwarka, Gujarat",
      currentCapacity: 1180,
      maxCapacity: 2000,
      crowdLevel: "moderate",
      activeIncidents: 0,
      incidentSeverity: "low",
      predictedCrowd: "increasing",
      nextPeakTime: "3:00 PM",
      todayFootfall: 6540,
      todayRevenue: 1420000,
      coordinates: { lat: 22.2394, lng: 68.9678 }
    }
  ];

  // Mock emergency alerts
  const initialEmergencyAlerts = [
    {
      id: 1,
      templeName: "Somnath Temple",
      type: "Crowd Overflow",
      severity: "high",
      description: "Temple capacity exceeded, crowd control measures activated",
      timestamp: new Date(Date.now() - 1800000), // 30 minutes ago
      status: "active"
    },
    {
      id: 2,
      templeName: "Palitana Temples",
      type: "Medical Emergency",
      severity: "critical",
      description: "Medical assistance required at main entrance",
      timestamp: new Date(Date.now() - 900000), // 15 minutes ago
      status: "investigating"
    }
  ];

  // Mock volunteers data
  const volunteers = [
    {
      id: 1,
      name: "Rajesh Patel",
      role: "Crowd Control Volunteer",
      status: "active",
      currentLocation: "Somnath Temple",
      phone: "+91 98765 43210"
    },
    {
      id: 2,
      name: "Priya Sharma",
      role: "Medical First Aid",
      status: "deployed",
      currentLocation: "Dwarkadheesh Temple",
      phone: "+91 98765 43211"
    },
    {
      id: 3,
      name: "Amit Kumar",
      role: "Security Coordinator",
      status: "active",
      currentLocation: "Ambaji Temple",
      phone: "+91 98765 43212"
    },
    {
      id: 4,
      name: "Meera Joshi",
      role: "Communication Lead",
      status: "active",
      currentLocation: "Control Center",
      phone: "+91 98765 43213"
    }
  ];

  const viewOptions = [
    { id: 'overview', label: 'Overview', icon: 'LayoutDashboard' },
    { id: 'map', label: 'Regional Map', icon: 'Map' },
    { id: 'analytics', label: 'Analytics', icon: 'BarChart3' },
    { id: 'emergency', label: 'Emergency', icon: 'AlertTriangle' },
    { id: 'alerts', label: 'Alert System', icon: 'Megaphone' }
  ];

  useEffect(() => {
    // Load saved language preference
    const savedLanguage = localStorage.getItem('temple-language') || 'en';
    setCurrentLanguage(savedLanguage);

    // Initialize emergency alerts
    setEmergencyAlerts(initialEmergencyAlerts);

    // Set default selected temple
    if (temples?.length > 0) {
      setSelectedTemple(temples?.[0]);
    }
  }, []);

  const handleTempleSelect = (temple) => {
    setSelectedTemple(temple);
  };

  const handleTimeRangeChange = (range) => {
    setSelectedTimeRange(range);
  };

  const handleAlertUpdate = (updatedAlerts) => {
    setEmergencyAlerts(updatedAlerts);
  };

  const handleBroadcastAlert = (alert) => {
    // Handle broadcasting alert to all channels
    console.log('Broadcasting alert:', alert);
  };

  const getViewTitle = () => {
    const view = viewOptions?.find(v => v?.id === activeView);
    return view ? view?.label : 'Authority Control Center';
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Page Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="font-heading font-bold text-2xl text-foreground">
                Authority Control Center
              </h1>
              <p className="text-muted-foreground mt-1">
                Regional temple monitoring and emergency coordination
              </p>
            </div>
            
            <div className="flex items-center space-x-3">
              {/* Emergency Status Indicator */}
              <div className={`flex items-center space-x-2 px-3 py-2 rounded-lg ${
                emergencyAlerts?.length > 0 
                  ? 'bg-error/10 text-error border border-error/20' :'bg-success/10 text-success border border-success/20'
              }`}>
                <Icon 
                  name={emergencyAlerts?.length > 0 ? "AlertTriangle" : "CheckCircle"} 
                  size={16} 
                />
                <span className="text-sm font-body">
                  {emergencyAlerts?.length > 0 
                    ? `${emergencyAlerts?.length} Active Alerts` 
                    : 'All Systems Normal'
                  }
                </span>
              </div>

              {/* Quick Actions */}
              <Button
                variant="default"
                size="sm"
                iconName="Megaphone"
                iconPosition="left"
                onClick={() => setActiveView('alerts')}
              >
                Broadcast Alert
              </Button>
            </div>
          </div>

          {/* View Navigation */}
          <div className="flex space-x-1 mt-4 bg-muted rounded-lg p-1">
            {viewOptions?.map((view) => (
              <button
                key={view?.id}
                onClick={() => setActiveView(view?.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-body transition-hover ${
                  activeView === view?.id
                    ? 'bg-card text-foreground shadow-soft'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <Icon name={view?.icon} size={16} />
                <span>{view?.label}</span>
                {view?.id === 'emergency' && emergencyAlerts?.length > 0 && (
                  <span className="bg-error text-error-foreground text-xs px-1.5 py-0.5 rounded-full">
                    {emergencyAlerts?.length}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Main Content */}
        <div className="space-y-6">
          {/* Overview Layout */}
          {activeView === 'overview' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-280px)]">
              {/* Left Column - Map */}
              <div className="lg:col-span-2">
                <RegionalMap
                  selectedTemple={selectedTemple}
                  onTempleSelect={handleTempleSelect}
                  temples={temples}
                  emergencyAlerts={emergencyAlerts}
                />
              </div>
              
              {/* Right Column - Metrics */}
              <div>
                <MetricsDashboard
                  temples={temples}
                  selectedTimeRange={selectedTimeRange}
                  onTimeRangeChange={handleTimeRangeChange}
                />
              </div>
            </div>
          )}

          {/* Full Map View */}
          {activeView === 'map' && (
            <div className="h-[calc(100vh-280px)]">
              <RegionalMap
                selectedTemple={selectedTemple}
                onTempleSelect={handleTempleSelect}
                temples={temples}
                emergencyAlerts={emergencyAlerts}
              />
            </div>
          )}

          {/* Analytics View */}
          {activeView === 'analytics' && (
            <div className="h-[calc(100vh-280px)]">
              <CrowdAnalytics
                temples={temples}
                selectedTimeRange={selectedTimeRange}
              />
            </div>
          )}

          {/* Emergency Coordination View */}
          {activeView === 'emergency' && (
            <div className="h-[calc(100vh-280px)]">
              <EmergencyCoordination
                emergencyAlerts={emergencyAlerts}
                onAlertUpdate={handleAlertUpdate}
                volunteers={volunteers}
              />
            </div>
          )}

          {/* Alert Management View */}
          {activeView === 'alerts' && (
            <div className="h-[calc(100vh-280px)]">
              <AlertManagement
                temples={temples}
                onBroadcastAlert={handleBroadcastAlert}
              />
            </div>
          )}
        </div>

        {/* Quick Stats Footer */}
        <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-card border border-border rounded-lg p-4 text-center">
            <Icon name="MapPin" size={24} className="text-primary mx-auto mb-2" />
            <div className="text-2xl font-heading font-bold text-foreground">{temples?.length}</div>
            <div className="text-sm text-muted-foreground">Temples Monitored</div>
          </div>
          
          <div className="bg-card border border-border rounded-lg p-4 text-center">
            <Icon name="Users" size={24} className="text-accent mx-auto mb-2" />
            <div className="text-2xl font-heading font-bold text-foreground">
              {temples?.reduce((sum, temple) => sum + temple?.currentCapacity, 0)?.toLocaleString('en-IN')}
            </div>
            <div className="text-sm text-muted-foreground">Current Devotees</div>
          </div>
          
          <div className="bg-card border border-border rounded-lg p-4 text-center">
            <Icon name="AlertTriangle" size={24} className="text-error mx-auto mb-2" />
            <div className="text-2xl font-heading font-bold text-foreground">{emergencyAlerts?.length}</div>
            <div className="text-sm text-muted-foreground">Active Incidents</div>
          </div>
          
          <div className="bg-card border border-border rounded-lg p-4 text-center">
            <Icon name="Shield" size={24} className="text-success mx-auto mb-2" />
            <div className="text-2xl font-heading font-bold text-foreground">
              {volunteers?.filter(v => v?.status === 'active')?.length}
            </div>
            <div className="text-sm text-muted-foreground">Active Volunteers</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthorityControlCenter;