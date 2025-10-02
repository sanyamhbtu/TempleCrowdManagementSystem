import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const StaffRoster = () => {
  const [selectedDate, setSelectedDate] = useState(new Date()?.toISOString()?.split('T')?.[0]);
  const [selectedShift, setSelectedShift] = useState('all');
  const [showAddModal, setShowAddModal] = useState(false);

  const staffMembers = [
    {
      id: 1,
      name: 'Rajesh Kumar',
      role: 'Security Guard',
      shift: 'morning',
      time: '06:00 - 14:00',
      location: 'Main Entrance',
      status: 'on-duty',
      phone: '+91 98765 43210',
      experience: '5 years',
      rating: 4.8
    },
    {
      id: 2,
      name: 'Priya Sharma',
      role: 'Reception Staff',
      shift: 'morning',
      time: '06:00 - 14:00',
      location: 'Information Desk',
      status: 'on-duty',
      phone: '+91 98765 43211',
      experience: '3 years',
      rating: 4.9
    },
    {
      id: 3,
      name: 'Amit Patel',
      role: 'Crowd Controller',
      shift: 'morning',
      time: '06:00 - 14:00',
      location: 'Darshan Queue',
      status: 'break',
      phone: '+91 98765 43212',
      experience: '4 years',
      rating: 4.7
    },
    {
      id: 4,
      name: 'Sunita Devi',
      role: 'Cleaning Staff',
      shift: 'evening',
      time: '14:00 - 22:00',
      location: 'Prayer Hall',
      status: 'scheduled',
      phone: '+91 98765 43213',
      experience: '2 years',
      rating: 4.6
    },
    {
      id: 5,
      name: 'Vikram Singh',
      role: 'Security Guard',
      shift: 'evening',
      time: '14:00 - 22:00',
      location: 'Courtyard',
      status: 'on-duty',
      phone: '+91 98765 43214',
      experience: '6 years',
      rating: 4.8
    },
    {
      id: 6,
      name: 'Meera Joshi',
      role: 'Volunteer Coordinator',
      shift: 'night',
      time: '22:00 - 06:00',
      location: 'Control Room',
      status: 'off-duty',
      phone: '+91 98765 43215',
      experience: '3 years',
      rating: 4.9
    }
  ];

  const shiftSchedule = [
    {
      shift: 'morning',
      time: '06:00 - 14:00',
      staff: staffMembers?.filter(s => s?.shift === 'morning')?.length,
      coverage: 95
    },
    {
      shift: 'evening',
      time: '14:00 - 22:00',
      staff: staffMembers?.filter(s => s?.shift === 'evening')?.length,
      coverage: 88
    },
    {
      shift: 'night',
      time: '22:00 - 06:00',
      staff: staffMembers?.filter(s => s?.shift === 'night')?.length,
      coverage: 75
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'on-duty': return 'text-success bg-success/10 border-success/20';
      case 'break': return 'text-warning bg-warning/10 border-warning/20';
      case 'off-duty': return 'text-muted-foreground bg-muted border-border';
      case 'scheduled': return 'text-primary bg-primary/10 border-primary/20';
      default: return 'text-foreground bg-card border-border';
    }
  };

  const getShiftColor = (shift) => {
    switch (shift) {
      case 'morning': return 'text-success bg-success/10 border-success/20';
      case 'evening': return 'text-warning bg-warning/10 border-warning/20';
      case 'night': return 'text-secondary bg-secondary/10 border-secondary/20';
      default: return 'text-foreground bg-card border-border';
    }
  };

  const getCoverageColor = (coverage) => {
    if (coverage >= 90) return 'text-success';
    if (coverage >= 75) return 'text-warning';
    return 'text-error';
  };

  const filteredStaff = staffMembers?.filter(staff => 
    selectedShift === 'all' || staff?.shift === selectedShift
  );

  const handleStaffAction = (staffId, action) => {
    console.log(`${action} staff member:`, staffId);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-heading font-semibold text-xl text-foreground">Staff Roster Management</h2>
          <p className="font-body text-sm text-muted-foreground mt-1">Manage staff schedules and assignments</p>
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
            iconName="UserPlus"
            iconPosition="left"
            iconSize={16}
            onClick={() => setShowAddModal(true)}
          >
            Add Staff
          </Button>
        </div>
      </div>
      {/* Shift Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {shiftSchedule?.map((shift) => (
          <div key={shift?.shift} className="p-6 bg-card border border-border rounded-lg">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <Icon name="Clock" size={16} className="text-primary" />
                <span className={`px-2 py-1 rounded-md text-xs font-caption border ${getShiftColor(shift?.shift)}`}>
                  {shift?.shift?.toUpperCase()}
                </span>
              </div>
              <div className={`text-sm font-body font-medium ${getCoverageColor(shift?.coverage)}`}>
                {shift?.coverage}% Coverage
              </div>
            </div>
            <div className="space-y-2">
              <div className="text-lg font-heading font-semibold text-foreground">{shift?.time}</div>
              <div className="text-sm font-body text-muted-foreground">{shift?.staff} staff members</div>
              <div className="w-full bg-muted rounded-full h-2">
                <div 
                  className={`h-2 rounded-full ${
                    shift?.coverage >= 90 ? 'bg-success' :
                    shift?.coverage >= 75 ? 'bg-warning' : 'bg-error'
                  }`}
                  style={{ width: `${shift?.coverage}%` }}
                ></div>
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Shift Filter */}
      <div className="flex items-center space-x-2">
        <span className="font-body text-sm text-foreground">Filter by shift:</span>
        {['all', 'morning', 'evening', 'night']?.map((shift) => (
          <Button
            key={shift}
            variant={selectedShift === shift ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setSelectedShift(shift)}
          >
            {shift?.charAt(0)?.toUpperCase() + shift?.slice(1)}
          </Button>
        ))}
      </div>
      {/* Staff Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredStaff?.map((staff) => (
          <div key={staff?.id} className="p-6 bg-card border border-border rounded-lg hover:shadow-soft transition-hover">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <Icon name="User" size={20} className="text-primary" />
                </div>
                <div>
                  <div className="font-body font-semibold text-foreground">{staff?.name}</div>
                  <div className="font-caption text-sm text-muted-foreground">{staff?.role}</div>
                </div>
              </div>
              <span className={`px-2 py-1 rounded-md text-xs font-caption border ${getStatusColor(staff?.status)}`}>
                {staff?.status?.replace('-', ' ')?.toUpperCase()}
              </span>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Icon name="Clock" size={14} className="text-muted-foreground" />
                  <span className="font-caption text-sm text-muted-foreground">Shift</span>
                </div>
                <div className="text-right">
                  <div className="font-body text-sm text-foreground">{staff?.time}</div>
                  <span className={`px-2 py-1 rounded-md text-xs font-caption border ${getShiftColor(staff?.shift)}`}>
                    {staff?.shift?.toUpperCase()}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Icon name="MapPin" size={14} className="text-muted-foreground" />
                  <span className="font-caption text-sm text-muted-foreground">Location</span>
                </div>
                <div className="font-body text-sm text-foreground">{staff?.location}</div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Icon name="Award" size={14} className="text-muted-foreground" />
                  <span className="font-caption text-sm text-muted-foreground">Experience</span>
                </div>
                <div className="font-body text-sm text-foreground">{staff?.experience}</div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Icon name="Star" size={14} className="text-muted-foreground" />
                  <span className="font-caption text-sm text-muted-foreground">Rating</span>
                </div>
                <div className="flex items-center space-x-1">
                  <span className="font-body text-sm text-foreground">{staff?.rating}</span>
                  <Icon name="Star" size={12} className="text-warning fill-current" />
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-border">
                <div className="flex items-center space-x-2">
                  <Icon name="Phone" size={14} className="text-muted-foreground" />
                  <span className="font-data text-xs text-muted-foreground">{staff?.phone}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-2 mt-4 pt-4 border-t border-border">
              <Button
                variant="ghost"
                size="sm"
                iconName="MessageSquare"
                iconSize={14}
                onClick={() => handleStaffAction(staff?.id, 'message')}
              >
                Message
              </Button>
              <Button
                variant="ghost"
                size="sm"
                iconName="Edit"
                iconSize={14}
                onClick={() => handleStaffAction(staff?.id, 'edit')}
              >
                Edit
              </Button>
              <Button
                variant="ghost"
                size="sm"
                iconName="MoreVertical"
                iconSize={14}
              />
            </div>
          </div>
        ))}
      </div>
      {/* Quick Actions */}
      <div className="p-6 bg-card border border-border rounded-lg">
        <h3 className="font-heading font-semibold text-lg text-foreground mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Button
            variant="outline"
            iconName="Users"
            iconPosition="left"
            iconSize={16}
            className="justify-start"
          >
            View All Staff
          </Button>
          <Button
            variant="outline"
            iconName="Calendar"
            iconPosition="left"
            iconSize={16}
            className="justify-start"
          >
            Schedule Meeting
          </Button>
          <Button
            variant="outline"
            iconName="FileText"
            iconPosition="left"
            iconSize={16}
            className="justify-start"
          >
            Generate Report
          </Button>
          <Button
            variant="outline"
            iconName="Bell"
            iconPosition="left"
            iconSize={16}
            className="justify-start"
          >
            Send Notification
          </Button>
        </div>
      </div>
      {/* Add Staff Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-300 p-4">
          <div className="bg-card border border-border rounded-lg w-full max-w-md">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-heading font-semibold text-lg text-foreground">Add New Staff Member</h3>
                <Button
                  variant="ghost"
                  size="sm"
                  iconName="X"
                  iconSize={16}
                  onClick={() => setShowAddModal(false)}
                />
              </div>

              <div className="space-y-4">
                <Input
                  label="Full Name"
                  type="text"
                  placeholder="Enter staff name"
                  required
                />
                <Input
                  label="Role"
                  type="text"
                  placeholder="Enter role/position"
                  required
                />
                <Input
                  label="Phone Number"
                  type="tel"
                  placeholder="Enter phone number"
                  required
                />
                <div>
                  <label className="block font-body text-sm font-medium text-foreground mb-2">Shift</label>
                  <select className="w-full p-3 border border-border rounded-lg bg-input text-foreground font-body">
                    <option value="morning">Morning (06:00 - 14:00)</option>
                    <option value="evening">Evening (14:00 - 22:00)</option>
                    <option value="night">Night (22:00 - 06:00)</option>
                  </select>
                </div>
                <Input
                  label="Location Assignment"
                  type="text"
                  placeholder="Enter work location"
                  required
                />
              </div>

              <div className="flex items-center space-x-3 mt-6">
                <Button variant="default">
                  Add Staff Member
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setShowAddModal(false)}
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

export default StaffRoster;