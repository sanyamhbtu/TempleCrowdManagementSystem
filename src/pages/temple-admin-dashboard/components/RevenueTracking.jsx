import React, { useState } from 'react';
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, AreaChart, Area } from 'recharts';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const RevenueTracking = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('today');
  const [selectedMetric, setSelectedMetric] = useState('revenue');

  const dailyRevenue = [
    { time: '06:00', revenue: 6000, donations: 2500, bookings: 120 },
    { time: '08:00', revenue: 14000, donations: 5200, bookings: 280 },
    { time: '10:00', revenue: 22500, donations: 8100, bookings: 450 },
    { time: '12:00', revenue: 34000, donations: 12200, bookings: 680 },
    { time: '14:00', revenue: 46000, donations: 16800, bookings: 920 },
    { time: '16:00', revenue: 62500, donations: 22500, bookings: 1250 },
    { time: '18:00', revenue: 59000, donations: 21200, bookings: 1180 },
    { time: '20:00', revenue: 49000, donations: 17800, bookings: 980 }
  ];

  const weeklyData = [
    { day: 'Mon', revenue: 85000, donations: 32000, bookings: 1700 },
    { day: 'Tue', revenue: 92000, donations: 35000, bookings: 1840 },
    { day: 'Wed', revenue: 78000, donations: 28000, bookings: 1560 },
    { day: 'Thu', revenue: 105000, donations: 42000, bookings: 2100 },
    { day: 'Fri', revenue: 125000, donations: 48000, bookings: 2500 },
    { day: 'Sat', revenue: 165000, donations: 65000, bookings: 3300 },
    { day: 'Sun', revenue: 195000, donations: 78000, bookings: 3900 }
  ];

  const revenueBreakdown = [
    { name: 'Regular Darshan', value: 45, amount: 234500 },
    { name: 'Priority Darshan', value: 25, amount: 130250 },
    { name: 'VIP Darshan', value: 15, amount: 78150 },
    { name: 'Special Events', value: 10, amount: 52100 },
    { name: 'Prasadam Sales', value: 5, amount: 26050 }
  ];

  const COLORS = ['#FF6B35', '#F7931E', '#38A169', '#ED8936', '#E53E3E'];

  const getCurrentData = () => {
    switch (selectedPeriod) {
      case 'week': return weeklyData;
      default: return dailyRevenue;
    }
  };

  const getTotalRevenue = () => {
    const data = getCurrentData();
    return data?.reduce((sum, item) => sum + item?.revenue, 0);
  };

  const getTotalDonations = () => {
    const data = getCurrentData();
    return data?.reduce((sum, item) => sum + item?.donations, 0);
  };

  const getTotalBookings = () => {
    const data = getCurrentData();
    return data?.reduce((sum, item) => sum + item?.bookings, 0);
  };

  return (
    <div className="space-y-6">
      {/* Header Controls */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-heading font-semibold text-xl text-foreground">Revenue Analytics</h2>
          <p className="font-body text-sm text-muted-foreground mt-1">Track temple revenue and donations</p>
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant={selectedPeriod === 'today' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setSelectedPeriod('today')}
          >
            Today
          </Button>
          <Button
            variant={selectedPeriod === 'week' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setSelectedPeriod('week')}
          >
            Week
          </Button>
          <Button
            variant={selectedPeriod === 'month' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setSelectedPeriod('month')}
          >
            Month
          </Button>
          <Button
            variant="outline"
            size="sm"
            iconName="Download"
            iconPosition="left"
            iconSize={16}
          >
            Export
          </Button>
        </div>
      </div>
      {/* Revenue Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="p-6 bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20 rounded-lg">
          <div className="flex items-center justify-between mb-4">
            <div className="p-2 bg-primary/20 rounded-lg">
              <Icon name="IndianRupee" size={20} className="text-primary" />
            </div>
            <div className="text-right">
              <div className="text-xs font-caption text-muted-foreground">+12.5%</div>
              <Icon name="TrendingUp" size={14} className="text-success" />
            </div>
          </div>
          <div className="space-y-1">
            <div className="text-2xl font-heading font-bold text-foreground">
              ₹{getTotalRevenue()?.toLocaleString()}
            </div>
            <div className="text-sm font-body text-muted-foreground">Total Revenue</div>
          </div>
        </div>

        <div className="p-6 bg-gradient-to-br from-success/10 to-success/5 border border-success/20 rounded-lg">
          <div className="flex items-center justify-between mb-4">
            <div className="p-2 bg-success/20 rounded-lg">
              <Icon name="Heart" size={20} className="text-success" />
            </div>
            <div className="text-right">
              <div className="text-xs font-caption text-muted-foreground">+8.3%</div>
              <Icon name="TrendingUp" size={14} className="text-success" />
            </div>
          </div>
          <div className="space-y-1">
            <div className="text-2xl font-heading font-bold text-foreground">
              ₹{getTotalDonations()?.toLocaleString()}
            </div>
            <div className="text-sm font-body text-muted-foreground">Donations</div>
          </div>
        </div>

        <div className="p-6 bg-gradient-to-br from-warning/10 to-warning/5 border border-warning/20 rounded-lg">
          <div className="flex items-center justify-between mb-4">
            <div className="p-2 bg-warning/20 rounded-lg">
              <Icon name="Ticket" size={20} className="text-warning" />
            </div>
            <div className="text-right">
              <div className="text-xs font-caption text-muted-foreground">+15.7%</div>
              <Icon name="TrendingUp" size={14} className="text-success" />
            </div>
          </div>
          <div className="space-y-1">
            <div className="text-2xl font-heading font-bold text-foreground">
              {getTotalBookings()?.toLocaleString()}
            </div>
            <div className="text-sm font-body text-muted-foreground">Total Bookings</div>
          </div>
        </div>

        <div className="p-6 bg-gradient-to-br from-accent/10 to-accent/5 border border-accent/20 rounded-lg">
          <div className="flex items-center justify-between mb-4">
            <div className="p-2 bg-accent/20 rounded-lg">
              <Icon name="Calculator" size={20} className="text-accent" />
            </div>
            <div className="text-right">
              <div className="text-xs font-caption text-muted-foreground">₹{Math.round(getTotalRevenue() / getTotalBookings())}</div>
              <Icon name="Minus" size={14} className="text-muted-foreground" />
            </div>
          </div>
          <div className="space-y-1">
            <div className="text-2xl font-heading font-bold text-foreground">
              ₹{Math.round(getTotalRevenue() / getTotalBookings())}
            </div>
            <div className="text-sm font-body text-muted-foreground">Avg. per Booking</div>
          </div>
        </div>
      </div>
      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Trend Chart */}
        <div className="p-6 bg-card border border-border rounded-lg">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-heading font-semibold text-lg text-foreground">Revenue Trend</h3>
            <div className="flex items-center space-x-2">
              <Button
                variant={selectedMetric === 'revenue' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setSelectedMetric('revenue')}
              >
                Revenue
              </Button>
              <Button
                variant={selectedMetric === 'donations' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setSelectedMetric('donations')}
              >
                Donations
              </Button>
            </div>
          </div>
          <div className="w-full h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={getCurrentData()}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#FF6B35" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#FF6B35" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorDonations" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#38A169" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#38A169" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis 
                  dataKey={selectedPeriod === 'week' ? 'day' : 'time'} 
                  stroke="#718096"
                  fontSize={12}
                  fontFamily="Source Sans Pro"
                />
                <YAxis 
                  stroke="#718096"
                  fontSize={12}
                  fontFamily="Source Sans Pro"
                  tickFormatter={(value) => `₹${(value/1000)}k`}
                />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: '#FFFFFF',
                    border: '1px solid #E2E8F0',
                    borderRadius: '8px',
                    fontFamily: 'Source Sans Pro'
                  }}
                  formatter={(value) => [`₹${value?.toLocaleString()}`, selectedMetric === 'revenue' ? 'Revenue' : 'Donations']}
                />
                <Area
                  type="monotone"
                  dataKey={selectedMetric}
                  stroke={selectedMetric === 'revenue' ? '#FF6B35' : '#38A169'}
                  strokeWidth={3}
                  fillOpacity={1}
                  fill={selectedMetric === 'revenue' ? 'url(#colorRevenue)' : 'url(#colorDonations)'}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Revenue Breakdown */}
        <div className="p-6 bg-card border border-border rounded-lg">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-heading font-semibold text-lg text-foreground">Revenue Breakdown</h3>
            <Button variant="ghost" size="sm" iconName="RefreshCw" iconSize={16}>
              Refresh
            </Button>
          </div>
          <div className="w-full h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={revenueBreakdown}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={120}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {revenueBreakdown?.map((entry, index) => (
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
                    `₹${props?.payload?.amount?.toLocaleString()} (${value}%)`,
                    props?.payload?.name
                  ]}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-1 gap-2 mt-4">
            {revenueBreakdown?.map((item, index) => (
              <div key={item?.name} className="flex items-center justify-between p-3 bg-muted rounded-md">
                <div className="flex items-center space-x-3">
                  <div 
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: COLORS?.[index % COLORS?.length] }}
                  ></div>
                  <span className="font-body text-sm text-foreground">{item?.name}</span>
                </div>
                <div className="text-right">
                  <div className="font-body font-medium text-sm text-foreground">₹{item?.amount?.toLocaleString()}</div>
                  <div className="font-caption text-xs text-muted-foreground">{item?.value}%</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Payment Methods & Transaction Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-6 bg-card border border-border rounded-lg">
          <h3 className="font-heading font-semibold text-lg text-foreground mb-4">Payment Methods</h3>
          <div className="space-y-4">
            {[
              { method: 'UPI', amount: 285000, percentage: 55, icon: 'Smartphone' },
              { method: 'Credit/Debit Card', amount: 155000, percentage: 30, icon: 'CreditCard' },
              { method: 'Net Banking', amount: 52000, percentage: 10, icon: 'Building2' },
              { method: 'Cash', amount: 26000, percentage: 5, icon: 'Banknote' }
            ]?.map((payment) => (
              <div key={payment?.method} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Icon name={payment?.icon} size={16} className="text-primary" />
                  </div>
                  <div>
                    <div className="font-body font-medium text-foreground">{payment?.method}</div>
                    <div className="font-caption text-xs text-muted-foreground">{payment?.percentage}% of total</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-body font-medium text-foreground">₹{payment?.amount?.toLocaleString()}</div>
                  <div className="w-20 bg-border rounded-full h-1 mt-1">
                    <div 
                      className="bg-primary h-1 rounded-full"
                      style={{ width: `${payment?.percentage}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="p-6 bg-card border border-border rounded-lg">
          <h3 className="font-heading font-semibold text-lg text-foreground mb-4">Recent Transactions</h3>
          <div className="space-y-3">
            {[
              { id: 'TXN001', type: 'Darshan Booking', amount: 150, time: '2 mins ago', status: 'completed' },
              { id: 'TXN002', type: 'Donation', amount: 500, time: '5 mins ago', status: 'completed' },
              { id: 'TXN003', type: 'VIP Darshan', amount: 1000, time: '8 mins ago', status: 'completed' },
              { id: 'TXN004', type: 'Prasadam', amount: 75, time: '12 mins ago', status: 'completed' },
              { id: 'TXN005', type: 'Priority Darshan', amount: 300, time: '15 mins ago', status: 'pending' }
            ]?.map((transaction) => (
              <div key={transaction?.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-lg ${
                    transaction?.status === 'completed' ? 'bg-success/10' : 'bg-warning/10'
                  }`}>
                    <Icon 
                      name={transaction?.status === 'completed' ? 'CheckCircle' : 'Clock'} 
                      size={16} 
                      className={transaction?.status === 'completed' ? 'text-success' : 'text-warning'} 
                    />
                  </div>
                  <div>
                    <div className="font-body font-medium text-foreground">{transaction?.type}</div>
                    <div className="font-caption text-xs text-muted-foreground">{transaction?.id} • {transaction?.time}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-body font-medium text-foreground">₹{transaction?.amount}</div>
                  <div className={`font-caption text-xs capitalize ${
                    transaction?.status === 'completed' ? 'text-success' : 'text-warning'
                  }`}>
                    {transaction?.status}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RevenueTracking;