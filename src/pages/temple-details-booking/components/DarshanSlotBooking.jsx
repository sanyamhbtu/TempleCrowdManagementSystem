import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const DarshanSlotBooking = ({ temple, onBookingSelect }) => {
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [devoteeCount, setDevoteeCount] = useState(1);
  const [slotType, setSlotType] = useState('base');
  const [availableSlots, setAvailableSlots] = useState([]);

  // Generate next 30 days for booking
  const generateAvailableDates = () => {
    const dates = [];
    const today = new Date();
    for (let i = 0; i < 30; i++) {
      const date = new Date(today);
      date?.setDate(today?.getDate() + i);
      dates?.push({
        date: date?.toISOString()?.split('T')?.[0],
        display: date?.toLocaleDateString('en-IN', { 
          weekday: 'short', 
          day: 'numeric', 
          month: 'short' 
        }),
        isToday: i === 0,
        available: Math.random() > 0.2 // 80% dates available
      });
    }
    return dates;
  };

  const [availableDates] = useState(generateAvailableDates());

  // Generate time slots based on temple timings
  useEffect(() => {
    if (selectedDate) {
      const morningSlots = [
        { time: '06:00', period: 'Morning', capacity: 50, booked: 12 },
        { time: '07:00', period: 'Morning', capacity: 50, booked: 28 },
        { time: '08:00', period: 'Morning', capacity: 50, booked: 35 },
        { time: '09:00', period: 'Morning', capacity: 50, booked: 42 },
        { time: '10:00', period: 'Morning', capacity: 50, booked: 38 },
        { time: '11:00', period: 'Morning', capacity: 50, booked: 25 }
      ];

      const eveningSlots = [
        { time: '17:00', period: 'Evening', capacity: 60, booked: 15 },
        { time: '18:00', period: 'Evening', capacity: 60, booked: 32 },
        { time: '19:00', period: 'Evening', capacity: 60, booked: 45 },
        { time: '20:00', period: 'Evening', capacity: 60, booked: 52 },
        { time: '21:00', period: 'Evening', capacity: 60, booked: 28 }
      ];

      setAvailableSlots([...morningSlots, ...eveningSlots]);
    }
  }, [selectedDate]);

  const formatTime = (time) => {
    return new Date(`2000-01-01T${time}`)?.toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  const getSlotAvailability = (slot) => {
    const remaining = slot?.capacity - slot?.booked;
    const percentage = (remaining / slot?.capacity) * 100;
    
    if (percentage > 50) return { status: 'available', color: 'text-success', bg: 'bg-success/10' };
    if (percentage > 20) return { status: 'limited', color: 'text-warning', bg: 'bg-warning/10' };
    if (percentage > 0) return { status: 'few', color: 'text-error', bg: 'bg-error/10' };
    return { status: 'full', color: 'text-muted-foreground', bg: 'bg-muted' };
  };

  const calculatePrice = () => {
    const basePrice = slotType === 'priority' ? 100 : 20;
    return basePrice * devoteeCount;
  };

  const handleBooking = () => {
    if (selectedDate && selectedSlot) {
      const bookingData = {
        temple: temple?.name,
        date: selectedDate,
        slot: selectedSlot,
        devoteeCount,
        slotType,
        totalPrice: calculatePrice()
      };
      onBookingSelect(bookingData);
    }
  };

  return (
    <div className="bg-card rounded-lg shadow-soft p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-heading font-bold text-foreground">
          Book Darshan Slot
        </h2>
        <div className="flex items-center space-x-2">
          <Icon name="Users" size={16} className="text-primary" />
          <span className="text-sm text-muted-foreground">
            Current Capacity: {temple?.currentCapacity}%
          </span>
        </div>
      </div>
      {/* Date Selection */}
      <div className="mb-6">
        <h3 className="text-lg font-heading font-semibold text-foreground mb-3">
          Select Date
        </h3>
        <div className="grid grid-cols-3 md:grid-cols-5 lg:grid-cols-7 gap-2">
          {availableDates?.slice(0, 14)?.map((dateObj) => (
            <button
              key={dateObj?.date}
              onClick={() => setSelectedDate(dateObj?.date)}
              disabled={!dateObj?.available}
              className={`p-3 rounded-lg border text-center transition-hover ${
                selectedDate === dateObj?.date
                  ? 'border-primary bg-primary text-primary-foreground'
                  : dateObj?.available
                  ? 'border-border hover:border-primary hover:bg-primary/5' :'border-border bg-muted text-muted-foreground cursor-not-allowed'
              }`}
            >
              <div className="text-xs font-medium">{dateObj?.display?.split(' ')?.[0]}</div>
              <div className="text-sm font-bold">{dateObj?.display?.split(' ')?.[1]}</div>
              {dateObj?.isToday && (
                <div className="text-xs text-primary">Today</div>
              )}
            </button>
          ))}
        </div>
      </div>
      {/* Time Slot Selection */}
      {selectedDate && (
        <div className="mb-6">
          <h3 className="text-lg font-heading font-semibold text-foreground mb-3">
            Select Time Slot
          </h3>
          
          {/* Morning Slots */}
          <div className="mb-4">
            <h4 className="text-md font-medium text-foreground mb-2 flex items-center">
              <Icon name="Sunrise" size={16} className="mr-2 text-orange-500" />
              Morning Darshan
            </h4>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {availableSlots?.filter(slot => slot?.period === 'Morning')?.map((slot, index) => {
                const availability = getSlotAvailability(slot);
                const remaining = slot?.capacity - slot?.booked;
                
                return (
                  <button
                    key={index}
                    onClick={() => setSelectedSlot(slot)}
                    disabled={remaining === 0}
                    className={`p-3 rounded-lg border text-left transition-hover ${
                      selectedSlot?.time === slot?.time
                        ? 'border-primary bg-primary/5'
                        : remaining > 0
                        ? 'border-border hover:border-primary' :'border-border bg-muted cursor-not-allowed'
                    }`}
                  >
                    <div className="font-medium text-foreground">
                      {formatTime(slot?.time)}
                    </div>
                    <div className={`text-xs ${availability?.color}`}>
                      {remaining > 0 ? `${remaining} slots left` : 'Fully Booked'}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Evening Slots */}
          <div>
            <h4 className="text-md font-medium text-foreground mb-2 flex items-center">
              <Icon name="Sunset" size={16} className="mr-2 text-purple-500" />
              Evening Darshan
            </h4>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {availableSlots?.filter(slot => slot?.period === 'Evening')?.map((slot, index) => {
                const availability = getSlotAvailability(slot);
                const remaining = slot?.capacity - slot?.booked;
                
                return (
                  <button
                    key={index}
                    onClick={() => setSelectedSlot(slot)}
                    disabled={remaining === 0}
                    className={`p-3 rounded-lg border text-left transition-hover ${
                      selectedSlot?.time === slot?.time
                        ? 'border-primary bg-primary/5'
                        : remaining > 0
                        ? 'border-border hover:border-primary' :'border-border bg-muted cursor-not-allowed'
                    }`}
                  >
                    <div className="font-medium text-foreground">
                      {formatTime(slot?.time)}
                    </div>
                    <div className={`text-xs ${availability?.color}`}>
                      {remaining > 0 ? `${remaining} slots left` : 'Fully Booked'}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
      {/* Booking Configuration */}
      {selectedSlot && (
        <div className="mb-6 space-y-4">
          <h3 className="text-lg font-heading font-semibold text-foreground">
            Booking Details
          </h3>
          
          {/* Devotee Count */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Number of Devotees"
              type="number"
              min="1"
              max="10"
              value={devoteeCount}
              onChange={(e) => setDevoteeCount(parseInt(e?.target?.value) || 1)}
              description="Maximum 10 devotees per booking"
            />

            {/* Slot Type Selection */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Slot Type
              </label>
              <div className="space-y-2">
                <label className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="radio"
                    name="slotType"
                    value="base"
                    checked={slotType === 'base'}
                    onChange={(e) => setSlotType(e?.target?.value)}
                    className="text-primary focus:ring-primary"
                  />
                  <div>
                    <span className="font-medium text-foreground">Base Darshan</span>
                    <span className="text-sm text-muted-foreground ml-2">₹20 per person</span>
                  </div>
                </label>
                <label className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="radio"
                    name="slotType"
                    value="priority"
                    checked={slotType === 'priority'}
                    onChange={(e) => setSlotType(e?.target?.value)}
                    className="text-primary focus:ring-primary"
                  />
                  <div>
                    <span className="font-medium text-foreground">Priority Darshan</span>
                    <span className="text-sm text-muted-foreground ml-2">₹100 per person</span>
                  </div>
                </label>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* Booking Summary & Action */}
      {selectedSlot && (
        <div className="border-t border-border pt-6">
          <div className="bg-muted rounded-lg p-4 mb-4">
            <h4 className="font-medium text-foreground mb-2">Booking Summary</h4>
            <div className="space-y-1 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Date:</span>
                <span className="text-foreground">
                  {new Date(selectedDate)?.toLocaleDateString('en-IN', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Time:</span>
                <span className="text-foreground">{formatTime(selectedSlot?.time)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Devotees:</span>
                <span className="text-foreground">{devoteeCount}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Type:</span>
                <span className="text-foreground capitalize">{slotType} Darshan</span>
              </div>
              <div className="flex justify-between font-medium text-foreground border-t border-border pt-1 mt-2">
                <span>Total Amount:</span>
                <span>₹{calculatePrice()}</span>
              </div>
            </div>
          </div>

          <Button
            variant="default"
            size="lg"
            fullWidth
            iconName="CreditCard"
            iconPosition="left"
            onClick={handleBooking}
          >
            Proceed to Payment
          </Button>
        </div>
      )}
    </div>
  );
};

export default DarshanSlotBooking;