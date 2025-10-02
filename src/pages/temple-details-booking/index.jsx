import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import Header from '../../components/ui/Header';
import TempleImageGallery from './components/TempleImageGallery';
import TempleInformation from './components/TempleInformation';
import DarshanSlotBooking from './components/DarshanSlotBooking';
import LiveCCTVFeed from './components/LiveCCTVFeed';
import CrowdPredictionChart from './components/CrowdPredictionChart';
import TempleAnnouncements from './components/TempleAnnouncements';
import LocationMap from './components/LocationMap';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const TempleDetailsBooking = () => {
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [selectedTab, setSelectedTab] = useState('overview');
  const [bookingData, setBookingData] = useState(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  // Mock temple data - in real app, this would come from API based on temple ID
  const templeData = {
    id: 'temple-001',
    name: 'Shree Siddhivinayak Temple',
    location: 'Prabhadevi, Mumbai',
    fullAddress: 'SK Bole Marg, Prabhadevi, Mumbai, Maharashtra 400025, India',
    distance: '12.5 km',
    deity: 'Lord Ganesha',
    established: '1801',
    contact: '+91 22 2422 6184',
    description: `Shree Siddhivinayak Temple is one of the most revered temples in Mumbai, dedicated to Lord Ganesha. Known for its miraculous powers and spiritual significance, the temple attracts millions of devotees annually. The temple's unique architecture and peaceful ambiance provide a perfect setting for prayer and meditation.`,
    mainImage: 'https://images.pexels.com/photos/8294654/pexels-photo-8294654.jpeg?auto=compress&cs=tinysrgb&w=1200',
    galleryImages: [
      'https://images.pexels.com/photos/7978128/pexels-photo-7978128.jpeg?auto=compress&cs=tinysrgb&w=800','https://images.pexels.com/photos/8294643/pexels-photo-8294643.jpeg?auto=compress&cs=tinysrgb&w=800','https://images.pexels.com/photos/8294651/pexels-photo-8294651.jpeg?auto=compress&cs=tinysrgb&w=800','https://images.pexels.com/photos/8294652/pexels-photo-8294652.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    crowdStatus: 'medium',currentCapacity: 75,currentVisitors: 42,avgWaitTime: '15 mins',
    timings: {
      morning: { open: '05:30', close: '12:00' },
      evening: { open: '17:00', close: '22:00' }
    },
    facilities: [
      'Wheelchair Accessible','Free WiFi','Parking Available','Prasadam Counter','Shoe Stand','Drinking Water','Restrooms','Security','CCTV Monitoring','Emergency Medical Aid','Audio Guide','Photography Allowed'
    ],
    specialFeatures: [
      'Live Darshan','Online Booking','Digital Donations','QR Code Entry','Crowd Prediction','Emergency SOS'
    ],
    rating: 4.8,
    totalReviews: 15420
  };

  useEffect(() => {
    const savedLanguage = localStorage.getItem('temple-language') || 'en';
    const authStatus = localStorage.getItem('is-authenticated') === 'true';
    
    setCurrentLanguage(savedLanguage);
    setIsAuthenticated(authStatus);

    // Get temple ID from URL params if available
    const templeId = searchParams?.get('id');
    if (templeId) {
      // In real app, fetch temple data based on ID
      console.log('Loading temple data for ID:', templeId);
    }
  }, [searchParams]);

  const handleBookingSelect = (booking) => {
    setBookingData(booking);
    setShowBookingModal(true);
  };

  const handleProceedToPayment = () => {
    if (!isAuthenticated) {
      // Redirect to authentication with return URL
      localStorage.setItem('booking-data', JSON.stringify(bookingData));
      navigate('/user-authentication?redirect=temple-details-booking&action=booking');
      return;
    }

    // Proceed to payment (in real app, this would integrate with payment gateway)
    alert(`Proceeding to payment for ${bookingData?.devoteeCount} devotees\nTotal: ₹${bookingData?.totalPrice}`);
    setShowBookingModal(false);
    
    // Navigate to bookings dashboard after successful payment
    navigate('/my-bookings-dashboard');
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: 'Info' },
    { id: 'booking', label: 'Book Darshan', icon: 'Calendar' },
    { id: 'live-feed', label: 'Live Feed', icon: 'Video' },
    { id: 'predictions', label: 'Crowd Analysis', icon: 'TrendingUp' },
    { id: 'announcements', label: 'Announcements', icon: 'Megaphone' },
    { id: 'location', label: 'Location', icon: 'Map' }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Temple Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-2 text-sm text-muted-foreground mb-2">
            <button 
              onClick={() => navigate('/temple-discovery-home')}
              className="hover:text-primary transition-hover"
            >
              Temple Discovery
            </button>
            <Icon name="ChevronRight" size={16} />
            <span>Temple Details</span>
          </div>
          
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-2">
                {templeData?.name}
              </h1>
              <div className="flex items-center space-x-4 text-muted-foreground">
                <div className="flex items-center space-x-1">
                  <Icon name="MapPin" size={16} />
                  <span>{templeData?.location}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Icon name="Star" size={16} className="text-yellow-500" />
                  <span>{templeData?.rating}</span>
                  <span>({templeData?.totalReviews?.toLocaleString()} reviews)</span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                iconName="Heart"
                iconPosition="left"
                onClick={() => {}}
              >
                Save
              </Button>
              <Button
                variant="outline"
                iconName="Share2"
                iconPosition="left"
                onClick={() => navigator.share?.({ 
                  title: templeData?.name, 
                  text: `Visit ${templeData?.name}`, 
                  url: window.location?.href 
                })}
              >
                Share
              </Button>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="mb-8">
          <div className="border-b border-border">
            <nav className="flex space-x-8 overflow-x-auto">
              {tabs?.map((tab) => (
                <button
                  key={tab?.id}
                  onClick={() => setSelectedTab(tab?.id)}
                  className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap transition-hover ${
                    selectedTab === tab?.id
                      ? 'border-primary text-primary' :'border-transparent text-muted-foreground hover:text-foreground hover:border-border'
                  }`}
                >
                  <Icon name={tab?.icon} size={16} />
                  <span>{tab?.label}</span>
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Tab Content */}
        <div className="space-y-8">
          {selectedTab === 'overview' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-8">
                <TempleImageGallery temple={templeData} />
                <TempleInformation temple={templeData} />
              </div>
              <div className="space-y-6">
                <DarshanSlotBooking 
                  temple={templeData} 
                  onBookingSelect={handleBookingSelect}
                />
              </div>
            </div>
          )}

          {selectedTab === 'booking' && (
            <div className="max-w-4xl mx-auto">
              <DarshanSlotBooking 
                temple={templeData} 
                onBookingSelect={handleBookingSelect}
              />
            </div>
          )}

          {selectedTab === 'live-feed' && (
            <div className="max-w-6xl mx-auto">
              <LiveCCTVFeed temple={templeData} />
            </div>
          )}

          {selectedTab === 'predictions' && (
            <div className="max-w-6xl mx-auto">
              <CrowdPredictionChart temple={templeData} />
            </div>
          )}

          {selectedTab === 'announcements' && (
            <div className="max-w-4xl mx-auto">
              <TempleAnnouncements temple={templeData} />
            </div>
          )}

          {selectedTab === 'location' && (
            <div className="max-w-6xl mx-auto">
              <LocationMap temple={templeData} />
            </div>
          )}
        </div>
      </main>
      {/* Booking Confirmation Modal */}
      {showBookingModal && bookingData && (
        <div className="fixed inset-0 z-300 bg-black bg-opacity-50 flex items-center justify-center p-4">
          <div className="bg-card rounded-lg shadow-lg max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-heading font-bold text-foreground">
                Confirm Booking
              </h3>
              <Button
                variant="ghost"
                size="sm"
                iconName="X"
                onClick={() => setShowBookingModal(false)}
              />
            </div>

            <div className="space-y-4 mb-6">
              <div className="bg-muted rounded-lg p-4">
                <h4 className="font-medium text-foreground mb-3">Booking Summary</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Temple:</span>
                    <span className="text-foreground">{bookingData?.temple}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Date:</span>
                    <span className="text-foreground">
                      {new Date(bookingData.date)?.toLocaleDateString('en-IN')}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Time:</span>
                    <span className="text-foreground">
                      {new Date(`2000-01-01T${bookingData.slot.time}`)?.toLocaleTimeString('en-IN', {
                        hour: '2-digit',
                        minute: '2-digit',
                        hour12: true
                      })}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Devotees:</span>
                    <span className="text-foreground">{bookingData?.devoteeCount}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Type:</span>
                    <span className="text-foreground capitalize">{bookingData?.slotType} Darshan</span>
                  </div>
                  <div className="flex justify-between font-medium text-foreground border-t border-border pt-2 mt-2">
                    <span>Total Amount:</span>
                    <span>₹{bookingData?.totalPrice}</span>
                  </div>
                </div>
              </div>

              {!isAuthenticated && (
                <div className="bg-warning/10 border border-warning/20 rounded-lg p-3">
                  <div className="flex items-start space-x-2">
                    <Icon name="AlertTriangle" size={16} className="text-warning mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-warning">Authentication Required</p>
                      <p className="text-xs text-muted-foreground">
                        You'll be redirected to sign in before payment
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="flex space-x-3">
              <Button
                variant="outline"
                fullWidth
                onClick={() => setShowBookingModal(false)}
              >
                Cancel
              </Button>
              <Button
                variant="default"
                fullWidth
                iconName="CreditCard"
                iconPosition="left"
                onClick={handleProceedToPayment}
              >
                {isAuthenticated ? 'Proceed to Payment' : 'Sign In & Pay'}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TempleDetailsBooking;