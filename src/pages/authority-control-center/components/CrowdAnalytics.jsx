import React, { useState, useEffect } from 'react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, AreaChart, Area } from 'recharts';
import Icon from '../../../components/AppIcon';

const CrowdAnalytics = ({ temples, selectedTimeRange }) => {
  const [activeChart, setActiveChart] = useState('footfall');
  const [predictionAccuracy, setPredictionAccuracy] = useState(87.5);

  const chartTypes = [
    { id: 'footfall', label: 'Footfall Trends', icon: 'TrendingUp' },
    { id: 'capacity', label: 'Capacity Analysis', icon: 'BarChart3' },
    { id: 'predictions', label: 'AI Predictions', icon: 'Brain' },
    { id: 'comparison', label: 'Temple Comparison', icon: 'GitCompare' }
  ];

  // Generate mock data for charts
  const generateFootfallData = () => {
    const hours = Array.from({ length: 24 }, (_, i) => i);
    return hours?.map(hour => ({
      hour: `${hour?.toString()?.padStart(2, '0')}:00`,
      current: Math.floor(Math.random() * 1000) + 200,
      predicted: Math.floor(Math.random() * 1000) + 150,
      lastWeek: Math.floor(Math.random() * 800) + 100
    }));
  };

  const generateCapacityData = () => {
    return temples?.slice(0, 8)?.map(temple => ({
      name: temple?.name?.split(' ')?.[0],
      current: Math.floor((temple?.currentCapacity / temple?.maxCapacity) * 100),
      optimal: 75,
      maximum: 100
    }));
  };

  const generatePredictionData = () => {
    const nextHours = Array.from({ length: 12 }, (_, i) => i + 1);
    return nextHours?.map(hour => ({
      hour: `+${hour}h`,
      predicted: Math.floor(Math.random() * 800) + 200,
      confidence: Math.floor(Math.random() * 30) + 70,
      historical: Math.floor(Math.random() * 700) + 150
    }));
  };

  const generateComparisonData = () => {
    return temples?.slice(0, 6)?.map(temple => ({
      name: temple?.name?.split(' ')?.[0],
      todayFootfall: temple?.todayFootfall,
      yesterdayFootfall: Math.floor(temple?.todayFootfall * (0.8 + Math.random() * 0.4)),
      weeklyAverage: Math.floor(temple?.todayFootfall * (0.9 + Math.random() * 0.2)),
      capacity: Math.floor((temple?.currentCapacity / temple?.maxCapacity) * 100)
    }));
  };

  const footfallData = generateFootfallData();
  const capacityData = generateCapacityData();
  const predictionData = generatePredictionData();
  const comparisonData = generateComparisonData();

  const pieData = [
    { name: 'Low Crowd', value: temples?.filter(t => t?.crowdLevel === 'low')?.length, color: '#38A169' },
    { name: 'Moderate', value: temples?.filter(t => t?.crowdLevel === 'moderate')?.length, color: '#ED8936' },
    { name: 'High Crowd', value: temples?.filter(t => t?.crowdLevel === 'high')?.length, color: '#E53E3E' }
  ];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-card border border-border rounded-lg p-3 shadow-lg">
          <p className="font-body font-medium text-foreground">{label}</p>
          {payload?.map((entry, index) => (
            <p key={index} className="text-sm" style={{ color: entry?.color }}>
              {entry?.name}: {entry?.value}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-card border border-border rounded-lg h-full flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-heading font-semibold text-lg text-foreground">Crowd Analytics & Predictions</h3>
          <div className="flex items-center space-x-2">
            <div className="flex items-center space-x-1 text-sm text-muted-foreground">
              <Icon name="Brain" size={16} />
              <span>AI Accuracy: {predictionAccuracy}%</span>
            </div>
          </div>
        </div>

        {/* Chart Type Selector */}
        <div className="flex space-x-1 bg-muted rounded-lg p-1">
          {chartTypes?.map((chart) => (
            <button
              key={chart?.id}
              onClick={() => setActiveChart(chart?.id)}
              className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-body transition-hover ${
                activeChart === chart?.id
                  ? 'bg-card text-foreground shadow-soft'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Icon name={chart?.icon} size={14} />
              <span>{chart?.label}</span>
            </button>
          ))}
        </div>
      </div>
      {/* Chart Content */}
      <div className="flex-1 p-4">
        {/* Footfall Trends */}
        {activeChart === 'footfall' && (
          <div className="h-full">
            <div className="mb-4">
              <h4 className="font-body font-semibold text-foreground mb-2">24-Hour Footfall Trends</h4>
              <p className="text-sm text-muted-foreground">Real-time vs predicted vs historical data</p>
            </div>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={footfallData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                  <XAxis 
                    dataKey="hour" 
                    stroke="var(--color-muted-foreground)"
                    fontSize={12}
                  />
                  <YAxis 
                    stroke="var(--color-muted-foreground)"
                    fontSize={12}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Line 
                    type="monotone" 
                    dataKey="current" 
                    stroke="var(--color-primary)" 
                    strokeWidth={2}
                    name="Current"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="predicted" 
                    stroke="var(--color-accent)" 
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    name="Predicted"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="lastWeek" 
                    stroke="var(--color-muted-foreground)" 
                    strokeWidth={1}
                    name="Last Week"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* Capacity Analysis */}
        {activeChart === 'capacity' && (
          <div className="h-full">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-full">
              <div>
                <h4 className="font-body font-semibold text-foreground mb-2">Temple Capacity Utilization</h4>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={capacityData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                      <XAxis 
                        dataKey="name" 
                        stroke="var(--color-muted-foreground)"
                        fontSize={12}
                      />
                      <YAxis 
                        stroke="var(--color-muted-foreground)"
                        fontSize={12}
                      />
                      <Tooltip content={<CustomTooltip />} />
                      <Bar dataKey="current" fill="var(--color-primary)" name="Current %" />
                      <Bar dataKey="optimal" fill="var(--color-success)" name="Optimal %" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div>
                <h4 className="font-body font-semibold text-foreground mb-2">Crowd Distribution</h4>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={pieData}
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
                        dataKey="value"
                        label={({ name, value }) => `${name}: ${value}`}
                      >
                        {pieData?.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry?.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* AI Predictions */}
        {activeChart === 'predictions' && (
          <div className="h-full">
            <div className="mb-4">
              <h4 className="font-body font-semibold text-foreground mb-2">AI-Powered Crowd Predictions</h4>
              <p className="text-sm text-muted-foreground">Next 12 hours forecast with confidence intervals</p>
            </div>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={predictionData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                  <XAxis 
                    dataKey="hour" 
                    stroke="var(--color-muted-foreground)"
                    fontSize={12}
                  />
                  <YAxis 
                    stroke="var(--color-muted-foreground)"
                    fontSize={12}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Area
                    type="monotone"
                    dataKey="predicted"
                    stroke="var(--color-accent)"
                    fill="var(--color-accent)"
                    fillOpacity={0.3}
                    name="Predicted Footfall"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="historical" 
                    stroke="var(--color-muted-foreground)" 
                    strokeWidth={1}
                    strokeDasharray="3 3"
                    name="Historical Average"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Prediction Insights */}
            <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-muted rounded-lg p-3">
                <div className="flex items-center space-x-2 mb-1">
                  <Icon name="TrendingUp" size={16} className="text-success" />
                  <span className="text-sm font-body text-foreground">Peak Expected</span>
                </div>
                <div className="text-lg font-heading font-bold text-foreground">2:30 PM</div>
                <div className="text-xs text-muted-foreground">85% confidence</div>
              </div>

              <div className="bg-muted rounded-lg p-3">
                <div className="flex items-center space-x-2 mb-1">
                  <Icon name="AlertTriangle" size={16} className="text-warning" />
                  <span className="text-sm font-body text-foreground">Capacity Risk</span>
                </div>
                <div className="text-lg font-heading font-bold text-foreground">3 Temples</div>
                <div className="text-xs text-muted-foreground">Next 4 hours</div>
              </div>

              <div className="bg-muted rounded-lg p-3">
                <div className="flex items-center space-x-2 mb-1">
                  <Icon name="Clock" size={16} className="text-primary" />
                  <span className="text-sm font-body text-foreground">Optimal Visit</span>
                </div>
                <div className="text-lg font-heading font-bold text-foreground">6:00 PM</div>
                <div className="text-xs text-muted-foreground">Lowest crowd</div>
              </div>
            </div>
          </div>
        )}

        {/* Temple Comparison */}
        {activeChart === 'comparison' && (
          <div className="h-full">
            <div className="mb-4">
              <h4 className="font-body font-semibold text-foreground mb-2">Multi-Temple Performance Comparison</h4>
              <p className="text-sm text-muted-foreground">Today vs yesterday vs weekly average</p>
            </div>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={comparisonData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                  <XAxis 
                    dataKey="name" 
                    stroke="var(--color-muted-foreground)"
                    fontSize={12}
                  />
                  <YAxis 
                    stroke="var(--color-muted-foreground)"
                    fontSize={12}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="todayFootfall" fill="var(--color-primary)" name="Today" />
                  <Bar dataKey="yesterdayFootfall" fill="var(--color-accent)" name="Yesterday" />
                  <Bar dataKey="weeklyAverage" fill="var(--color-muted-foreground)" name="Weekly Avg" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Performance Metrics */}
            <div className="mt-4 grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-muted rounded-lg p-3 text-center">
                <Icon name="TrendingUp" size={20} className="text-success mx-auto mb-1" />
                <div className="text-sm font-body text-foreground">Growth Rate</div>
                <div className="text-lg font-heading font-bold text-success">+12.5%</div>
              </div>

              <div className="bg-muted rounded-lg p-3 text-center">
                <Icon name="Users" size={20} className="text-primary mx-auto mb-1" />
                <div className="text-sm font-body text-foreground">Avg Footfall</div>
                <div className="text-lg font-heading font-bold text-foreground">2,847</div>
              </div>

              <div className="bg-muted rounded-lg p-3 text-center">
                <Icon name="BarChart3" size={20} className="text-accent mx-auto mb-1" />
                <div className="text-sm font-body text-foreground">Avg Capacity</div>
                <div className="text-lg font-heading font-bold text-foreground">68%</div>
              </div>

              <div className="bg-muted rounded-lg p-3 text-center">
                <Icon name="Clock" size={20} className="text-warning mx-auto mb-1" />
                <div className="text-sm font-body text-foreground">Peak Duration</div>
                <div className="text-lg font-heading font-bold text-foreground">3.2h</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CrowdAnalytics;