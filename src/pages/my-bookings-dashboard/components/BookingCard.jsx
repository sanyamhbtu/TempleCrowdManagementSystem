import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const BookingCard = ({ booking, onCancel, onModify, onViewQR }) => {
  const [timeRemaining, setTimeRemaining] = useState('');
  const [currentLanguage, setCurrentLanguage] = useState('en');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('temple-language') || 'en';
    setCurrentLanguage(savedLanguage);
  }, []);

  useEffect(() => {
    const updateTimer = () => {
      const now = new Date();
      const bookingTime = new Date(booking.dateTime);
      const diff = bookingTime - now;
      
      if (diff > 0) {
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        
        if (days > 0) {
          setTimeRemaining(`${days}d ${hours}h ${minutes}m`);
        } else if (hours > 0) {
          setTimeRemaining(`${hours}h ${minutes}m`);
        } else {
          setTimeRemaining(`${minutes}m`);
        }
      } else {
        setTimeRemaining('Expired');
      }
    };

    updateTimer();
    const interval = setInterval(updateTimer, 60000);
    return () => clearInterval(interval);
  }, [booking?.dateTime]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed': return 'text-success bg-success/10';
      case 'pending': return 'text-warning bg-warning/10';
      case 'cancelled': return 'text-error bg-error/10';
      default: return 'text-muted-foreground bg-muted';
    }
  };

  const getCrowdColor = (level) => {
    switch (level) {
      case 'low': return 'text-success';
      case 'medium': return 'text-warning';
      case 'high': return 'text-error';
      default: return 'text-muted-foreground';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date?.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  const formatTime = (dateString) => {
    const date = new Date(dateString);
    return date?.toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  const canModify = () => {
    const now = new Date();
    const bookingTime = new Date(booking.dateTime);
    const hoursDiff = (bookingTime - now) / (1000 * 60 * 60);
    return hoursDiff > 2 && booking?.status === 'confirmed';
  };

  const canCancel = () => {
    const now = new Date();
    const bookingTime = new Date(booking.dateTime);
    const hoursDiff = (bookingTime - now) / (1000 * 60 * 60);
    return hoursDiff > 1 && booking?.status === 'confirmed';
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-soft hover:shadow-lg transition-smooth">
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
        {/* Temple Info */}
        <div className="flex items-start space-x-4 flex-1">
          <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
            <Image
              src={booking?.temple?.image}
              alt={booking?.temple?.name}
              className="w-full h-full object-cover"
            />
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between mb-2">
              <h3 className="font-heading font-semibold text-lg text-foreground truncate">
                {booking?.temple?.name}
              </h3>
              <span className={`px-2 py-1 rounded-full text-xs font-caption ${getStatusColor(booking?.status)}`}>
                {booking?.status?.charAt(0)?.toUpperCase() + booking?.status?.slice(1)}
              </span>
            </div>
            
            <div className="flex items-center text-sm text-muted-foreground mb-1">
              <Icon name="MapPin" size={14} className="mr-1" />
              <span className="font-body">{booking?.temple?.location}</span>
            </div>
            
            <div className="flex items-center text-sm text-muted-foreground">
              <Icon name="Calendar" size={14} className="mr-1" />
              <span className="font-body mr-4">{formatDate(booking?.dateTime)}</span>
              <Icon name="Clock" size={14} className="mr-1" />
              <span className="font-body">{formatTime(booking?.dateTime)}</span>
            </div>
          </div>
        </div>

        {/* Booking Details */}
        <div className="lg:w-80 space-y-4">
          {/* QR Code Section */}
          <div className="bg-muted rounded-lg p-4 text-center">
            <div className="w-24 h-24 bg-white rounded-lg mx-auto mb-2 flex items-center justify-center border-2 border-border">
              <div className="w-20 h-20 bg-gradient-to-br from-primary to-accent rounded flex items-center justify-center">
                <Icon name="QrCode" size={32} color="white" />
              </div>
            </div>
            <p className="text-xs font-caption text-muted-foreground mb-2">
              Booking ID: {booking?.id}
            </p>
            <Button
              variant="outline"
              size="sm"
              iconName="Eye"
              iconPosition="left"
              iconSize={14}
              onClick={() => onViewQR(booking)}
              className="w-full"
            >
              View QR Token
            </Button>
          </div>

          {/* Crowd Prediction */}
          <div className="bg-muted rounded-lg p-3">
            <div className="flex items-center justify-between mb-1">
              <span className="text-sm font-caption text-muted-foreground">Expected Crowd</span>
              <span className={`text-sm font-semibold ${getCrowdColor(booking?.crowdPrediction?.level)}`}>
                {booking?.crowdPrediction?.level?.charAt(0)?.toUpperCase() + booking?.crowdPrediction?.level?.slice(1)}
              </span>
            </div>
            <div className="flex items-center text-xs text-muted-foreground">
              <Icon name="Users" size={12} className="mr-1" />
              <span className="font-body">{booking?.crowdPrediction?.estimated} people expected</span>
            </div>
          </div>

          {/* Payment Info */}
          <div className="bg-muted rounded-lg p-3">
            <div className="flex items-center justify-between mb-1">
              <span className="text-sm font-caption text-muted-foreground">Payment</span>
              <span className="text-sm font-semibold text-success">₹{booking?.payment?.amount}</span>
            </div>
            <div className="flex items-center text-xs text-muted-foreground">
              <Icon name="CreditCard" size={12} className="mr-1" />
              <span className="font-body">{booking?.payment?.method} • {booking?.payment?.status}</span>
            </div>
          </div>

          {/* Time Remaining */}
          {booking?.status === 'confirmed' && (
            <div className="bg-primary/10 rounded-lg p-3 text-center">
              <p className="text-xs font-caption text-muted-foreground mb-1">Time Remaining</p>
              <p className="text-lg font-semibold text-primary">{timeRemaining}</p>
            </div>
          )}
        </div>
      </div>
      {/* Action Buttons */}
      {booking?.status === 'confirmed' && (
        <div className="flex flex-col sm:flex-row gap-2 mt-4 pt-4 border-t border-border">
          <Button
            variant="outline"
            size="sm"
            iconName="Navigation"
            iconPosition="left"
            iconSize={14}
            onClick={() => window.open(`https://maps.google.com/?q=${booking?.temple?.coordinates?.lat},${booking?.temple?.coordinates?.lng}`, '_blank')}
            className="flex-1"
          >
            Get Directions
          </Button>
          
          {canModify() && (
            <Button
              variant="outline"
              size="sm"
              iconName="Edit"
              iconPosition="left"
              iconSize={14}
              onClick={() => onModify(booking)}
              className="flex-1"
            >
              Modify Booking
            </Button>
          )}
          
          {canCancel() && (
            <Button
              variant="destructive"
              size="sm"
              iconName="X"
              iconPosition="left"
              iconSize={14}
              onClick={() => onCancel(booking)}
              className="flex-1"
            >
              Cancel
            </Button>
          )}
        </div>
      )}
    </div>
  );
};

export default BookingCard;