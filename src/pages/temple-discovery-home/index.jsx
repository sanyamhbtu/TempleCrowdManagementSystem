import React, { useState, useEffect, useCallback } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import SearchFilterBar from './components/SearchFilterBar';
import TempleMap from './components/TempleMap';
import TempleList from './components/TempleList';
import QuickStats from './components/QuickStats';

const TempleDiscoveryHome = () => {
  const [currentView, setCurrentView] = useState('list');
  const [temples, setTemples] = useState([]);
  const [filteredTemples, setFilteredTemples] = useState([]);
  const [selectedTemple, setSelectedTemple] = useState(null);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    search: '',
    city: '',
    deity: '',
    festival: '',
    distance: '10',
    crowd: ''
  });

  // Mock temple data
  const mockTemples = [
    {
      id: 1,
      name: "Siddhivinayak Temple",
      location: "Prabhadevi, Mumbai",
      deity: "Lord Ganesha",
      image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=400&h=300&fit=crop",
      crowdStatus: "medium",
      distance: 2.5,
      rating: 4.8,
      reviews: 12450,
      activeFestival: "Ganesh Chaturthi",
      availableSlots: ["09:00 AM", "11:30 AM", "02:00 PM", "04:30 PM", "07:00 PM"],
      lastUpdated: "2 min ago",
      amenities: {
        parking: true,
        prasadam: true,
        wheelchair: true
      },
      coordinates: { lat: 19.0176, lng: 72.8562 }
    },
    {
      id: 2,
      name: "Mahalaxmi Temple",
      location: "Mahalaxmi, Mumbai",
      deity: "Goddess Lakshmi",
      image: "https://images.pexels.com/photos/8078438/pexels-photo-8078438.jpeg?w=400&h=300&fit=crop",
      crowdStatus: "low",
      distance: 3.2,
      rating: 4.6,
      reviews: 8920,
      activeFestival: null,
      availableSlots: ["08:00 AM", "10:00 AM", "12:00 PM", "03:00 PM", "05:00 PM", "07:30 PM"],
      lastUpdated: "1 min ago",
      amenities: {
        parking: true,
        prasadam: true,
        wheelchair: false
      },
      coordinates: { lat: 18.9822, lng: 72.8089 }
    },
    {
      id: 3,
      name: "Mumbadevi Temple",
      location: "Fort, Mumbai",
      deity: "Goddess Mumbadevi",
      image: "https://images.pixabay.com/photo/2019/03/09/17/30/temple-4044052_1280.jpg?w=400&h=300&fit=crop",
      crowdStatus: "high",
      distance: 5.1,
      rating: 4.4,
      reviews: 6780,
      activeFestival: "Navratri",
      availableSlots: ["06:00 AM", "08:30 AM"],
      lastUpdated: "30 sec ago",
      amenities: {
        parking: false,
        prasadam: true,
        wheelchair: false
      },
      coordinates: { lat: 18.9467, lng: 72.8342 }
    },
    {
      id: 4,
      name: "Babulnath Temple",
      location: "Malabar Hill, Mumbai",
      deity: "Lord Shiva",
      image: "https://images.unsplash.com/photo-1605379399642-870262d3d051?w=400&h=300&fit=crop",
      crowdStatus: "low",
      distance: 4.8,
      rating: 4.7,
      reviews: 5420,
      activeFestival: null,
      availableSlots: ["05:30 AM", "07:00 AM", "09:00 AM", "11:00 AM", "01:00 PM", "04:00 PM", "06:30 PM"],
      lastUpdated: "45 sec ago",
      amenities: {
        parking: true,
        prasadam: true,
        wheelchair: true
      },
      coordinates: { lat: 18.9647, lng: 72.8081 }
    },
    {
      id: 5,
      name: "Hanuman Temple",
      location: "Dadar, Mumbai",
      deity: "Lord Hanuman",
      image: "https://images.pexels.com/photos/9373065/pexels-photo-9373065.jpeg?w=400&h=300&fit=crop",
      crowdStatus: "medium",
      distance: 6.3,
      rating: 4.5,
      reviews: 9870,
      activeFestival: null,
      availableSlots: ["06:00 AM", "08:00 AM", "10:00 AM", "03:00 PM", "05:30 PM"],
      lastUpdated: "1 min ago",
      amenities: {
        parking: true,
        prasadam: true,
        wheelchair: false
      },
      coordinates: { lat: 19.0178, lng: 72.8478 }
    },
    {
      id: 6,
      name: "Walkeshwar Temple",
      location: "Malabar Hill, Mumbai",
      deity: "Lord Shiva",
      image: "https://images.pixabay.com/photo/2020/07/12/16/40/temple-5396905_1280.jpg?w=400&h=300&fit=crop",
      crowdStatus: "low",
      distance: 7.2,
      rating: 4.3,
      reviews: 3450,
      activeFestival: null,
      availableSlots: ["05:00 AM", "07:30 AM", "09:30 AM", "12:00 PM", "02:30 PM", "05:00 PM", "07:00 PM"],
      lastUpdated: "2 min ago",
      amenities: {
        parking: false,
        prasadam: true,
        wheelchair: false
      },
      coordinates: { lat: 18.9462, lng: 72.7937 }
    }
  ];

  // Initialize temples data
  useEffect(() => {
    const timer = setTimeout(() => {
      setTemples(mockTemples);
      setFilteredTemples(mockTemples);
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  // Filter temples based on search criteria
  const applyFilters = useCallback((temples, filters) => {
    return temples?.filter(temple => {
      // Search filter
      if (filters?.search && !temple?.name?.toLowerCase()?.includes(filters?.search?.toLowerCase()) &&
          !temple?.location?.toLowerCase()?.includes(filters?.search?.toLowerCase())) {
        return false;
      }

      // City filter
      if (filters?.city && !temple?.location?.toLowerCase()?.includes(filters?.city?.toLowerCase())) {
        return false;
      }

      // Deity filter
      if (filters?.deity && !temple?.deity?.toLowerCase()?.includes(filters?.deity?.toLowerCase())) {
        return false;
      }

      // Festival filter
      if (filters?.festival && (!temple?.activeFestival || 
          !temple?.activeFestival?.toLowerCase()?.includes(filters?.festival?.toLowerCase()))) {
        return false;
      }

      // Distance filter
      if (filters?.distance && temple?.distance > parseInt(filters?.distance)) {
        return false;
      }

      // Crowd filter
      if (filters?.crowd && temple?.crowdStatus !== filters?.crowd) {
        return false;
      }

      return true;
    });
  }, []);

  // Handle filter changes
  const handleFiltersChange = useCallback((newFilters) => {
    setFilters(newFilters);
    const filtered = applyFilters(temples, newFilters);
    setFilteredTemples(filtered);
  }, [temples, applyFilters]);

  // Handle view toggle
  const handleViewToggle = (view) => {
    setCurrentView(view);
  };

  // Handle temple selection from map
  const handleTempleSelect = (temple) => {
    setSelectedTemple(temple);
  };

  // Calculate stats
  const stats = {
    totalTemples: filteredTemples?.length,
    lowCrowdTemples: filteredTemples?.filter(t => t?.crowdStatus === 'low')?.length,
    mediumCrowdTemples: filteredTemples?.filter(t => t?.crowdStatus === 'medium')?.length,
    highCrowdTemples: filteredTemples?.filter(t => t?.crowdStatus === 'high')?.length
  };

  // Real-time updates simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setTemples(prevTemples => 
        prevTemples?.map(temple => ({
          ...temple,
          lastUpdated: Math.random() > 0.7 ? 'Just now' : temple?.lastUpdated,
          crowdStatus: Math.random() > 0.9 ? 
            ['low', 'medium', 'high']?.[Math.floor(Math.random() * 3)] : 
            temple?.crowdStatus
        }))
      );
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <Helmet>
        <title>Discover Temples - Temple Crowd Manager</title>
        <meta name="description" content="Find temples near you with real-time crowd status and book darshan slots instantly. Avoid crowds and plan your temple visits efficiently." />
        <meta name="keywords" content="temple discovery, darshan booking, crowd status, temple finder, religious places" />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        
        {/* Search and Filter Bar */}
        <SearchFilterBar
          onFiltersChange={handleFiltersChange}
          onViewToggle={handleViewToggle}
          currentView={currentView}
        />

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          {/* Quick Stats */}
          <QuickStats stats={stats} />

          {/* Content Area */}
          <div className="bg-card border border-border rounded-lg shadow-soft overflow-hidden">
            {currentView === 'map' ? (
              <div className="h-[600px] lg:h-[700px]">
                <TempleMap
                  temples={filteredTemples}
                  onTempleSelect={handleTempleSelect}
                  selectedTemple={selectedTemple}
                />
              </div>
            ) : (
              <div className="p-6">
                <TempleList temples={filteredTemples} loading={loading} />
              </div>
            )}
          </div>

          {/* Additional Information */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-card border border-border rounded-lg shadow-soft p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center">
                  <div className="w-3 h-3 bg-success rounded-full animate-pulse"></div>
                </div>
                <h3 className="font-heading font-semibold text-foreground">Real-time Updates</h3>
              </div>
              <p className="text-muted-foreground text-sm">
                Get live crowd status updates every 3 seconds to plan your temple visit perfectly.
              </p>
            </div>

            <div className="bg-card border border-border rounded-lg shadow-soft p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="font-heading font-semibold text-foreground">Easy Booking</h3>
              </div>
              <p className="text-muted-foreground text-sm">
                Book darshan slots instantly with our one-person-one-token policy and secure payments.
              </p>
            </div>

            <div className="bg-card border border-border rounded-lg shadow-soft p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-error/10 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-error" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                  </svg>
                </div>
                <h3 className="font-heading font-semibold text-foreground">Emergency SOS</h3>
              </div>
              <p className="text-muted-foreground text-sm">
                One-tap emergency button connects you instantly with temple authorities and local help.
              </p>
            </div>
          </div>
        </main>
      </div>
    </>
  );
};

export default TempleDiscoveryHome;