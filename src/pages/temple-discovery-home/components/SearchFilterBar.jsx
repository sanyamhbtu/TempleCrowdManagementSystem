import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const SearchFilterBar = ({ onFiltersChange, onViewToggle, currentView }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedDeity, setSelectedDeity] = useState('');
  const [selectedFestival, setSelectedFestival] = useState('');
  const [distanceRadius, setDistanceRadius] = useState('10');
  const [crowdFilter, setCrowdFilter] = useState('');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const cities = [
    { value: '', label: 'All Cities' },
    { value: 'mumbai', label: 'Mumbai' },
    { value: 'pune', label: 'Pune' },
    { value: 'ahmedabad', label: 'Ahmedabad' },
    { value: 'surat', label: 'Surat' },
    { value: 'nashik', label: 'Nashik' },
    { value: 'rajkot', label: 'Rajkot' },
    { value: 'vadodara', label: 'Vadodara' },
    { value: 'aurangabad', label: 'Aurangabad' }
  ];

  const deities = [
    { value: '', label: 'All Deities' },
    { value: 'ganesha', label: 'Lord Ganesha' },
    { value: 'shiva', label: 'Lord Shiva' },
    { value: 'vishnu', label: 'Lord Vishnu' },
    { value: 'krishna', label: 'Lord Krishna' },
    { value: 'hanuman', label: 'Lord Hanuman' },
    { value: 'durga', label: 'Goddess Durga' },
    { value: 'lakshmi', label: 'Goddess Lakshmi' },
    { value: 'saraswati', label: 'Goddess Saraswati' }
  ];

  const festivals = [
    { value: '', label: 'All Festivals' },
    { value: 'ganesh-chaturthi', label: 'Ganesh Chaturthi' },
    { value: 'navratri', label: 'Navratri' },
    { value: 'diwali', label: 'Diwali' },
    { value: 'holi', label: 'Holi' },
    { value: 'janmashtami', label: 'Janmashtami' },
    { value: 'maha-shivratri', label: 'Maha Shivratri' },
    { value: 'ram-navami', label: 'Ram Navami' },
    { value: 'karva-chauth', label: 'Karva Chauth' }
  ];

  const distanceOptions = [
    { value: '5', label: 'Within 5 km' },
    { value: '10', label: 'Within 10 km' },
    { value: '25', label: 'Within 25 km' },
    { value: '50', label: 'Within 50 km' },
    { value: '100', label: 'Within 100 km' }
  ];

  const crowdOptions = [
    { value: '', label: 'All Crowd Levels' },
    { value: 'low', label: 'Low Crowd (Green)' },
    { value: 'medium', label: 'Medium Crowd (Orange)' },
    { value: 'high', label: 'High Crowd (Red)' }
  ];

  useEffect(() => {
    const filters = {
      search: searchQuery,
      city: selectedCity,
      deity: selectedDeity,
      festival: selectedFestival,
      distance: distanceRadius,
      crowd: crowdFilter
    };
    onFiltersChange(filters);
  }, [searchQuery, selectedCity, selectedDeity, selectedFestival, distanceRadius, crowdFilter, onFiltersChange]);

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedCity('');
    setSelectedDeity('');
    setSelectedFestival('');
    setDistanceRadius('10');
    setCrowdFilter('');
  };

  return (
    <div className="bg-card border-b border-border shadow-soft">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        {/* Main Search Bar */}
        <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between mb-4">
          <div className="flex-1 max-w-md">
            <div className="relative">
              <Input
                type="search"
                placeholder="Search temples by name or location..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e?.target?.value)}
                className="pl-10"
              />
              <Icon 
                name="Search" 
                size={20} 
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" 
              />
            </div>
          </div>

          {/* View Toggle & Filter Button */}
          <div className="flex items-center gap-2">
            <div className="flex bg-muted rounded-lg p-1">
              <Button
                variant={currentView === 'map' ? 'default' : 'ghost'}
                size="sm"
                iconName="Map"
                iconPosition="left"
                iconSize={16}
                onClick={() => onViewToggle('map')}
                className="rounded-md"
              >
                Map
              </Button>
              <Button
                variant={currentView === 'list' ? 'default' : 'ghost'}
                size="sm"
                iconName="List"
                iconPosition="left"
                iconSize={16}
                onClick={() => onViewToggle('list')}
                className="rounded-md"
              >
                List
              </Button>
            </div>

            <Button
              variant="outline"
              size="sm"
              iconName="Filter"
              iconPosition="left"
              iconSize={16}
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className="lg:hidden"
            >
              Filters
            </Button>
          </div>
        </div>

        {/* Desktop Filters */}
        <div className="hidden lg:grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          <Select
            placeholder="Select City"
            options={cities}
            value={selectedCity}
            onChange={setSelectedCity}
          />
          <Select
            placeholder="Select Deity"
            options={deities}
            value={selectedDeity}
            onChange={setSelectedDeity}
          />
          <Select
            placeholder="Select Festival"
            options={festivals}
            value={selectedFestival}
            onChange={setSelectedFestival}
          />
          <Select
            placeholder="Distance"
            options={distanceOptions}
            value={distanceRadius}
            onChange={setDistanceRadius}
          />
          <Select
            placeholder="Crowd Level"
            options={crowdOptions}
            value={crowdFilter}
            onChange={setCrowdFilter}
          />
          <Button
            variant="outline"
            size="sm"
            iconName="X"
            iconPosition="left"
            iconSize={16}
            onClick={handleClearFilters}
            className="w-full"
          >
            Clear
          </Button>
        </div>

        {/* Mobile Filters Dropdown */}
        {isFilterOpen && (
          <div className="lg:hidden mt-4 p-4 bg-muted rounded-lg space-y-4">
            <Select
              label="City"
              options={cities}
              value={selectedCity}
              onChange={setSelectedCity}
            />
            <Select
              label="Deity"
              options={deities}
              value={selectedDeity}
              onChange={setSelectedDeity}
            />
            <Select
              label="Festival"
              options={festivals}
              value={selectedFestival}
              onChange={setSelectedFestival}
            />
            <Select
              label="Distance"
              options={distanceOptions}
              value={distanceRadius}
              onChange={setDistanceRadius}
            />
            <Select
              label="Crowd Level"
              options={crowdOptions}
              value={crowdFilter}
              onChange={setCrowdFilter}
            />
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                iconName="X"
                iconPosition="left"
                iconSize={16}
                onClick={handleClearFilters}
                fullWidth
              >
                Clear Filters
              </Button>
              <Button
                variant="default"
                size="sm"
                onClick={() => setIsFilterOpen(false)}
                fullWidth
              >
                Apply Filters
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchFilterBar;