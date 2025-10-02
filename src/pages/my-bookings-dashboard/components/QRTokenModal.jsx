import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const QRTokenModal = ({ booking, isOpen, onClose }) => {
  const [timeRemaining, setTimeRemaining] = useState('');
  const [currentLanguage, setCurrentLanguage] = useState('en');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('temple-language') || 'en';
    setCurrentLanguage(savedLanguage);
  }, []);

  useEffect(() => {
    if (!isOpen || !booking) return;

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
  }, [booking, isOpen]);

  const handleDownload = () => {
    // Create a canvas to generate QR code image
    const canvas = document.createElement('canvas');
    const ctx = canvas?.getContext('2d');
    canvas.width = 300;
    canvas.height = 400;
    
    // White background
    ctx.fillStyle = '#ffffff';
    ctx?.fillRect(0, 0, canvas?.width, canvas?.height);
    
    // QR Code placeholder (in real app, use QR library)
    ctx.fillStyle = '#000000';
    ctx?.fillRect(50, 50, 200, 200);
    ctx.fillStyle = '#ffffff';
    ctx?.fillRect(75, 75, 150, 150);
    
    // Add text
    ctx.fillStyle = '#000000';
    ctx.font = '16px Arial';
    ctx.textAlign = 'center';
    ctx?.fillText(booking?.temple?.name, 150, 280);
    ctx?.fillText(`Booking ID: ${booking?.id}`, 150, 300);
    ctx?.fillText(new Date(booking.dateTime)?.toLocaleDateString(), 150, 320);
    
    // Download
    const link = document.createElement('a');
    link.download = `temple-token-${booking?.id}.png`;
    link.href = canvas?.toDataURL();
    link?.click();
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Temple Darshan Token',
          text: `My darshan booking for ${booking?.temple?.name} on ${new Date(booking.dateTime)?.toLocaleDateString()}`,
          url: window.location?.href
        });
      } catch (error) {
        console.log('Error sharing:', error);
      }
    } else {
      // Fallback to clipboard
      const text = `Temple Darshan Token\n${booking?.temple?.name}\nBooking ID: ${booking?.id}\nDate: ${new Date(booking.dateTime)?.toLocaleDateString()}\nTime: ${new Date(booking.dateTime)?.toLocaleTimeString()}`;
      navigator.clipboard?.writeText(text);
      alert('Token details copied to clipboard!');
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date?.toLocaleDateString('en-IN', {
      weekday: 'long',
      day: '2-digit',
      month: 'long',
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

  if (!isOpen || !booking) return null;

  return (
    <div className="fixed inset-0 z-500 flex items-center justify-center p-4 bg-black/50">
      <div className="bg-card border border-border rounded-lg shadow-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="font-heading font-semibold text-xl text-foreground">
            QR Token
          </h2>
          <Button
            variant="ghost"
            size="sm"
            iconName="X"
            iconSize={20}
            onClick={onClose}
          />
        </div>

        {/* Content */}
        <div className="p-6 text-center">
          {/* QR Code */}
          <div className="w-48 h-48 mx-auto mb-6 bg-white border-2 border-border rounded-lg flex items-center justify-center shadow-soft">
            <div className="w-40 h-40 bg-gradient-to-br from-primary to-accent rounded flex items-center justify-center">
              <Icon name="QrCode" size={80} color="white" />
            </div>
          </div>

          {/* Booking Details */}
          <div className="space-y-4 mb-6">
            <div>
              <h3 className="font-heading font-semibold text-lg text-foreground mb-1">
                {booking?.temple?.name}
              </h3>
              <p className="text-sm text-muted-foreground font-body">
                {booking?.temple?.location}
              </p>
            </div>

            <div className="bg-muted rounded-lg p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-caption text-muted-foreground">Booking ID</span>
                <span className="text-sm font-semibold text-foreground">{booking?.id}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-caption text-muted-foreground">Date</span>
                <span className="text-sm font-semibold text-foreground">{formatDate(booking?.dateTime)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-caption text-muted-foreground">Time</span>
                <span className="text-sm font-semibold text-foreground">{formatTime(booking?.dateTime)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-caption text-muted-foreground">Status</span>
                <span className="text-sm font-semibold text-success">Confirmed</span>
              </div>
            </div>

            {/* Time Remaining */}
            <div className="bg-primary/10 rounded-lg p-4">
              <p className="text-sm font-caption text-muted-foreground mb-1">Time Remaining</p>
              <p className="text-xl font-semibold text-primary">{timeRemaining}</p>
            </div>

            {/* Instructions */}
            <div className="bg-warning/10 border border-warning/20 rounded-lg p-4 text-left">
              <div className="flex items-start space-x-2">
                <Icon name="Info" size={16} className="text-warning mt-0.5 flex-shrink-0" />
                <div className="text-sm font-body text-foreground">
                  <p className="font-semibold mb-1">Important Instructions:</p>
                  <ul className="space-y-1 text-xs">
                    <li>• Show this QR code at temple entrance</li>
                    <li>• Arrive 15 minutes before your slot</li>
                    <li>• Carry valid ID proof</li>
                    <li>• Token expires after scheduled time</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              variant="outline"
              iconName="Download"
              iconPosition="left"
              iconSize={16}
              onClick={handleDownload}
              className="flex-1"
            >
              Download Token
            </Button>
            <Button
              variant="default"
              iconName="Share"
              iconPosition="left"
              iconSize={16}
              onClick={handleShare}
              className="flex-1"
            >
              Share Token
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QRTokenModal;