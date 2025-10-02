import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const RegionalMap = ({ selectedTemple, onTempleSelect, temples, emergencyAlerts }) => {
  const [mapView, setMapView] = useState('crowd'); // crowd, incidents, predictions
  const [zoomLevel, setZoomLevel] = useState(12);

  const mapViewOptions = [
    { id: 'crowd', label: 'Live Crowd', icon: 'Users', color: 'text-primary' },
    { id: 'incidents', label: 'Incidents', icon: 'AlertTriangle', color: 'text-error' },
    { id: 'predictions', label: 'AI Predictions', icon: 'TrendingUp', color: 'text-accent' }
  ];

  const getCrowdColor = (level) => {
    switch (level) {
      case 'low': return 'bg-success';
      case 'moderate': return 'bg-warning';
      case 'high': return 'bg-error';
      default: return 'bg-muted';
    }
  };

  const getIncidentSeverity = (severity) => {
    switch (severity) {
      case 'critical': return 'bg-error animate-pulse';
      case 'high': return 'bg-warning';
      case 'medium': return 'bg-accent';
      default: return 'bg-muted';
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg h-full flex flex-col">
      {/* Map Controls */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-heading font-semibold text-lg text-foreground">Regional Overview</h3>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setZoomLevel(Math.max(8, zoomLevel - 1))}
              className="p-2 hover:bg-muted rounded-md transition-hover"
            >
              <Icon name="ZoomOut" size={16} />
            </button>
            <span className="text-sm font-caption text-muted-foreground px-2">{zoomLevel}x</span>
            <button
              onClick={() => setZoomLevel(Math.min(16, zoomLevel + 1))}
              className="p-2 hover:bg-muted rounded-md transition-hover"
            >
              <Icon name="ZoomIn" size={16} />
            </button>
          </div>
        </div>

        {/* View Toggle */}
        <div className="flex space-x-1 bg-muted rounded-lg p-1">
          {mapViewOptions?.map((option) => (
            <button
              key={option?.id}
              onClick={() => setMapView(option?.id)}
              className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-body transition-hover ${
                mapView === option?.id
                  ? 'bg-card text-foreground shadow-soft'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Icon name={option?.icon} size={14} className={option?.color} />
              <span>{option?.label}</span>
            </button>
          ))}
        </div>
      </div>
      {/* Map Container */}
      <div className="flex-1 relative bg-muted">
        {/* Google Maps Iframe */}
        <iframe
          width="100%"
          height="100%"
          loading="lazy"
          title="Regional Temple Map"
          referrerPolicy="no-referrer-when-downgrade"
          src="https://www.google.com/maps?q=23.0225,72.5714&z=12&output=embed"
          className="rounded-b-lg"
        />

        {/* Temple Markers Overlay */}
        <div className="absolute inset-0 pointer-events-none">
          {temples?.map((temple, index) => (
            <div
              key={temple?.id}
              className="absolute pointer-events-auto cursor-pointer transform -translate-x-1/2 -translate-y-1/2"
              style={{
                left: `${20 + (index % 4) * 20}%`,
                top: `${25 + Math.floor(index / 4) * 25}%`
              }}
              onClick={() => onTempleSelect(temple)}
            >
              {/* Temple Marker */}
              <div className={`relative ${selectedTemple?.id === temple?.id ? 'scale-125' : ''} transition-all duration-200`}>
                {mapView === 'crowd' && (
                  <div className={`w-6 h-6 rounded-full ${getCrowdColor(temple?.crowdLevel)} border-2 border-white shadow-lg flex items-center justify-center`}>
                    <Icon name="MapPin" size={12} color="white" />
                  </div>
                )}
                
                {mapView === 'incidents' && temple?.activeIncidents > 0 && (
                  <div className={`w-6 h-6 rounded-full ${getIncidentSeverity(temple?.incidentSeverity)} border-2 border-white shadow-lg flex items-center justify-center`}>
                    <Icon name="AlertTriangle" size={12} color="white" />
                  </div>
                )}
                
                {mapView === 'predictions' && (
                  <div className={`w-6 h-6 rounded-full bg-accent border-2 border-white shadow-lg flex items-center justify-center ${
                    temple?.predictedCrowd === 'increasing' ? 'animate-pulse' : ''
                  }`}>
                    <Icon name="TrendingUp" size={12} color="white" />
                  </div>
                )}

                {/* Temple Info Tooltip */}
                {selectedTemple?.id === temple?.id && (
                  <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 bg-card border border-border rounded-lg shadow-lg p-3 min-w-48 z-10">
                    <div className="text-sm font-body">
                      <div className="font-semibold text-foreground mb-1">{temple?.name}</div>
                      <div className="text-muted-foreground mb-2">{temple?.location}</div>
                      <div className="space-y-1">
                        <div className="flex justify-between">
                          <span>Current Crowd:</span>
                          <span className={`font-medium ${
                            temple?.crowdLevel === 'high' ? 'text-error' :
                            temple?.crowdLevel === 'moderate' ? 'text-warning' : 'text-success'
                          }`}>
                            {temple?.currentCapacity}/{temple?.maxCapacity}
                          </span>
                        </div>
                        {temple?.activeIncidents > 0 && (
                          <div className="flex justify-between">
                            <span>Active Incidents:</span>
                            <span className="text-error font-medium">{temple?.activeIncidents}</span>
                          </div>
                        )}
                        <div className="flex justify-between">
                          <span>Next Peak:</span>
                          <span className="text-accent font-medium">{temple?.nextPeakTime}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Emergency Alerts Overlay */}
        {emergencyAlerts?.length > 0 && (
          <div className="absolute top-4 right-4 space-y-2">
            {emergencyAlerts?.slice(0, 3)?.map((alert) => (
              <div
                key={alert?.id}
                className="bg-error text-error-foreground px-3 py-2 rounded-lg shadow-emergency animate-pulse flex items-center space-x-2"
              >
                <Icon name="AlertTriangle" size={16} />
                <span className="text-sm font-body">{alert?.templeName}: {alert?.type}</span>
              </div>
            ))}
          </div>
        )}

        {/* Map Legend */}
        <div className="absolute bottom-4 left-4 bg-card border border-border rounded-lg p-3 shadow-soft">
          <div className="text-xs font-caption text-muted-foreground mb-2 uppercase tracking-wide">Legend</div>
          <div className="space-y-1">
            {mapView === 'crowd' && (
              <>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-success rounded-full"></div>
                  <span className="text-xs font-body text-foreground">Low Crowd</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-warning rounded-full"></div>
                  <span className="text-xs font-body text-foreground">Moderate</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-error rounded-full"></div>
                  <span className="text-xs font-body text-foreground">High Crowd</span>
                </div>
              </>
            )}
            {mapView === 'incidents' && (
              <>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-error rounded-full animate-pulse"></div>
                  <span className="text-xs font-body text-foreground">Critical</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-warning rounded-full"></div>
                  <span className="text-xs font-body text-foreground">High Priority</span>
                </div>
              </>
            )}
            {mapView === 'predictions' && (
              <>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-accent rounded-full animate-pulse"></div>
                  <span className="text-xs font-body text-foreground">Increasing</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-accent rounded-full"></div>
                  <span className="text-xs font-body text-foreground">Stable</span>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegionalMap;