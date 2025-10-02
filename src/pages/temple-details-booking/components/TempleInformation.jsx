import React from 'react';
import Icon from '../../../components/AppIcon';

const TempleInformation = ({ temple }) => {
  const formatTime = (time) => {
    return new Date(`2000-01-01T${time}`)?.toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  return (
    <div className="bg-card rounded-lg shadow-soft p-6">
      <h1 className="text-3xl font-heading font-bold text-foreground mb-2">
        {temple?.name}
      </h1>
      <div className="flex items-center space-x-2 mb-4">
        <Icon name="MapPin" size={16} className="text-muted-foreground" />
        <span className="text-muted-foreground font-body">{temple?.location}</span>
      </div>
      <div className="mb-6">
        <p className="text-foreground font-body leading-relaxed">
          {temple?.description}
        </p>
      </div>
      {/* Key Information Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Temple Details */}
        <div className="space-y-4">
          <h3 className="text-lg font-heading font-semibold text-foreground mb-3">
            Temple Details
          </h3>
          
          <div className="space-y-3">
            <div className="flex items-start space-x-3">
              <Icon name="Clock" size={18} className="text-primary mt-0.5" />
              <div>
                <p className="font-medium text-foreground">Temple Timings</p>
                <p className="text-sm text-muted-foreground">
                  {formatTime(temple?.timings?.morning?.open)} - {formatTime(temple?.timings?.morning?.close)} | {formatTime(temple?.timings?.evening?.open)} - {formatTime(temple?.timings?.evening?.close)}
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <Icon name="Star" size={18} className="text-primary mt-0.5" />
              <div>
                <p className="font-medium text-foreground">Deity</p>
                <p className="text-sm text-muted-foreground">{temple?.deity}</p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <Icon name="Calendar" size={18} className="text-primary mt-0.5" />
              <div>
                <p className="font-medium text-foreground">Established</p>
                <p className="text-sm text-muted-foreground">{temple?.established}</p>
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

        {/* Facilities & Features */}
        <div className="space-y-4">
          <h3 className="text-lg font-heading font-semibold text-foreground mb-3">
            Facilities & Features
          </h3>
          
          <div className="grid grid-cols-2 gap-3">
            {temple?.facilities?.map((facility, index) => (
              <div key={index} className="flex items-center space-x-2">
                <Icon name="Check" size={16} className="text-success" />
                <span className="text-sm text-foreground">{facility}</span>
              </div>
            ))}
          </div>

          {/* Special Features */}
          <div className="mt-4">
            <h4 className="font-medium text-foreground mb-2">Special Features</h4>
            <div className="flex flex-wrap gap-2">
              {temple?.specialFeatures?.map((feature, index) => (
                <span
                  key={index}
                  className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full font-medium"
                >
                  {feature}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
      {/* Address Section */}
      <div className="mt-6 pt-6 border-t border-border">
        <h3 className="text-lg font-heading font-semibold text-foreground mb-3">
          Address & Location
        </h3>
        <div className="flex items-start space-x-3">
          <Icon name="MapPin" size={18} className="text-primary mt-0.5" />
          <div>
            <p className="text-foreground font-medium">{temple?.fullAddress}</p>
            <p className="text-sm text-muted-foreground mt-1">
              Distance: {temple?.distance} from your location
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TempleInformation;