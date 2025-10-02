import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import BookingCard from './components/BookingCard';
import BookingHistory from './components/BookingHistory';
import NotificationPanel from './components/NotificationPanel';
import QRTokenModal from './components/QRTokenModal';
import ProfileQuickAccess from './components/ProfileQuickAccess';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const MyBookingsDashboard = () => {
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [activeBookings, setActiveBookings] = useState([]);
  const [bookingHistory, setBookingHistory] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [userProfile, setUserProfile] = useState({});
  const [savedTemples, setSavedTemples] = useState([]);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [isQRModalOpen, setIsQRModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const savedLanguage = localStorage.getItem('temple-language') || 'en';
    setCurrentLanguage(savedLanguage);
    
    // Check authentication
    const isAuthenticated = localStorage.getItem('is-authenticated') === 'true';
    if (!isAuthenticated) {
      navigate('/user-authentication');
      return;
    }
    
    loadDashboardData();
  }, [navigate]);

  const loadDashboardData = () => {
    // Mock data for active bookings
    const mockActiveBookings = [
      {
        id: "TBK001",
        temple: {
          name: "Somnath Temple",
          location: "Somnath, Gujarat",
          image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=400",
          coordinates: { lat: 20.8880, lng: 70.4013 }
        },
        dateTime: "2025-10-05T06:00:00Z",
        status: "confirmed",
        crowdPrediction: {
          level: "low",
          estimated: 150
        },
        payment: {
          amount: 50,
          method: "UPI",
          status: "paid"
        },
        qrToken: "QR_TBK001_2025"
      },
      {
        id: "TBK002",
        temple: {
          name: "Dwarkadheesh Temple",
          location: "Dwarka, Gujarat",
          image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=400",
          coordinates: { lat: 22.2394, lng: 68.9678 }
        },
        dateTime: "2025-10-08T18:30:00Z",
        status: "confirmed",
        crowdPrediction: {
          level: "medium",
          estimated: 300
        },
        payment: {
          amount: 100,
          method: "Card",
          status: "paid"
        },
        qrToken: "QR_TBK002_2025"
      }
    ];

    // Mock data for booking history
    const mockBookingHistory = [
      {
        id: "TBK_H001",
        temple: {
          name: "Siddhivinayak Temple",
          location: "Mumbai, Maharashtra",
          image: "https://images.unsplash.com/photo-1605379399642-870262d3d051?w=400"
        },
        dateTime: "2025-09-15T07:00:00Z",
        status: "completed",
        payment: {
          amount: 25,
          method: "UPI",
          status: "paid"
        }
      },
      {
        id: "TBK_H002",
        temple: {
          name: "Meenakshi Temple",
          location: "Madurai, Tamil Nadu",
          image: "https://images.unsplash.com/photo-1609920658906-8223bd289001?w=400"
        },
        dateTime: "2025-08-20T16:00:00Z",
        status: "cancelled",
        payment: {
          amount: 75,
          method: "Card",
          status: "refunded"
        }
      }
    ];

    // Mock notifications
    const mockNotifications = [
      {
        id: "NOT001",
        type: "booking",
        priority: "normal",
        title: "Booking Confirmed",
        message: "Your darshan booking for Somnath Temple has been confirmed for October 5th at 6:00 AM.",
        temple: "Somnath Temple",
        timestamp: new Date(Date.now() - 3600000),
        read: false
      },
      {
        id: "NOT002",
        type: "crowd",
        priority: "normal",
        title: "Crowd Update",
        message: "Expected crowd level for your Dwarkadheesh Temple visit has changed to Medium.",
        temple: "Dwarkadheesh Temple",
        timestamp: new Date(Date.now() - 7200000),
        read: false
      },
      {
        id: "NOT003",
        type: "temple",
        priority: "high",
        title: "Temple Announcement",
        message: "Special aarti ceremony will be conducted at 7:00 PM today at Somnath Temple.",
        temple: "Somnath Temple",
        timestamp: new Date(Date.now() - 10800000),
        read: true
      },
      {
        id: "NOT004",
        type: "emergency",
        priority: "high",
        title: "Weather Alert",
        message: "Heavy rainfall expected in Dwarka region. Please plan your visit accordingly.",
        temple: "Dwarkadheesh Temple",
        timestamp: new Date(Date.now() - 14400000),
        read: false,
        actions: [
          {
            label: "View Weather",
            type: "primary",
            handler: () => window.open('https://weather.com', '_blank')
          },
          {
            label: "Reschedule",
            type: "secondary",
            handler: () => navigate('/temple-details-booking')
          }
        ]
      }
    ];

    // Mock user profile
    const mockUserProfile = {
      name: "Rajesh Kumar",
      email: "rajesh.kumar@email.com",
      phone: "+91 98765 43210",
      avatar: "https://randomuser.me/api/portraits/men/32.jpg",
      kycStatus: "verified",
      documents: {
        aadhaar: true,
        phone: true,
        email: true
      },
      stats: {
        totalBookings: 15,
        completedVisits: 12
      }
    };

    // Mock saved temples
    const mockSavedTemples = [
      {
        id: "ST001",
        name: "Golden Temple",
        location: "Amritsar, Punjab",
        image: "https://images.unsplash.com/photo-1588436706487-9d55d73a39e3?w=400"
      },
      {
        id: "ST002",
        name: "Jagannath Temple",
        location: "Puri, Odisha",
        image: "https://images.unsplash.com/photo-1605379399642-870262d3d051?w=400"
      },
      {
        id: "ST003",
        name: "Kashi Vishwanath",
        location: "Varanasi, Uttar Pradesh",
        image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=400"
      }
    ];

    setActiveBookings(mockActiveBookings);
    setBookingHistory(mockBookingHistory);
    setNotifications(mockNotifications);
    setUserProfile(mockUserProfile);
    setSavedTemples(mockSavedTemples);
    setLoading(false);
  };

  const handleCancelBooking = (booking) => {
    if (window.confirm(`Are you sure you want to cancel your booking for ${booking?.temple?.name}?`)) {
      setActiveBookings(prev => prev?.filter(b => b?.id !== booking?.id));
      setBookingHistory(prev => [...prev, { ...booking, status: 'cancelled' }]);
      alert('Booking cancelled successfully. Refund will be processed within 3-5 business days.');
    }
  };

  const handleModifyBooking = (booking) => {
    navigate(`/temple-details-booking?temple=${booking?.temple?.name}&modify=${booking?.id}`);
  };

  const handleViewQR = (booking) => {
    setSelectedBooking(booking);
    setIsQRModalOpen(true);
  };

  const handleViewBookingDetails = (booking) => {
    alert(`Viewing details for booking ${booking?.id}`);
  };

  const handleMarkNotificationAsRead = (notificationId) => {
    setNotifications(prev =>
      prev?.map(notification =>
        notification?.id === notificationId
          ? { ...notification, read: true }
          : notification
      )
    );
  };

  const handleMarkAllNotificationsAsRead = () => {
    setNotifications(prev =>
      prev?.map(notification => ({ ...notification, read: true }))
    );
  };

  const handleNewBooking = () => {
    navigate('/temple-discovery-home');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="flex items-center justify-center min-h-[calc(100vh-4rem)]">
          <div className="text-center">
            <Icon name="Loader2" size={48} className="mx-auto text-primary animate-spin mb-4" />
            <p className="text-muted-foreground font-body">Loading your bookings...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
          <div>
            <h1 className="font-heading font-bold text-3xl text-foreground mb-2">
              My Bookings
            </h1>
            <p className="text-muted-foreground font-body">
              Manage your darshan reservations and access QR tokens
            </p>
          </div>
          
          <Button
            variant="default"
            iconName="Plus"
            iconPosition="left"
            iconSize={16}
            onClick={handleNewBooking}
            className="mt-4 sm:mt-0"
          >
            New Booking
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Active Bookings */}
            <section>
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-heading font-semibold text-xl text-foreground">
                  Active Bookings
                </h2>
                <span className="bg-primary text-primary-foreground text-sm font-semibold px-3 py-1 rounded-full">
                  {activeBookings?.length}
                </span>
              </div>
              
              {activeBookings?.length === 0 ? (
                <div className="bg-card border border-border rounded-lg p-12 text-center">
                  <Icon name="Calendar" size={48} className="mx-auto text-muted-foreground mb-4" />
                  <h3 className="font-heading font-medium text-lg text-foreground mb-2">
                    No active bookings
                  </h3>
                  <p className="text-muted-foreground font-body mb-6">
                    You don't have any upcoming darshan bookings.
                  </p>
                  <Button
                    variant="default"
                    iconName="Search"
                    iconPosition="left"
                    iconSize={16}
                    onClick={handleNewBooking}
                  >
                    Discover Temples
                  </Button>
                </div>
              ) : (
                <div className="space-y-6">
                  {activeBookings?.map((booking) => (
                    <BookingCard
                      key={booking?.id}
                      booking={booking}
                      onCancel={handleCancelBooking}
                      onModify={handleModifyBooking}
                      onViewQR={handleViewQR}
                    />
                  ))}
                </div>
              )}
            </section>

            {/* Booking History */}
            <section>
              <BookingHistory
                bookings={bookingHistory}
                onViewDetails={handleViewBookingDetails}
              />
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Notifications */}
            <NotificationPanel
              notifications={notifications}
              onMarkAsRead={handleMarkNotificationAsRead}
              onMarkAllAsRead={handleMarkAllNotificationsAsRead}
            />

            {/* Profile Quick Access */}
            <ProfileQuickAccess
              userProfile={userProfile}
              savedTemples={savedTemples}
              onUpdateProfile={() => navigate('/user-authentication?tab=profile')}
            />
          </div>
        </div>
      </main>
      {/* QR Token Modal */}
      <QRTokenModal
        booking={selectedBooking}
        isOpen={isQRModalOpen}
        onClose={() => {
          setIsQRModalOpen(false);
          setSelectedBooking(null);
        }}
      />
    </div>
  );
};

export default MyBookingsDashboard;