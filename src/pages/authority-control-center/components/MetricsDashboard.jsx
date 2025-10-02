import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const MetricsDashboard = ({ temples, selectedTimeRange, onTimeRangeChange }) => {
  const [refreshInterval, setRefreshInterval] = useState(30); // seconds
  const [lastUpdated, setLastUpdated] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setLastUpdated(new Date());
    }, refreshInterval * 1000);

    return () => clearInterval(interval);
  }, [refreshInterval]);

  const timeRangeOptions = [
    { value: '1h', label: 'Last Hour' },
    { value: '6h', label: 'Last 6 Hours' },
    { value: '24h', label: 'Last 24 Hours' },
    { value: '7d', label: 'Last 7 Days' }
  ];

  // Calculate aggregated metrics
  const totalFootfall = temples?.reduce((sum, temple) => sum + temple?.todayFootfall, 0);
  const totalIncidents = temples?.reduce((sum, temple) => sum + temple?.activeIncidents, 0);
  const averageCapacity = temples?.reduce((sum, temple) => sum + (temple?.currentCapacity / temple?.maxCapacity), 0) / temples?.length;
  const totalRevenue = temples?.reduce((sum, temple) => sum + temple?.todayRevenue, 0);

  const criticalTemples = temples?.filter(temple => 
    temple?.crowdLevel === 'high' || temple?.activeIncidents > 0
  );

  const metrics = [
    {
      id: 'footfall',
      label: 'Total Footfall',
      value: totalFootfall?.toLocaleString('en-IN'),
      change: '+12.5%',
      changeType: 'positive',
      icon: 'Users',
      color: 'text-primary'
    },
    {
      id: 'incidents',
      label: 'Active Incidents',
      value: totalIncidents,
      change: totalIncidents > 5 ? 'High' : 'Normal',
      changeType: totalIncidents > 5 ? 'negative' : 'neutral',
      icon: 'AlertTriangle',
      color: 'text-error'
    },
    {
      id: 'capacity',
      label: 'Avg Capacity',
      value: `${Math.round(averageCapacity * 100)}%`,
      change: averageCapacity > 0.8 ? 'Critical' : 'Normal',
      changeType: averageCapacity > 0.8 ? 'negative' : 'positive',
      icon: 'BarChart3',
      color: 'text-accent'
    },
    {
      id: 'revenue',
      label: 'Today Revenue',
      value: `₹${(totalRevenue / 100000)?.toFixed(1)}L`,
      change: '+8.2%',
      changeType: 'positive',
      icon: 'IndianRupee',
      color: 'text-success'
    }
  ];

  const emergencyStatus = {
    level: totalIncidents > 5 ? 'high' : totalIncidents > 2 ? 'medium' : 'low',
    message: totalIncidents > 5 ? 'Multiple incidents require attention' : 
             totalIncidents > 2 ? 'Some incidents being monitored' : 'All systems normal'
  };

  return (
    <div className="space-y-6">
      {/* Header Controls */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-heading font-semibold text-xl text-foreground">Regional Metrics</h2>
          <p className="text-sm text-muted-foreground mt-1">
            Last updated: {lastUpdated?.toLocaleTimeString('en-IN')}
          </p>
        </div>
        
        <div className="flex items-center space-x-3">
          {/* Time Range Selector */}
          <select
            value={selectedTimeRange}
            onChange={(e) => onTimeRangeChange(e?.target?.value)}
            className="px-3 py-2 border border-border rounded-md text-sm font-body bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          >
            {timeRangeOptions?.map((option) => (
              <option key={option?.value} value={option?.value}>
                {option?.label}
              </option>
            ))}
          </select>

          {/* Refresh Interval */}
          <div className="flex items-center space-x-2">
            <Icon name="RefreshCw" size={16} className="text-muted-foreground" />
            <select
              value={refreshInterval}
              onChange={(e) => setRefreshInterval(Number(e?.target?.value))}
              className="px-2 py-1 border border-border rounded text-xs font-caption bg-card text-foreground"
            >
              <option value={10}>10s</option>
              <option value={30}>30s</option>
              <option value={60}>1m</option>
              <option value={300}>5m</option>
            </select>
          </div>
        </div>
      </div>
      {/* Emergency Status Banner */}
      {emergencyStatus?.level !== 'low' && (
        <div className={`p-4 rounded-lg border-l-4 ${
          emergencyStatus?.level === 'high' ?'bg-error/10 border-error text-error' :'bg-warning/10 border-warning text-warning'
        }`}>
          <div className="flex items-center space-x-3">
            <Icon name="AlertTriangle" size={20} />
            <div>
              <div className="font-body font-medium">Emergency Status: {emergencyStatus?.level?.toUpperCase()}</div>
              <div className="text-sm opacity-90">{emergencyStatus?.message}</div>
            </div>
          </div>
        </div>
      )}
      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics?.map((metric) => (
          <div key={metric?.id} className="bg-card border border-border rounded-lg p-4 hover:shadow-soft transition-hover">
            <div className="flex items-center justify-between mb-3">
              <div className={`p-2 rounded-lg bg-muted ${metric?.color}`}>
                <Icon name={metric?.icon} size={20} />
              </div>
              <div className={`text-xs font-caption px-2 py-1 rounded-full ${
                metric?.changeType === 'positive' ? 'bg-success/10 text-success' :
                metric?.changeType === 'negative'? 'bg-error/10 text-error' : 'bg-muted text-muted-foreground'
              }`}>
                {metric?.change}
              </div>
            </div>
            
            <div className="space-y-1">
              <div className="text-2xl font-heading font-bold text-foreground">{metric?.value}</div>
              <div className="text-sm font-body text-muted-foreground">{metric?.label}</div>
            </div>
          </div>
        ))}
      </div>
      {/* Critical Temples Alert */}
      {criticalTemples?.length > 0 && (
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-3">
            <Icon name="AlertTriangle" size={18} className="text-error" />
            <h3 className="font-body font-semibold text-foreground">Critical Attention Required</h3>
            <span className="bg-error text-error-foreground text-xs px-2 py-1 rounded-full">
              {criticalTemples?.length}
            </span>
          </div>
          
          <div className="space-y-2">
            {criticalTemples?.slice(0, 5)?.map((temple) => (
              <div key={temple?.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className={`w-3 h-3 rounded-full ${
                    temple?.crowdLevel === 'high' ? 'bg-error' : 'bg-warning'
                  }`}></div>
                  <div>
                    <div className="font-body font-medium text-foreground">{temple?.name}</div>
                    <div className="text-sm text-muted-foreground">{temple?.location}</div>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="text-sm font-body text-foreground">
                    {temple?.currentCapacity}/{temple?.maxCapacity}
                  </div>
                  {temple?.activeIncidents > 0 && (
                    <div className="text-xs text-error">
                      {temple?.activeIncidents} incidents
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <button className="p-4 bg-card border border-border rounded-lg hover:shadow-soft transition-hover text-left">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Icon name="Megaphone" size={20} className="text-primary" />
            </div>
            <div>
              <div className="font-body font-medium text-foreground">Broadcast Alert</div>
              <div className="text-sm text-muted-foreground">Send region-wide notification</div>
            </div>
          </div>
        </button>

        <button className="p-4 bg-card border border-border rounded-lg hover:shadow-soft transition-hover text-left">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-accent/10 rounded-lg">
              <Icon name="Users" size={20} className="text-accent" />
            </div>
            <div>
              <div className="font-body font-medium text-foreground">Deploy Resources</div>
              <div className="text-sm text-muted-foreground">Coordinate volunteer deployment</div>
            </div>
          </div>
        </button>

        <button className="p-4 bg-card border border-border rounded-lg hover:shadow-soft transition-hover text-left">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-success/10 rounded-lg">
              <Icon name="FileText" size={20} className="text-success" />
            </div>
            <div>
              <div className="font-body font-medium text-foreground">Generate Report</div>
              <div className="text-sm text-muted-foreground">Create incident summary</div>
            </div>
          </div>
        </button>
      </div>
    </div>
  );
};

export default MetricsDashboard;