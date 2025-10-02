import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const LiveCCTVFeed = ({ temple }) => {
  const [selectedCamera, setSelectedCamera] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const cameraFeeds = [
    {
      id: 1,
      name: 'Main Entrance',
      location: 'Temple Gate',
      status: 'active',
      crowdLevel: 'medium',
      thumbnail: 'https://images.pexels.com/photos/8294654/pexels-photo-8294654.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      id: 2,
      name: 'Darshan Queue',
      location: 'Queue Area',
      status: 'active',
      crowdLevel: 'high',
      thumbnail: 'https://images.pexels.com/photos/7978128/pexels-photo-7978128.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      id: 3,
      name: 'Sanctum Sanctorum',
      location: 'Main Hall',
      status: 'active',
      crowdLevel: 'low',
      thumbnail: 'https://images.pexels.com/photos/8294643/pexels-photo-8294643.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      id: 4,
      name: 'Parking Area',
      location: 'Vehicle Parking',
      status: 'maintenance',
      crowdLevel: 'low',
      thumbnail: 'https://images.pexels.com/photos/8294651/pexels-photo-8294651.jpeg?auto=compress&cs=tinysrgb&w=800'
    }
  ];

  const getCrowdLevelColor = (level) => {
    switch (level) {
      case 'low': return 'text-success bg-success/10';
      case 'medium': return 'text-warning bg-warning/10';
      case 'high': return 'text-error bg-error/10';
      default: return 'text-muted-foreground bg-muted';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'text-success';
      case 'maintenance': return 'text-warning';
      case 'offline': return 'text-error';
      default: return 'text-muted-foreground';
    }
  };

  return (
    <div className="bg-card rounded-lg shadow-soft p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-heading font-bold text-foreground flex items-center">
          <Icon name="Video" size={24} className="mr-2 text-primary" />
          Live CCTV Feed
        </h2>
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
          <span className="text-sm text-muted-foreground">Live</span>
        </div>
      </div>
      {/* Main Feed Display */}
      <div className={`relative bg-black rounded-lg overflow-hidden mb-4 ${
        isFullscreen ? 'fixed inset-0 z-300' : 'aspect-video'
      }`}>
        <div className="w-full h-full bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
          <div className="text-center text-white">
            <Icon name="Video" size={48} className="mx-auto mb-2 opacity-50" />
            <p className="text-lg font-medium">{cameraFeeds?.[selectedCamera]?.name}</p>
            <p className="text-sm opacity-75">{cameraFeeds?.[selectedCamera]?.location}</p>
            <div className="mt-4 text-xs opacity-60">
              Live feed from {temple?.name}
            </div>
          </div>
        </div>

        {/* Feed Controls */}
        <div className="absolute top-4 left-4 flex items-center space-x-2">
          <div className={`px-2 py-1 rounded text-xs font-medium ${
            getCrowdLevelColor(cameraFeeds?.[selectedCamera]?.crowdLevel)
          }`}>
            {cameraFeeds?.[selectedCamera]?.crowdLevel?.toUpperCase()} CROWD
          </div>
          <div className="bg-black bg-opacity-50 text-white px-2 py-1 rounded text-xs">
            {new Date()?.toLocaleTimeString('en-IN')}
          </div>
        </div>

        {/* Fullscreen Toggle */}
        <div className="absolute top-4 right-4">
          <Button
            variant="ghost"
            size="sm"
            iconName={isFullscreen ? "Minimize2" : "Maximize2"}
            onClick={() => setIsFullscreen(!isFullscreen)}
            className="bg-black bg-opacity-50 text-white hover:bg-opacity-70"
          />
        </div>

        {/* Status Indicator */}
        <div className="absolute bottom-4 left-4 flex items-center space-x-2">
          <div className={`w-2 h-2 rounded-full ${
            cameraFeeds?.[selectedCamera]?.status === 'active' ? 'bg-success animate-pulse' : 'bg-warning'
          }`}></div>
          <span className={`text-xs font-medium ${getStatusColor(cameraFeeds?.[selectedCamera]?.status)}`}>
            {cameraFeeds?.[selectedCamera]?.status?.toUpperCase()}
          </span>
        </div>
      </div>
      {/* Camera Selection Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {cameraFeeds?.map((camera, index) => (
          <button
            key={camera?.id}
            onClick={() => setSelectedCamera(index)}
            className={`relative p-2 rounded-lg border transition-hover ${
              selectedCamera === index
                ? 'border-primary bg-primary/5' :'border-border hover:border-primary'
            }`}
          >
            <div className="aspect-video bg-gray-200 rounded overflow-hidden mb-2">
              <div className="w-full h-full bg-gradient-to-br from-gray-300 to-gray-400 flex items-center justify-center">
                <Icon name="Video" size={20} className="text-gray-600" />
              </div>
            </div>
            
            <div className="text-left">
              <p className="text-sm font-medium text-foreground truncate">
                {camera?.name}
              </p>
              <p className="text-xs text-muted-foreground truncate">
                {camera?.location}
              </p>
              
              <div className="flex items-center justify-between mt-1">
                <span className={`text-xs px-1 py-0.5 rounded ${
                  getCrowdLevelColor(camera?.crowdLevel)
                }`}>
                  {camera?.crowdLevel}
                </span>
                <div className={`w-1.5 h-1.5 rounded-full ${
                  camera?.status === 'active' ? 'bg-success' : 'bg-warning'
                }`}></div>
              </div>
            </div>
          </button>
        ))}
      </div>
      {/* Feed Information */}
      <div className="mt-4 p-4 bg-muted rounded-lg">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Icon name="Users" size={16} className="text-primary" />
              <span className="text-muted-foreground">Current Visitors:</span>
              <span className="font-medium text-foreground">
                {temple?.currentVisitors || 'N/A'}
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="Clock" size={16} className="text-primary" />
              <span className="text-muted-foreground">Avg Wait Time:</span>
              <span className="font-medium text-foreground">
                {temple?.avgWaitTime || '15 mins'}
              </span>
            </div>
          </div>
          
          <Button
            variant="outline"
            size="sm"
            iconName="RefreshCw"
            iconPosition="left"
            onClick={() => window.location?.reload()}
          >
            Refresh
          </Button>
        </div>
      </div>
    </div>
  );
};

export default LiveCCTVFeed;