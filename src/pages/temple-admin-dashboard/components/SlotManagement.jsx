import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const SlotManagement = () => {
  const [selectedDate, setSelectedDate] = useState(new Date()?.toISOString()?.split('T')?.[0]);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newSlot, setNewSlot] = useState({
    time: '',
    capacity: '',
    price: '',
    type: 'regular'
  });

  const todaySlots = [
    {
      id: 1,
      time: '06:00 - 07:00',
      capacity: 150,
      booked: 142,
      price: 50,
      type: 'regular',
      status: 'active'
    },
    {
      id: 2,
      time: '07:00 - 08:00',
      capacity: 200,
      booked: 195,
      price: 50,
      type: 'regular',
      status: 'full'
    },
    {
      id: 3,
      time: '08:00 - 09:00',
      capacity: 180,
      booked: 156,
      price: 75,
      type: 'priority',
      status: 'active'
    },
    {
      id: 4,
      time: '09:00 - 10:00',
      capacity: 200,
      booked: 178,
      price: 50,
      type: 'regular',
      status: 'active'
    },
    {
      id: 5,
      time: '10:00 - 11:00',
      capacity: 150,
      booked: 150,
      price: 100,
      type: 'vip',
      status: 'full'
    },
    {
      id: 6,
      time: '11:00 - 12:00',
      capacity: 200,
      booked: 134,
      price: 50,
      type: 'regular',
      status: 'active'
    },
    {
      id: 7,
      time: '17:00 - 18:00',
      capacity: 180,
      booked: 167,
      price: 75,
      type: 'priority',
      status: 'active'
    },
    {
      id: 8,
      time: '18:00 - 19:00',
      capacity: 200,
      booked: 189,
      price: 50,
      type: 'regular',
      status: 'active'
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'full': return 'text-error bg-error/10 border-error/20';
      case 'active': return 'text-success bg-success/10 border-success/20';
      case 'closed': return 'text-muted-foreground bg-muted border-border';
      default: return 'text-foreground bg-card border-border';
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'vip': return 'text-primary bg-primary/10 border-primary/20';
      case 'priority': return 'text-warning bg-warning/10 border-warning/20';
      default: return 'text-secondary bg-secondary/10 border-secondary/20';
    }
  };

  const handleCreateSlot = () => {
    // Handle slot creation logic
    console.log('Creating slot:', newSlot);
    setShowCreateModal(false);
    setNewSlot({ time: '', capacity: '', price: '', type: 'regular' });
  };

  const handleSlotAction = (slotId, action) => {
    console.log(`${action} slot:`, slotId);
  };

  return (
    <div className="space-y-6">
      {/* Header Controls */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-heading font-semibold text-xl text-foreground">Darshan Slot Management</h2>
          <p className="font-body text-sm text-muted-foreground mt-1">Manage temple darshan slots and capacity</p>
        </div>
        <div className="flex items-center space-x-3">
          <Input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e?.target?.value)}
            className="w-auto"
          />
          <Button
            variant="default"
            iconName="Plus"
            iconPosition="left"
            iconSize={16}
            onClick={() => setShowCreateModal(true)}
          >
            Create Slot
          </Button>
        </div>
      </div>
      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="p-4 bg-card border border-border rounded-lg">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="Calendar" size={16} className="text-primary" />
            <span className="font-caption text-sm text-muted-foreground">Total Slots</span>
          </div>
          <div className="text-2xl font-heading font-bold text-foreground">{todaySlots?.length}</div>
        </div>
        <div className="p-4 bg-card border border-border rounded-lg">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="Users" size={16} className="text-success" />
            <span className="font-caption text-sm text-muted-foreground">Total Capacity</span>
          </div>
          <div className="text-2xl font-heading font-bold text-foreground">
            {todaySlots?.reduce((sum, slot) => sum + slot?.capacity, 0)?.toLocaleString()}
          </div>
        </div>
        <div className="p-4 bg-card border border-border rounded-lg">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="CheckCircle" size={16} className="text-warning" />
            <span className="font-caption text-sm text-muted-foreground">Booked</span>
          </div>
          <div className="text-2xl font-heading font-bold text-foreground">
            {todaySlots?.reduce((sum, slot) => sum + slot?.booked, 0)?.toLocaleString()}
          </div>
        </div>
        <div className="p-4 bg-card border border-border rounded-lg">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="IndianRupee" size={16} className="text-accent" />
            <span className="font-caption text-sm text-muted-foreground">Revenue</span>
          </div>
          <div className="text-2xl font-heading font-bold text-foreground">
            ₹{todaySlots?.reduce((sum, slot) => sum + (slot?.booked * slot?.price), 0)?.toLocaleString()}
          </div>
        </div>
      </div>
      {/* Slots Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {todaySlots?.map((slot) => (
          <div key={slot?.id} className="p-6 bg-card border border-border rounded-lg hover:shadow-soft transition-hover">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="font-heading font-semibold text-lg text-foreground">{slot?.time}</h3>
                <div className="flex items-center space-x-2 mt-1">
                  <span className={`px-2 py-1 rounded-md text-xs font-caption border ${getTypeColor(slot?.type)}`}>
                    {slot?.type?.toUpperCase()}
                  </span>
                  <span className={`px-2 py-1 rounded-md text-xs font-caption border ${getStatusColor(slot?.status)}`}>
                    {slot?.status?.toUpperCase()}
                  </span>
                </div>
              </div>
              <div className="flex items-center space-x-1">
                <Button
                  variant="ghost"
                  size="sm"
                  iconName="Edit"
                  iconSize={16}
                  onClick={() => handleSlotAction(slot?.id, 'edit')}
                />
                <Button
                  variant="ghost"
                  size="sm"
                  iconName="MoreVertical"
                  iconSize={16}
                />
              </div>
            </div>

            <div className="space-y-3">
              {/* Capacity Progress */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-body text-sm text-foreground">Capacity</span>
                  <span className="font-body text-sm text-foreground">
                    {slot?.booked} / {slot?.capacity}
                  </span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full transition-all duration-300 ${
                      (slot?.booked / slot?.capacity) >= 0.9 ? 'bg-error' :
                      (slot?.booked / slot?.capacity) >= 0.7 ? 'bg-warning' : 'bg-success'
                    }`}
                    style={{ width: `${(slot?.booked / slot?.capacity) * 100}%` }}
                  ></div>
                </div>
              </div>

              {/* Price and Revenue */}
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-caption text-xs text-muted-foreground">Price per person</span>
                  <div className="font-body font-medium text-foreground">₹{slot?.price}</div>
                </div>
                <div className="text-right">
                  <span className="font-caption text-xs text-muted-foreground">Revenue</span>
                  <div className="font-body font-medium text-foreground">₹{(slot?.booked * slot?.price)?.toLocaleString()}</div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center space-x-2 pt-2">
                {slot?.status === 'active' && (
                  <>
                    <Button
                      variant="outline"
                      size="sm"
                      iconName="Pause"
                      iconPosition="left"
                      iconSize={14}
                      onClick={() => handleSlotAction(slot?.id, 'pause')}
                    >
                      Pause
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      iconName="Users"
                      iconPosition="left"
                      iconSize={14}
                      onClick={() => handleSlotAction(slot?.id, 'view-bookings')}
                    >
                      View Bookings
                    </Button>
                  </>
                )}
                {slot?.status === 'full' && (
                  <Button
                    variant="outline"
                    size="sm"
                    iconName="Plus"
                    iconPosition="left"
                    iconSize={14}
                    onClick={() => handleSlotAction(slot?.id, 'increase-capacity')}
                  >
                    Increase Capacity
                  </Button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Create Slot Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-300 p-4">
          <div className="bg-card border border-border rounded-lg w-full max-w-md">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-heading font-semibold text-lg text-foreground">Create New Slot</h3>
                <Button
                  variant="ghost"
                  size="sm"
                  iconName="X"
                  iconSize={16}
                  onClick={() => setShowCreateModal(false)}
                />
              </div>

              <div className="space-y-4">
                <Input
                  label="Time Slot"
                  type="time"
                  value={newSlot?.time}
                  onChange={(e) => setNewSlot({...newSlot, time: e?.target?.value})}
                  required
                />
                <Input
                  label="Capacity"
                  type="number"
                  placeholder="Enter capacity"
                  value={newSlot?.capacity}
                  onChange={(e) => setNewSlot({...newSlot, capacity: e?.target?.value})}
                  required
                />
                <Input
                  label="Price (₹)"
                  type="number"
                  placeholder="Enter price"
                  value={newSlot?.price}
                  onChange={(e) => setNewSlot({...newSlot, price: e?.target?.value})}
                  required
                />
                <div>
                  <label className="block font-body text-sm font-medium text-foreground mb-2">Slot Type</label>
                  <div className="flex items-center space-x-4">
                    {['regular', 'priority', 'vip']?.map((type) => (
                      <label key={type} className="flex items-center space-x-2">
                        <input
                          type="radio"
                          name="slotType"
                          value={type}
                          checked={newSlot?.type === type}
                          onChange={(e) => setNewSlot({...newSlot, type: e?.target?.value})}
                          className="w-4 h-4 text-primary"
                        />
                        <span className="font-body text-sm text-foreground capitalize">{type}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-3 mt-6">
                <Button
                  variant="default"
                  onClick={handleCreateSlot}
                  disabled={!newSlot?.time || !newSlot?.capacity || !newSlot?.price}
                >
                  Create Slot
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setShowCreateModal(false)}
                >
                  Cancel
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SlotManagement;