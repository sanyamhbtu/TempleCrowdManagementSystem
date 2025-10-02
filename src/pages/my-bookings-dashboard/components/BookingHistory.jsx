import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const BookingHistory = ({ bookings, onViewDetails }) => {
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [filteredBookings, setFilteredBookings] = useState(bookings);
  const [filterStatus, setFilterStatus] = useState('all');
  const [sortBy, setSortBy] = useState('date-desc');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('temple-language') || 'en';
    setCurrentLanguage(savedLanguage);
  }, []);

  useEffect(() => {
    let filtered = [...bookings];

    // Filter by status
    if (filterStatus !== 'all') {
      filtered = filtered?.filter(booking => booking?.status === filterStatus);
    }

    // Sort bookings
    filtered?.sort((a, b) => {
      const dateA = new Date(a.dateTime);
      const dateB = new Date(b.dateTime);
      
      switch (sortBy) {
        case 'date-asc':
          return dateA - dateB;
        case 'date-desc':
          return dateB - dateA;
        case 'temple':
          return a?.temple?.name?.localeCompare(b?.temple?.name);
        default:
          return dateB - dateA;
      }
    });

    setFilteredBookings(filtered);
  }, [bookings, filterStatus, sortBy]);

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed': return 'CheckCircle';
      case 'cancelled': return 'XCircle';
      case 'expired': return 'Clock';
      default: return 'Circle';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'text-success';
      case 'cancelled': return 'text-error';
      case 'expired': return 'text-muted-foreground';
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

  const getFilterOptions = () => [
    { value: 'all', label: 'All Bookings' },
    { value: 'completed', label: 'Completed' },
    { value: 'cancelled', label: 'Cancelled' },
    { value: 'expired', label: 'Expired' }
  ];

  const getSortOptions = () => [
    { value: 'date-desc', label: 'Latest First' },
    { value: 'date-asc', label: 'Oldest First' },
    { value: 'temple', label: 'Temple Name' }
  ];

  return (
    <div className="bg-card border border-border rounded-lg shadow-soft">
      <div className="p-6 border-b border-border">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <h2 className="font-heading font-semibold text-xl text-foreground">
            Booking History
          </h2>
          
          <div className="flex flex-col sm:flex-row gap-2">
            {/* Filter Dropdown */}
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e?.target?.value)}
              className="px-3 py-2 border border-border rounded-md text-sm font-body bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            >
              {getFilterOptions()?.map(option => (
                <option key={option?.value} value={option?.value}>
                  {option?.label}
                </option>
              ))}
            </select>
            
            {/* Sort Dropdown */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e?.target?.value)}
              className="px-3 py-2 border border-border rounded-md text-sm font-body bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            >
              {getSortOptions()?.map(option => (
                <option key={option?.value} value={option?.value}>
                  {option?.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
      <div className="p-6">
        {filteredBookings?.length === 0 ? (
          <div className="text-center py-12">
            <Icon name="Calendar" size={48} className="mx-auto text-muted-foreground mb-4" />
            <h3 className="font-heading font-medium text-lg text-foreground mb-2">
              No bookings found
            </h3>
            <p className="text-muted-foreground font-body">
              {filterStatus === 'all' ? "You haven't made any bookings yet."
                : `No ${filterStatus} bookings found.`
              }
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredBookings?.map((booking) => (
              <div
                key={booking?.id}
                className="flex items-center space-x-4 p-4 border border-border rounded-lg hover:bg-muted/50 transition-smooth"
              >
                {/* Temple Image */}
                <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0">
                  <Image
                    src={booking?.temple?.image}
                    alt={booking?.temple?.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Booking Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-heading font-medium text-foreground truncate">
                      {booking?.temple?.name}
                    </h4>
                    <div className="flex items-center space-x-2">
                      <Icon 
                        name={getStatusIcon(booking?.status)} 
                        size={16} 
                        className={getStatusColor(booking?.status)}
                      />
                      <span className={`text-sm font-caption ${getStatusColor(booking?.status)}`}>
                        {booking?.status?.charAt(0)?.toUpperCase() + booking?.status?.slice(1)}
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex items-center text-sm text-muted-foreground space-x-4">
                    <div className="flex items-center">
                      <Icon name="Calendar" size={14} className="mr-1" />
                      <span className="font-body">{formatDate(booking?.dateTime)}</span>
                    </div>
                    <div className="flex items-center">
                      <Icon name="Clock" size={14} className="mr-1" />
                      <span className="font-body">{formatTime(booking?.dateTime)}</span>
                    </div>
                    <div className="flex items-center">
                      <Icon name="CreditCard" size={14} className="mr-1" />
                      <span className="font-body">₹{booking?.payment?.amount}</span>
                    </div>
                  </div>
                </div>

                {/* Action Button */}
                <Button
                  variant="ghost"
                  size="sm"
                  iconName="Eye"
                  iconPosition="left"
                  iconSize={14}
                  onClick={() => onViewDetails(booking)}
                >
                  View Details
                </Button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default BookingHistory;