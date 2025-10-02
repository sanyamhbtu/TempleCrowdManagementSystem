import React, { useState, useEffect } from 'react';
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const LiveCrowdMonitor = () => {
  const [currentCapacity, setCurrentCapacity] = useState(1250);
  const [maxCapacity] = useState(2000);
  const [crowdStatus, setCrowdStatus] = useState('normal');
  const [selectedTimeframe, setSelectedTimeframe] = useState('today');

  const hourlyData = [
    { time: '06:00', visitors: 120, predicted: 150 },
    { time: '07:00', visitors: 280, predicted: 300 },
    { time: '08:00', visitors: 450, predicted: 480 },
    { time: '09:00', visitors: 680, predicted: 720 },
    { time: '10:00', visitors: 920, predicted: 950 },
    { time: '11:00', visitors: 1250, predicted: 1300 },
    { time: '12:00', visitors: 1180, predicted: 1200 },
    { time: '13:00', visitors: 980, predicted: 1000 },
    { time: '14:00', visitors: 750, predicted: 800 },
    { time: '15:00', visitors: 650, predicted: 700 },
    { time: '16:00', visitors: 820, predicted: 850 },
    { time: '17:00', visitors: 1100, predicted: 1150 },
    { time: '18:00', visitors: 1350, predicted: 1400 },
    { time: '19:00', visitors: 1180, predicted: 1200 },
    { time: '20:00', visitors: 850, predicted: 900 },
    { time: '21:00', visitors: 420, predicted: 450 }
  ];

  const areaDistribution = [
    { name: 'Main Sanctum', value: 35, count: 438 },
    { name: 'Prayer Hall', value: 25, count: 313 },
    { name: 'Courtyard', value: 20, count: 250 },
    { name: 'Queue Area', value: 15, count: 188 },
    { name: 'Entrance', value: 5, count: 61 }
  ];

  const COLORS = ['#FF6B35', '#F7931E', '#38A169', '#ED8936', '#E53E3E'];

  useEffect(() => {
    const capacityPercentage = (currentCapacity / maxCapacity) * 100;
    if (capacityPercentage >= 85) {
      setCrowdStatus('critical');
    } else if (capacityPercentage >= 65) {
      setCrowdStatus('moderate');
    } else {
      setCrowdStatus('normal');
    }
  }, [currentCapacity, maxCapacity]);

  const getStatusColor = () => {
    switch (crowdStatus) {
      case 'critical': return 'text-error';
      case 'moderate': return 'text-warning';
      default: return 'text-success';
    }
  };

  const getStatusBg = () => {
    switch (crowdStatus) {
      case 'critical': return 'bg-error/10 border-error/20';
      case 'moderate': return 'bg-warning/10 border-warning/20';
      default: return 'bg-success/10 border-success/20';
    }
  };

  return (
    <div className="space-y-6">
      {/* Current Status Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className={`p-6 rounded-lg border-2 ${getStatusBg()}`}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-heading font-semibold text-lg text-foreground">Current Capacity</h3>
            <div className={`w-3 h-3 rounded-full ${crowdStatus === 'critical' ? 'bg-error' : crowdStatus === 'moderate' ? 'bg-warning' : 'bg-success'} animate-pulse`}></div>
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-3xl font-heading font-bold text-foreground">{currentCapacity?.toLocaleString()}</span>
              <span className="text-sm font-caption text-muted-foreground">/ {maxCapacity?.toLocaleString()}</span>
            </div>
            <div className="w-full bg-muted rounded-full h-3">
              <div 
                className={`h-3 rounded-full transition-all duration-500 ${
                  crowdStatus === 'critical' ? 'bg-error' : 
                  crowdStatus === 'moderate' ? 'bg-warning' : 'bg-success'
                }`}
                style={{ width: `${(currentCapacity / maxCapacity) * 100}%` }}
              ></div>
            </div>
            <p className={`text-sm font-caption ${getStatusColor()} capitalize font-medium`}>
              {crowdStatus} Crowd Level
            </p>
          </div>
        </div>

        <div className="p-6 bg-card border border-border rounded-lg">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-heading font-semibold text-lg text-foreground">Peak Time Prediction</h3>
            <Icon name="TrendingUp" size={20} className="text-primary" />
          </div>
          <div className="space-y-2">
            <div className="text-2xl font-heading font-bold text-foreground">18:00 - 19:30</div>
            <p className="text-sm font-caption text-muted-foreground">Expected: 1,400 visitors</p>
            <div className="flex items-center space-x-2">
              <Icon name="AlertTriangle" size={16} className="text-warning" />
              <span className="text-sm font-caption text-warning">High crowd expected</span>
            </div>
          </div>
        </div>

        <div className="p-6 bg-card border border-border rounded-lg">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-heading font-semibold text-lg text-foreground">Today's Footfall</h3>
            <Icon name="Users" size={20} className="text-primary" />
          </div>
          <div className="space-y-2">
            <div className="text-2xl font-heading font-bold text-foreground">8,247</div>
            <p className="text-sm font-caption text-muted-foreground">+12% from yesterday</p>
            <div className="flex items-center space-x-2">
              <Icon name="TrendingUp" size={16} className="text-success" />
              <span className="text-sm font-caption text-success">Above average</span>
            </div>
          </div>
        </div>
      </div>
      {/* Real-time Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Hourly Crowd Chart */}
        <div className="p-6 bg-card border border-border rounded-lg">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-heading font-semibold text-lg text-foreground">Hourly Crowd Analysis</h3>
            <div className="flex items-center space-x-2">
              <Button
                variant={selectedTimeframe === 'today' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setSelectedTimeframe('today')}
              >
                Today
              </Button>
              <Button
                variant={selectedTimeframe === 'week' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setSelectedTimeframe('week')}
              >
                Week
              </Button>
            </div>
          </div>
          <div className="w-full h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={hourlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis 
                  dataKey="time" 
                  stroke="#718096"
                  fontSize={12}
                  fontFamily="Source Sans Pro"
                />
                <YAxis 
                  stroke="#718096"
                  fontSize={12}
                  fontFamily="Source Sans Pro"
                />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: '#FFFFFF',
                    border: '1px solid #E2E8F0',
                    borderRadius: '8px',
                    fontFamily: 'Source Sans Pro'
                  }}
                />
                <Line 
                  type="monotone" 
                  dataKey="visitors" 
                  stroke="#FF6B35" 
                  strokeWidth={3}
                  dot={{ fill: '#FF6B35', strokeWidth: 2, r: 4 }}
                  name="Current Visitors"
                />
                <Line 
                  type="monotone" 
                  dataKey="predicted" 
                  stroke="#F7931E" 
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  dot={{ fill: '#F7931E', strokeWidth: 2, r: 3 }}
                  name="AI Prediction"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Area Distribution */}
        <div className="p-6 bg-card border border-border rounded-lg">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-heading font-semibold text-lg text-foreground">Area-wise Distribution</h3>
            <Button variant="ghost" size="sm" iconName="RefreshCw" iconSize={16}>
              Refresh
            </Button>
          </div>
          <div className="w-full h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={areaDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={120}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {areaDistribution?.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS?.[index % COLORS?.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{
                    backgroundColor: '#FFFFFF',
                    border: '1px solid #E2E8F0',
                    borderRadius: '8px',
                    fontFamily: 'Source Sans Pro'
                  }}
                  formatter={(value, name, props) => [
                    `${props?.payload?.count} visitors (${value}%)`,
                    props?.payload?.name
                  ]}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-1 gap-2 mt-4">
            {areaDistribution?.map((area, index) => (
              <div key={area?.name} className="flex items-center justify-between p-2 bg-muted rounded-md">
                <div className="flex items-center space-x-3">
                  <div 
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: COLORS?.[index % COLORS?.length] }}
                  ></div>
                  <span className="font-body text-sm text-foreground">{area?.name}</span>
                </div>
                <div className="text-right">
                  <div className="font-body font-medium text-sm text-foreground">{area?.count}</div>
                  <div className="font-caption text-xs text-muted-foreground">{area?.value}%</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Alert Controls */}
      <div className="p-6 bg-card border border-border rounded-lg">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-heading font-semibold text-lg text-foreground">Crowd Management Controls</h3>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              iconName="Volume2"
              iconPosition="left"
              iconSize={16}
            >
              Announce
            </Button>
            <Button
              variant="destructive"
              size="sm"
              iconName="AlertTriangle"
              iconPosition="left"
              iconSize={16}
            >
              Emergency Alert
            </Button>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-success/10 border border-success/20 rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="CheckCircle" size={16} className="text-success" />
              <span className="font-body font-medium text-success">Normal Operations</span>
            </div>
            <p className="text-sm font-caption text-muted-foreground">All systems functioning normally</p>
          </div>
          <div className="p-4 bg-warning/10 border border-warning/20 rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="Clock" size={16} className="text-warning" />
              <span className="font-body font-medium text-warning">Queue Management</span>
            </div>
            <p className="text-sm font-caption text-muted-foreground">Average wait time: 15 minutes</p>
          </div>
          <div className="p-4 bg-primary/10 border border-primary/20 rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="Shield" size={16} className="text-primary" />
              <span className="font-body font-medium text-primary">Security Status</span>
            </div>
            <p className="text-sm font-caption text-muted-foreground">12 security personnel active</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveCrowdMonitor;