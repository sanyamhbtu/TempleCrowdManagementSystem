import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const TempleCard = ({ temple }) => {
  const navigate = useNavigate();

  const getCrowdStatusColor = (status) => {
    switch (status) {
      case 'low': return 'bg-success';
      case 'medium': return 'bg-warning';
      case 'high': return 'bg-error';
      default: return 'bg-muted';
    }
  };

  const getCrowdStatusText = (status) => {
    switch (status) {
      case 'low': return 'Low Crowd';
      case 'medium': return 'Medium Crowd';
      case 'high': return 'High Crowd';
      default: return 'Unknown';
    }
  };

  const handleBookNow = () => {
    navigate('/temple-details-booking', { state: { templeId: temple?.id } });
  };

  const handleViewDetails = () => {
    navigate('/temple-details-booking', { state: { templeId: temple?.id } });
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-soft hover:shadow-lg transition-hover overflow-hidden">
      {/* Temple Image */}
      <div className="relative h-48 overflow-hidden">
        <Image
          src={temple?.image}
          alt={temple?.name}
          className="w-full h-full object-cover"
        />
        
        {/* Crowd Status Badge */}
        <div className="absolute top-3 right-3">
          <div className={`${getCrowdStatusColor(temple?.crowdStatus)} text-white px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1`}>
            <div className={`w-2 h-2 ${getCrowdStatusColor(temple?.crowdStatus)} rounded-full animate-pulse`}></div>
            {getCrowdStatusText(temple?.crowdStatus)}
          </div>
        </div>

        {/* Festival Badge */}
        {temple?.activeFestival && (
          <div className="absolute top-3 left-3">
            <div className="bg-accent text-accent-foreground px-2 py-1 rounded-full text-xs font-medium">
              {temple?.activeFestival}
            </div>
          </div>
        )}
      </div>
      {/* Temple Information */}
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-heading font-semibold text-lg text-foreground line-clamp-1">
            {temple?.name}
          </h3>
          <div className="flex items-center text-muted-foreground text-sm ml-2">
            <Icon name="MapPin" size={14} className="mr-1" />
            {temple?.distance}km
          </div>
        </div>

        <div className="flex items-center text-muted-foreground text-sm mb-2">
          <Icon name="MapPin" size={14} className="mr-1" />
          <span className="line-clamp-1">{temple?.location}</span>
        </div>

        <div className="flex items-center text-muted-foreground text-sm mb-3">
          <Icon name="Star" size={14} className="mr-1 text-accent" />
          <span className="font-medium text-foreground">{temple?.deity}</span>
          <span className="mx-2">•</span>
          <span>{temple?.rating} ({temple?.reviews} reviews)</span>
        </div>

        {/* Available Slots */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-foreground">Next Available Slots</span>
            <span className="text-xs text-muted-foreground">Today</span>
          </div>
          <div className="flex gap-2 flex-wrap">
            {temple?.availableSlots?.slice(0, 3)?.map((slot, index) => (
              <div
                key={index}
                className="bg-muted text-muted-foreground px-2 py-1 rounded text-xs font-medium"
              >
                {slot}
              </div>
            ))}
            {temple?.availableSlots?.length > 3 && (
              <div className="bg-muted text-muted-foreground px-2 py-1 rounded text-xs font-medium">
                +{temple?.availableSlots?.length - 3} more
              </div>
            )}
          </div>
        </div>

        {/* Amenities */}
        <div className="flex items-center gap-3 mb-4 text-muted-foreground">
          {temple?.amenities?.parking && (
            <div className="flex items-center gap-1" title="Parking Available">
              <Icon name="Car" size={14} />
              <span className="text-xs">Parking</span>
            </div>
          )}
          {temple?.amenities?.prasadam && (
            <div className="flex items-center gap-1" title="Prasadam Available">
              <Icon name="Coffee" size={14} />
              <span className="text-xs">Prasadam</span>
            </div>
          )}
          {temple?.amenities?.wheelchair && (
            <div className="flex items-center gap-1" title="Wheelchair Accessible">
              <Icon name="Accessibility" size={14} />
              <span className="text-xs">Accessible</span>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">
          <Button
            variant="default"
            size="sm"
            iconName="Calendar"
            iconPosition="left"
            iconSize={14}
            onClick={handleBookNow}
            className="flex-1"
            disabled={temple?.availableSlots?.length === 0}
          >
            Book Darshan
          </Button>
          <Button
            variant="outline"
            size="sm"
            iconName="Eye"
            iconSize={14}
            onClick={handleViewDetails}
          />
        </div>

        {/* Live Updates Indicator */}
        <div className="flex items-center justify-center mt-3 pt-3 border-t border-border">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
            <span>Live updates • Last updated {temple?.lastUpdated}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TempleCard;