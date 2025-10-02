import React from 'react';
import Icon from '../../../components/AppIcon';

const QuickStats = ({ stats }) => {
  const statItems = [
    {
      icon: 'MapPin',
      label: 'Temples Found',
      value: stats?.totalTemples,
      color: 'text-primary'
    },
    {
      icon: 'Users',
      label: 'Low Crowd',
      value: stats?.lowCrowdTemples,
      color: 'text-success'
    },
    {
      icon: 'AlertTriangle',
      label: 'Medium Crowd',
      value: stats?.mediumCrowdTemples,
      color: 'text-warning'
    },
    {
      icon: 'AlertCircle',
      label: 'High Crowd',
      value: stats?.highCrowdTemples,
      color: 'text-error'
    }
  ];

  return (
    <div className="bg-card border border-border rounded-lg shadow-soft p-4 mb-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {statItems?.map((item, index) => (
          <div key={index} className="text-center">
            <div className={`inline-flex items-center justify-center w-10 h-10 rounded-full bg-muted mb-2`}>
              <Icon name={item?.icon} size={20} className={item?.color} />
            </div>
            <div className="text-2xl font-bold text-foreground">{item?.value}</div>
            <div className="text-sm text-muted-foreground">{item?.label}</div>
          </div>
        ))}
      </div>
      <div className="mt-4 pt-4 border-t border-border">
        <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
          <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
          <span>Live updates every 3 seconds</span>
        </div>
      </div>
    </div>
  );
};

export default QuickStats;