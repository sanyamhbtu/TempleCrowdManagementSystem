import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const LocationMap = ({ temple }) => {
  const [mapView, setMapView] = useState('satellite');
  const [showDirections, setShowDirections] = useState(false);

  // Mock coordinates for the temple
  const templeCoordinates = {
    lat: 19.0760,
    lng: 72.8777
  };

  const nearbyPlaces = [
    {
      id: 1,
      name: 'Parking Area A',
      type: 'parking',
      distance: '50m',
      available: true,
      icon: 'Car'
    },
    {
      id: 2,
      name: 'Parking Area B',
      type: 'parking',
      distance: '120m',
      available: false,
      icon: 'Car'
    },
    {
      id: 3,
      name: 'Prasadam Counter',
      type: 'facility',
      distance: '30m',
      available: true,
      icon: 'Coffee'
    },
    {
      id: 4,
      name: 'Shoe Stand',
      type: 'facility',
      distance: '20m',
      available: true,
      icon: 'Package'
    },
    {
      id: 5,
      name: 'Public Restrooms',
      type: 'facility',
      distance: '80m',
      available: true,
      icon: 'MapPin'
    },
    {
      id: 6,
      name: 'Medical Aid Station',
      type: 'emergency',
      distance: '100m',
      available: true,
      icon: 'Heart'
    }
  ];

  const transportOptions = [
    {
      mode: 'car',
      duration: '25 mins',
      distance: '12.5 km',
      cost: '₹150-200',
      icon: 'Car',
      description: 'Via Mumbai-Pune Highway'
    },
    {
      mode: 'bus',
      duration: '45 mins',
      distance: '14.2 km',
      cost: '₹25-40',
      icon: 'Bus',
      description: 'Route 201, 305 available'
    },
    {
      mode: 'train',
      duration: '35 mins',
      distance: '13.8 km',
      cost: '₹15-25',
      icon: 'Train',
      description: 'Nearest: Dadar Station (2km walk)'
    },
    {
      mode: 'auto',
      duration: '30 mins',
      distance: '12.5 km',
      cost: '₹120-180',
      icon: 'Navigation',
      description: 'Auto-rickshaw available'
    }
  ];

  const getPlaceTypeColor = (type) => {
    switch (type) {
      case 'parking': return 'text-blue-600 bg-blue-100';
      case 'facility': return 'text-green-600 bg-green-100';
      case 'emergency': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="bg-card rounded-lg shadow-soft p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-heading font-bold text-foreground flex items-center">
          <Icon name="Map" size={24} className="mr-2 text-primary" />
          Location & Directions
        </h2>
        
        <div className="flex items-center space-x-2">
          <Button
            variant={mapView === 'satellite' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setMapView('satellite')}
          >
            Satellite
          </Button>
          <Button
            variant={mapView === 'street' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setMapView('street')}
          >
            Street
          </Button>
        </div>
      </div>
      {/* Interactive Map */}
      <div className="relative bg-gray-200 rounded-lg overflow-hidden mb-6" style={{ height: '400px' }}>
        <iframe
          width="100%"
          height="100%"
          loading="lazy"
          title={temple?.name}
          referrerPolicy="no-referrer-when-downgrade"
          src={`https://www.google.com/maps?q=${templeCoordinates?.lat},${templeCoordinates?.lng}&z=16&output=embed`}
          className="border-0"
        />
        
        {/* Map Controls */}
        <div className="absolute top-4 right-4 flex flex-col space-y-2">
          <Button
            variant="secondary"
            size="sm"
            iconName="Plus"
            onClick={() => {}}
            className="w-10 h-10 p-0"
          />
          <Button
            variant="secondary"
            size="sm"
            iconName="Minus"
            onClick={() => {}}
            className="w-10 h-10 p-0"
          />
          <Button
            variant="secondary"
            size="sm"
            iconName="RotateCcw"
            onClick={() => {}}
            className="w-10 h-10 p-0"
          />
        </div>

        {/* Current Location Button */}
        <div className="absolute bottom-4 right-4">
          <Button
            variant="default"
            size="sm"
            iconName="Navigation"
            iconPosition="left"
            onClick={() => setShowDirections(!showDirections)}
          >
            Get Directions
          </Button>
        </div>
      </div>
      {/* Address Information */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="space-y-4">
          <h3 className="text-lg font-heading font-semibold text-foreground">
            Address Details
          </h3>
          
          <div className="space-y-3">
            <div className="flex items-start space-x-3">
              <Icon name="MapPin" size={18} className="text-primary mt-0.5" />
              <div>
                <p className="font-medium text-foreground">Full Address</p>
                <p className="text-sm text-muted-foreground">{temple?.fullAddress}</p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <Icon name="Navigation" size={18} className="text-primary mt-0.5" />
              <div>
                <p className="font-medium text-foreground">Distance</p>
                <p className="text-sm text-muted-foreground">{temple?.distance} from your location</p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <Icon name="Clock" size={18} className="text-primary mt-0.5" />
              <div>
                <p className="font-medium text-foreground">Estimated Travel Time</p>
                <p className="text-sm text-muted-foreground">25-45 minutes by car</p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <Icon name="Phone" size={18} className="text-primary mt-0.5" />
              <div>
                <p className="font-medium text-foreground">Contact</p>
                <p className="text-sm text-muted-foreground">{temple?.contact}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Nearby Places */}
        <div className="space-y-4">
          <h3 className="text-lg font-heading font-semibold text-foreground">
            Nearby Facilities
          </h3>
          
          <div className="space-y-2">
            {nearbyPlaces?.map((place) => (
              <div
                key={place?.id}
                className="flex items-center justify-between p-3 border border-border rounded-lg"
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    getPlaceTypeColor(place?.type)
                  }`}>
                    <Icon name={place?.icon} size={16} />
                  </div>
                  <div>
                    <p className="font-medium text-foreground text-sm">{place?.name}</p>
                    <p className="text-xs text-muted-foreground">{place?.distance} away</p>
                  </div>
                </div>
                
                <div className={`px-2 py-1 rounded text-xs font-medium ${
                  place?.available 
                    ? 'bg-success/10 text-success' :'bg-error/10 text-error'
                }`}>
                  {place?.available ? 'Available' : 'Full'}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Transportation Options */}
      <div className="space-y-4">
        <h3 className="text-lg font-heading font-semibold text-foreground">
          How to Reach
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {transportOptions?.map((option, index) => (
            <div
              key={index}
              className="border border-border rounded-lg p-4 hover:shadow-soft transition-hover"
            >
              <div className="flex items-start space-x-3">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Icon name={option?.icon} size={20} className="text-primary" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <p className="font-medium text-foreground capitalize">{option?.mode}</p>
                    <span className="text-sm font-medium text-primary">{option?.cost}</span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-1">
                    {option?.duration} • {option?.distance}
                  </p>
                  <p className="text-xs text-muted-foreground">{option?.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Quick Actions */}
      <div className="mt-6 flex flex-wrap gap-3">
        <Button
          variant="default"
          iconName="Navigation"
          iconPosition="left"
          onClick={() => window.open(`https://www.google.com/maps/dir/?api=1&destination=${templeCoordinates?.lat},${templeCoordinates?.lng}`, '_blank')}
        >
          Open in Google Maps
        </Button>
        <Button
          variant="outline"
          iconName="Share2"
          iconPosition="left"
          onClick={() => navigator.share?.({ 
            title: temple?.name, 
            text: `Visit ${temple?.name}`, 
            url: window.location?.href 
          })}
        >
          Share Location
        </Button>
        <Button
          variant="outline"
          iconName="Download"
          iconPosition="left"
          onClick={() => {}}
        >
          Save Offline Map
        </Button>
      </div>
    </div>
  );
};

export default LocationMap;