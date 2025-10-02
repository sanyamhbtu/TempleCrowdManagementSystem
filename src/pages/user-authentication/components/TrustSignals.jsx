import React from 'react';
import Icon from '../../../components/AppIcon';

const TrustSignals = () => {
  const trustBadges = [
    {
      icon: 'Shield',
      title: 'Government Certified',
      description: 'Approved by Ministry of Tourism'
    },
    {
      icon: 'Lock',
      title: 'Secure Payments',
      description: 'SSL encrypted transactions'
    },
    {
      icon: 'Users',
      title: '10L+ Devotees',
      description: 'Trusted by millions'
    },
    {
      icon: 'Award',
      title: 'Temple Verified',
      description: 'Authentic temple partnerships'
    }
  ];

  return (
    <div className="bg-muted/30 rounded-lg p-6 border border-border">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-foreground font-heading mb-2">
          Trusted by Devotees Nationwide
        </h3>
        <p className="text-sm text-muted-foreground font-body">
          Your spiritual journey is secure with us
        </p>
      </div>
      <div className="grid grid-cols-2 gap-4">
        {trustBadges?.map((badge, index) => (
          <div key={index} className="text-center">
            <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-2">
              <Icon name={badge?.icon} size={16} color="var(--color-primary)" />
            </div>
            <h4 className="text-xs font-semibold text-foreground font-heading mb-1">
              {badge?.title}
            </h4>
            <p className="text-xs text-muted-foreground font-caption">
              {badge?.description}
            </p>
          </div>
        ))}
      </div>
      <div className="mt-4 pt-4 border-t border-border">
        <div className="flex items-center justify-center space-x-4">
          <div className="flex items-center space-x-1">
            <Icon name="Star" size={14} color="var(--color-warning)" />
            <span className="text-xs font-semibold text-foreground font-caption">4.8/5</span>
          </div>
          <div className="w-1 h-1 bg-border rounded-full"></div>
          <span className="text-xs text-muted-foreground font-caption">50K+ Reviews</span>
        </div>
      </div>
    </div>
  );
};

export default TrustSignals;