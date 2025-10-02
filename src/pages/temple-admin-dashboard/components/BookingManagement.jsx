import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const BookingManagement = () => {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDate, setSelectedDate] = useState(new Date()?.toISOString()?.split('T')?.[0]);

  const bookings = [
    {
      id: 'BK001',
      devotee: 'Rajesh Kumar',
      phone: '+91 98765 43210',
      slot: '06:00 - 07:00',
      type: 'regular',
      status: 'confirmed',
      qrCode: 'QR001234',
      checkedIn: false,
      bookingTime: new Date(Date.now() - 3600000),
      amount: 50,
      people: 2
    },
    {
      id: 'BK002',
      devotee: 'Priya Sharma',
      phone: '+91 98765 43211',
      slot: '07:00 - 08:00',
      type: 'priority',
      status: 'confirmed',
      qrCode: 'QR001235',
      checkedIn: true,
      bookingTime: new Date(Date.now() - 7200000),
      amount: 75,
      people: 1
    },
    {
      id: 'BK003',
      devotee: 'Amit Patel',
      phone: '+91 98765 43212',
      slot: '08:00 - 09:00',
      type: 'vip',
      status: 'confirmed',
      qrCode: 'QR001236',
      checkedIn: true,
      bookingTime: new Date(Date.now() - 10800000),
      amount: 100,
      people: 3
    },
    {
      id: 'BK004',
      devotee: 'Sunita Devi',
      phone: '+91 98765 43213',
      slot: '09:00 - 10:00',
      type: 'regular',
      status: 'pending',
      qrCode: 'QR001237',
      checkedIn: false,
      bookingTime: new Date(Date.now() - 14400000),
      amount: 50,
      people: 4
    },
    {
      id: 'BK005',
      devotee: 'Vikram Singh',
      phone: '+91 98765 43214',
      slot: '10:00 - 11:00',
      type: 'priority',
      status: 'cancelled',
      qrCode: 'QR001238',
      checkedIn: false,
      bookingTime: new Date(Date.now() - 18000000),
      amount: 75,
      people: 2
    }
  ];

  const qrVerifications = [
    {
      id: 1,
      qrCode: 'QR001235',
      devotee: 'Priya Sharma',
      slot: '07:00 - 08:00',
      verifiedAt: new Date(Date.now() - 1800000),
      verifiedBy: 'Gate Security',
      status: 'verified'
    },
    {
      id: 2,
      qrCode: 'QR001236',
      devotee: 'Amit Patel',
      slot: '08:00 - 09:00',
      verifiedAt: new Date(Date.now() - 3600000),
      verifiedBy: 'Reception Desk',
      status: 'verified'
    },
    {
      id: 3,
      qrCode: 'QR001239',
      devotee: 'Invalid User',
      slot: 'N/A',
      verifiedAt: new Date(Date.now() - 5400000),
      verifiedBy: 'Gate Security',
      status: 'invalid'
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed': return 'text-success bg-success/10 border-success/20';
      case 'pending': return 'text-warning bg-warning/10 border-warning/20';
      case 'cancelled': return 'text-error bg-error/10 border-error/20';
      case 'verified': return 'text-success bg-success/10 border-success/20';
      case 'invalid': return 'text-error bg-error/10 border-error/20';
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

  const filteredBookings = bookings?.filter(booking => {
    const matchesFilter = selectedFilter === 'all' || booking?.status === selectedFilter;
    const matchesSearch = booking?.devotee?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
                         booking?.id?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
                         booking?.phone?.includes(searchQuery);
    return matchesFilter && matchesSearch;
  });

  const handleBookingAction = (bookingId, action) => {
    console.log(`${action} booking:`, bookingId);
  };

  const handleQRVerification = (qrCode) => {
    console.log('Verifying QR code:', qrCode);
  };

  return (
    <div className="space-y-6">
      {/* Header and Controls */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-heading font-semibold text-xl text-foreground">Booking Management</h2>
          <p className="font-body text-sm text-muted-foreground mt-1">Manage darshan bookings and QR verifications</p>
        </div>
        <div className="flex items-center space-x-3">
          <Input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e?.target?.value)}
            className="w-auto"
          />
          <Button
            variant="outline"
            iconName="Download"
            iconPosition="left"
            iconSize={16}
          >
            Export
          </Button>
        </div>
      </div>
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="p-4 bg-card border border-border rounded-lg">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="Calendar" size={16} className="text-primary" />
            <span className="font-caption text-sm text-muted-foreground">Total Bookings</span>
          </div>
          <div className="text-2xl font-heading font-bold text-foreground">{bookings?.length}</div>
        </div>
        <div className="p-4 bg-card border border-border rounded-lg">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="CheckCircle" size={16} className="text-success" />
            <span className="font-caption text-sm text-muted-foreground">Confirmed</span>
          </div>
          <div className="text-2xl font-heading font-bold text-foreground">
            {bookings?.filter(b => b?.status === 'confirmed')?.length}
          </div>
        </div>
        <div className="p-4 bg-card border border-border rounded-lg">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="UserCheck" size={16} className="text-warning" />
            <span className="font-caption text-sm text-muted-foreground">Checked In</span>
          </div>
          <div className="text-2xl font-heading font-bold text-foreground">
            {bookings?.filter(b => b?.checkedIn)?.length}
          </div>
        </div>
        <div className="p-4 bg-card border border-border rounded-lg">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="IndianRupee" size={16} className="text-accent" />
            <span className="font-caption text-sm text-muted-foreground">Revenue</span>
          </div>
          <div className="text-2xl font-heading font-bold text-foreground">
            ₹{bookings?.filter(b => b?.status === 'confirmed')?.reduce((sum, b) => sum + b?.amount, 0)?.toLocaleString()}
          </div>
        </div>
      </div>
      {/* Filters and Search */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="flex items-center space-x-2">
          <span className="font-body text-sm text-foreground">Filter:</span>
          {['all', 'confirmed', 'pending', 'cancelled']?.map((filter) => (
            <Button
              key={filter}
              variant={selectedFilter === filter ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setSelectedFilter(filter)}
            >
              {filter?.charAt(0)?.toUpperCase() + filter?.slice(1)}
            </Button>
          ))}
        </div>
        <div className="flex-1 max-w-md">
          <Input
            type="search"
            placeholder="Search by name, booking ID, or phone..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e?.target?.value)}
          />
        </div>
      </div>
      {/* Bookings Table */}
      <div className="bg-card border border-border rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted">
              <tr>
                <th className="px-6 py-3 text-left font-body font-medium text-foreground">Booking Details</th>
                <th className="px-6 py-3 text-left font-body font-medium text-foreground">Devotee</th>
                <th className="px-6 py-3 text-left font-body font-medium text-foreground">Slot & Type</th>
                <th className="px-6 py-3 text-left font-body font-medium text-foreground">Status</th>
                <th className="px-6 py-3 text-left font-body font-medium text-foreground">Amount</th>
                <th className="px-6 py-3 text-left font-body font-medium text-foreground">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredBookings?.map((booking) => (
                <tr key={booking?.id} className="hover:bg-muted/50">
                  <td className="px-6 py-4">
                    <div>
                      <div className="font-body font-medium text-foreground">{booking?.id}</div>
                      <div className="font-caption text-xs text-muted-foreground">
                        {booking?.bookingTime?.toLocaleString()}
                      </div>
                      <div className="font-data text-xs text-muted-foreground mt-1">
                        QR: {booking?.qrCode}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <div className="font-body font-medium text-foreground">{booking?.devotee}</div>
                      <div className="font-caption text-xs text-muted-foreground">{booking?.phone}</div>
                      <div className="font-caption text-xs text-muted-foreground">
                        {booking?.people} {booking?.people === 1 ? 'person' : 'people'}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <div className="font-body font-medium text-foreground">{booking?.slot}</div>
                      <span className={`inline-block px-2 py-1 rounded-md text-xs font-caption border ${getTypeColor(booking?.type)}`}>
                        {booking?.type?.toUpperCase()}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="space-y-1">
                      <span className={`inline-block px-2 py-1 rounded-md text-xs font-caption border ${getStatusColor(booking?.status)}`}>
                        {booking?.status?.toUpperCase()}
                      </span>
                      {booking?.checkedIn && (
                        <div className="flex items-center space-x-1">
                          <Icon name="CheckCircle" size={12} className="text-success" />
                          <span className="font-caption text-xs text-success">Checked In</span>
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-body font-medium text-foreground">₹{booking?.amount}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        iconName="Eye"
                        iconSize={14}
                        onClick={() => handleBookingAction(booking?.id, 'view')}
                      />
                      <Button
                        variant="ghost"
                        size="sm"
                        iconName="Edit"
                        iconSize={14}
                        onClick={() => handleBookingAction(booking?.id, 'edit')}
                      />
                      <Button
                        variant="ghost"
                        size="sm"
                        iconName="MoreVertical"
                        iconSize={14}
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      {/* QR Verification Logs */}
      <div className="p-6 bg-card border border-border rounded-lg">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-heading font-semibold text-lg text-foreground">Recent QR Verifications</h3>
          <Button
            variant="outline"
            iconName="QrCode"
            iconPosition="left"
            iconSize={16}
          >
            Scan QR
          </Button>
        </div>
        <div className="space-y-3">
          {qrVerifications?.map((verification) => (
            <div key={verification?.id} className="flex items-center justify-between p-4 bg-muted rounded-lg">
              <div className="flex items-center space-x-4">
                <div className={`p-2 rounded-lg ${
                  verification?.status === 'verified' ? 'bg-success/10' : 'bg-error/10'
                }`}>
                  <Icon 
                    name={verification?.status === 'verified' ? 'CheckCircle' : 'XCircle'} 
                    size={16} 
                    className={verification?.status === 'verified' ? 'text-success' : 'text-error'} 
                  />
                </div>
                <div>
                  <div className="font-body font-medium text-foreground">{verification?.devotee}</div>
                  <div className="font-caption text-xs text-muted-foreground">
                    QR: {verification?.qrCode} • {verification?.slot}
                  </div>
                  <div className="font-caption text-xs text-muted-foreground">
                    Verified by {verification?.verifiedBy} at {verification?.verifiedAt?.toLocaleTimeString()}
                  </div>
                </div>
              </div>
              <span className={`px-2 py-1 rounded-md text-xs font-caption border ${getStatusColor(verification?.status)}`}>
                {verification?.status?.toUpperCase()}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BookingManagement;