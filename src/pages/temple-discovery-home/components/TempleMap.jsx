import React, { useEffect, useRef, useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TempleMap = ({ temples, onTempleSelect, selectedTemple }) => {
  const mapRef = useRef(null);
  const [userLocation, setUserLocation] = useState(null);
  const [mapCenter, setMapCenter] = useState({ lat: 19.0760, lng: 72.8777 }); // Mumbai default

  useEffect(() => {
    // Get user's current location
    if (navigator.geolocation) {
      navigator.geolocation?.getCurrentPosition(
        (position) => {
          const location = {
            lat: position?.coords?.latitude,
            lng: position?.coords?.longitude
          };
          setUserLocation(location);
          setMapCenter(location);
        },
        (error) => {
          console.log('Location access denied:', error);
        }
      );
    }
  }, []);

  const getCrowdStatusColor = (status) => {
    switch (status) {
      case 'low': return '#38A169'; // green-500
      case 'medium': return '#ED8936'; // orange-400
      case 'high': return '#E53E3E'; // red-500
      default: return '#718096'; // gray-500
    }
  };

  const handleMarkerClick = (temple) => {
    onTempleSelect(temple);
  };

  const handleCenterMap = () => {
    if (userLocation) {
      setMapCenter(userLocation);
    }
  };

  return (
    <div className="relative w-full h-full bg-muted rounded-lg overflow-hidden">
      {/* Google Maps Iframe */}
      <iframe
        ref={mapRef}
        width="100%"
        height="100%"
        loading="lazy"
        title="Temple Discovery Map"
        referrerPolicy="no-referrer-when-downgrade"
        src={`https://www.google.com/maps?q=${mapCenter?.lat},${mapCenter?.lng}&z=12&output=embed`}
        className="w-full h-full"
      />
      {/* Map Controls */}
      <div className="absolute top-4 right-4 flex flex-col gap-2">
        <Button
          variant="secondary"
          size="icon"
          iconName="Locate"
          iconSize={16}
          onClick={handleCenterMap}
          className="bg-card shadow-soft"
          title="Center on my location"
        />
        <Button
          variant="secondary"
          size="icon"
          iconName="ZoomIn"
          iconSize={16}
          className="bg-card shadow-soft"
          title="Zoom in"
        />
        <Button
          variant="secondary"
          size="icon"
          iconName="ZoomOut"
          iconSize={16}
          className="bg-card shadow-soft"
          title="Zoom out"
        />
      </div>
      {/* Legend */}
      <div className="absolute bottom-4 left-4 bg-card border border-border rounded-lg shadow-soft p-3">
        <h4 className="font-medium text-sm text-foreground mb-2">Crowd Status</h4>
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs">
            <div className="w-3 h-3 bg-success rounded-full"></div>
            <span className="text-muted-foreground">Low Crowd</span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <div className="w-3 h-3 bg-warning rounded-full"></div>
            <span className="text-muted-foreground">Medium Crowd</span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <div className="w-3 h-3 bg-error rounded-full"></div>
            <span className="text-muted-foreground">High Crowd</span>
          </div>
        </div>
      </div>
      {/* Temple Markers Overlay */}
      <div className="absolute inset-0 pointer-events-none">
        {temples?.map((temple) => {
          // Calculate approximate position based on temple coordinates
          // This is a simplified positioning - in real implementation, you'd use proper map library
          const markerStyle = {
            position: 'absolute',
            left: `${20 + (temple?.id * 15) % 60}%`,
            top: `${20 + (temple?.id * 20) % 50}%`,
            transform: 'translate(-50%, -50%)',
            pointerEvents: 'auto'
          };

          return (
            <div
              key={temple?.id}
              style={markerStyle}
              className="cursor-pointer"
              onClick={() => handleMarkerClick(temple)}
            >
              <div className={`w-6 h-6 rounded-full border-2 border-white shadow-lg flex items-center justify-center ${
                temple?.crowdStatus === 'low' ? 'bg-success' :
                temple?.crowdStatus === 'medium' ? 'bg-warning' : 'bg-error'
              }`}>
                <Icon name="MapPin" size={12} color="white" />
              </div>
              {/* Temple name tooltip */}
              <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-card border border-border rounded px-2 py-1 text-xs font-medium text-foreground shadow-soft whitespace-nowrap opacity-0 hover:opacity-100 transition-opacity">
                {temple?.name}
              </div>
            </div>
          );
        })}
      </div>
      {/* Selected Temple Popup */}
      {selectedTemple && (
        <div className="absolute bottom-20 left-4 right-4 bg-card border border-border rounded-lg shadow-lg p-4 max-w-sm">
          <div className="flex items-start justify-between mb-2">
            <h3 className="font-heading font-semibold text-foreground">{selectedTemple?.name}</h3>
            <Button
              variant="ghost"
              size="icon"
              iconName="X"
              iconSize={14}
              onClick={() => onTempleSelect(null)}
            />
          </div>
          
          <div className="flex items-center text-muted-foreground text-sm mb-2">
            <Icon name="MapPin" size={14} className="mr-1" />
            <span>{selectedTemple?.location}</span>
          </div>
          
          <div className="flex items-center gap-2 mb-3">
            <div className={`w-3 h-3 rounded-full ${
              selectedTemple?.crowdStatus === 'low' ? 'bg-success' :
              selectedTemple?.crowdStatus === 'medium' ? 'bg-warning' : 'bg-error'
            }`}></div>
            <span className="text-sm text-foreground">
              {selectedTemple?.crowdStatus === 'low' ? 'Low Crowd' :
               selectedTemple?.crowdStatus === 'medium' ? 'Medium Crowd' : 'High Crowd'}
            </span>
            <span className="text-xs text-muted-foreground">• {selectedTemple?.distance}km away</span>
          </div>
          
          <div className="flex gap-2">
            <Button
              variant="default"
              size="sm"
              iconName="Calendar"
              iconPosition="left"
              iconSize={14}
              className="flex-1"
            >
              Book Darshan
            </Button>
            <Button
              variant="outline"
              size="sm"
              iconName="Eye"
              iconSize={14}
            />
          </div>
        </div>
      )}
      {/* Loading Overlay */}
      <div className="absolute inset-0 bg-muted/50 flex items-center justify-center">
        <div className="bg-card border border-border rounded-lg p-4 flex items-center gap-3">
          <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
          <span className="text-sm text-foreground">Loading temple locations...</span>
        </div>
      </div>
    </div>
  );
};

export default TempleMap;