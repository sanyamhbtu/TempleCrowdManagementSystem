import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CrowdPredictionChart = ({ temple }) => {
  const [chartType, setChartType] = useState('hourly');
  const [selectedDay, setSelectedDay] = useState('today');

  // Mock data for crowd predictions
  const hourlyData = [
    { time: '06:00', current: 15, predicted: 18, capacity: 50 },
    { time: '07:00', current: 28, predicted: 32, capacity: 50 },
    { time: '08:00', current: 35, predicted: 42, capacity: 50 },
    { time: '09:00', current: 42, predicted: 48, capacity: 50 },
    { time: '10:00', current: 38, predicted: 45, capacity: 50 },
    { time: '11:00', current: 25, predicted: 30, capacity: 50 },
    { time: '12:00', current: 20, predicted: 25, capacity: 50 },
    { time: '13:00', current: 18, predicted: 22, capacity: 50 },
    { time: '14:00', current: 22, predicted: 28, capacity: 50 },
    { time: '15:00', current: 30, predicted: 35, capacity: 50 },
    { time: '16:00', current: 35, predicted: 40, capacity: 50 },
    { time: '17:00', current: 45, predicted: 52, capacity: 60 },
    { time: '18:00', current: 52, predicted: 58, capacity: 60 },
    { time: '19:00', current: 48, predicted: 55, capacity: 60 },
    { time: '20:00', current: 40, predicted: 45, capacity: 60 },
    { time: '21:00', current: 28, predicted: 32, capacity: 60 }
  ];

  const weeklyData = [
    { day: 'Mon', visitors: 1200, predicted: 1350, capacity: 1500 },
    { day: 'Tue', visitors: 980, predicted: 1100, capacity: 1500 },
    { day: 'Wed', visitors: 1100, predicted: 1250, capacity: 1500 },
    { day: 'Thu', visitors: 1350, predicted: 1400, capacity: 1500 },
    { day: 'Fri', visitors: 1450, predicted: 1480, capacity: 1500 },
    { day: 'Sat', visitors: 1480, predicted: 1500, capacity: 1500 },
    { day: 'Sun', visitors: 1500, predicted: 1500, capacity: 1500 }
  ];

  const festivalData = [
    { event: 'Janmashtami', date: '26 Aug', predicted: 2500, capacity: 1500, status: 'high' },
    { event: 'Ganesh Chaturthi', date: '19 Sep', predicted: 3000, capacity: 1500, status: 'critical' },
    { event: 'Navratri Day 1', date: '15 Oct', predicted: 2200, capacity: 1500, status: 'high' },
    { event: 'Diwali', date: '12 Nov', predicted: 2800, capacity: 1500, status: 'critical' },
    { event: 'Kartik Purnima', date: '27 Nov', predicted: 1800, capacity: 1500, status: 'medium' }
  ];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-card border border-border rounded-lg shadow-lg p-3">
          <p className="font-medium text-foreground">{`Time: ${label}`}</p>
          {payload?.map((entry, index) => (
            <p key={index} className="text-sm" style={{ color: entry?.color }}>
              {`${entry?.dataKey === 'current' ? 'Current' : entry?.dataKey === 'predicted' ? 'Predicted' : 'Capacity'}: ${entry?.value}`}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  const getCrowdStatus = (current, capacity) => {
    const percentage = (current / capacity) * 100;
    if (percentage >= 90) return { status: 'critical', color: 'text-red-600', bg: 'bg-red-100' };
    if (percentage >= 70) return { status: 'high', color: 'text-orange-600', bg: 'bg-orange-100' };
    if (percentage >= 40) return { status: 'medium', color: 'text-yellow-600', bg: 'bg-yellow-100' };
    return { status: 'low', color: 'text-green-600', bg: 'bg-green-100' };
  };

  return (
    <div className="bg-card rounded-lg shadow-soft p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-heading font-bold text-foreground flex items-center">
          <Icon name="TrendingUp" size={24} className="mr-2 text-primary" />
          Crowd Predictions
        </h2>
        
        <div className="flex items-center space-x-2">
          <Button
            variant={chartType === 'hourly' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setChartType('hourly')}
          >
            Hourly
          </Button>
          <Button
            variant={chartType === 'weekly' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setChartType('weekly')}
          >
            Weekly
          </Button>
          <Button
            variant={chartType === 'festival' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setChartType('festival')}
          >
            Festivals
          </Button>
        </div>
      </div>
      {/* Current Status Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-muted rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Current Crowd</p>
              <p className="text-2xl font-bold text-foreground">{temple?.currentVisitors || 42}</p>
            </div>
            <Icon name="Users" size={24} className="text-primary" />
          </div>
          <div className={`mt-2 px-2 py-1 rounded text-xs font-medium inline-block ${
            getCrowdStatus(42, 50)?.bg
          } ${getCrowdStatus(42, 50)?.color}`}>
            {getCrowdStatus(42, 50)?.status?.toUpperCase()}
          </div>
        </div>

        <div className="bg-muted rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Peak Time Today</p>
              <p className="text-2xl font-bold text-foreground">6:00 PM</p>
            </div>
            <Icon name="Clock" size={24} className="text-warning" />
          </div>
          <p className="text-xs text-muted-foreground mt-2">Expected: 58 visitors</p>
        </div>

        <div className="bg-muted rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Best Time</p>
              <p className="text-2xl font-bold text-foreground">1:00 PM</p>
            </div>
            <Icon name="CheckCircle" size={24} className="text-success" />
          </div>
          <p className="text-xs text-muted-foreground mt-2">Lowest crowd expected</p>
        </div>
      </div>
      {/* Chart Display */}
      <div className="h-80 mb-6">
        {chartType === 'hourly' && (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={hourlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis 
                dataKey="time" 
                stroke="#64748b"
                fontSize={12}
              />
              <YAxis 
                stroke="#64748b"
                fontSize={12}
              />
              <Tooltip content={<CustomTooltip />} />
              <Line 
                type="monotone" 
                dataKey="current" 
                stroke="#ff6b35" 
                strokeWidth={2}
                dot={{ fill: '#ff6b35', strokeWidth: 2, r: 4 }}
                name="Current"
              />
              <Line 
                type="monotone" 
                dataKey="predicted" 
                stroke="#1b365d" 
                strokeWidth={2}
                strokeDasharray="5 5"
                dot={{ fill: '#1b365d', strokeWidth: 2, r: 4 }}
                name="Predicted"
              />
              <Line 
                type="monotone" 
                dataKey="capacity" 
                stroke="#e53e3e" 
                strokeWidth={1}
                strokeDasharray="2 2"
                dot={false}
                name="Capacity"
              />
            </LineChart>
          </ResponsiveContainer>
        )}

        {chartType === 'weekly' && (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis 
                dataKey="day" 
                stroke="#64748b"
                fontSize={12}
              />
              <YAxis 
                stroke="#64748b"
                fontSize={12}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="visitors" fill="#ff6b35" name="Actual" />
              <Bar dataKey="predicted" fill="#1b365d" name="Predicted" />
            </BarChart>
          </ResponsiveContainer>
        )}

        {chartType === 'festival' && (
          <div className="space-y-3">
            <h3 className="text-lg font-heading font-semibold text-foreground mb-4">
              Upcoming Festival Predictions
            </h3>
            {festivalData?.map((festival, index) => (
              <div key={index} className="flex items-center justify-between p-4 border border-border rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className="text-center">
                    <p className="text-sm font-medium text-foreground">{festival?.date}</p>
                    <p className="text-xs text-muted-foreground">2024</p>
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{festival?.event}</p>
                    <p className="text-sm text-muted-foreground">
                      Expected: {festival?.predicted} visitors
                    </p>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                    festival?.status === 'critical' ? 'bg-red-100 text-red-800' :
                    festival?.status === 'high'? 'bg-orange-100 text-orange-800' : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {festival?.status?.toUpperCase()} CROWD
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    {Math.round((festival?.predicted / festival?.capacity) * 100)}% capacity
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      {/* AI Insights */}
      <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <Icon name="Brain" size={20} className="text-primary mt-0.5" />
          <div>
            <h4 className="font-medium text-foreground mb-2">AI Insights</h4>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Best time to visit today: 1:00 PM - 3:00 PM (Low crowd expected)</li>
              <li>• Avoid 6:00 PM - 8:00 PM slot (Peak crowd predicted)</li>
              <li>• Weekend mornings typically have 30% less crowd than evenings</li>
              <li>• Next festival (Ganesh Chaturthi) may cause 200% capacity overflow</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CrowdPredictionChart;