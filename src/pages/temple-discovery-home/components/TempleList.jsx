import React from 'react';
import TempleCard from './TempleCard';

const TempleList = ({ temples, loading }) => {
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(6)]?.map((_, index) => (
          <div key={index} className="bg-card border border-border rounded-lg shadow-soft overflow-hidden animate-pulse">
            <div className="h-48 bg-muted"></div>
            <div className="p-4 space-y-3">
              <div className="h-4 bg-muted rounded w-3/4"></div>
              <div className="h-3 bg-muted rounded w-1/2"></div>
              <div className="h-3 bg-muted rounded w-2/3"></div>
              <div className="flex gap-2">
                <div className="h-6 bg-muted rounded flex-1"></div>
                <div className="h-6 bg-muted rounded w-10"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (temples?.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
          <svg className="w-8 h-8 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 8h5" />
          </svg>
        </div>
        <h3 className="font-heading font-semibold text-lg text-foreground mb-2">No Temples Found</h3>
        <p className="text-muted-foreground text-sm max-w-md">
          We couldn't find any temples matching your search criteria. Try adjusting your filters or search in a different location.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Results Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-heading font-semibold text-xl text-foreground">
            {temples?.length} Temple{temples?.length !== 1 ? 's' : ''} Found
          </h2>
          <p className="text-muted-foreground text-sm mt-1">
            Showing temples with real-time crowd status
          </p>
        </div>
        
        {/* Sort Options */}
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">Sort by:</span>
          <select className="bg-card border border-border rounded-md px-3 py-1 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary">
            <option value="distance">Distance</option>
            <option value="crowd">Crowd Level</option>
            <option value="rating">Rating</option>
            <option value="availability">Availability</option>
          </select>
        </div>
      </div>
      {/* Temple Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {temples?.map((temple) => (
          <TempleCard key={temple?.id} temple={temple} />
        ))}
      </div>
      {/* Load More Button */}
      {temples?.length >= 9 && (
        <div className="flex justify-center pt-6">
          <button className="bg-primary text-primary-foreground px-6 py-2 rounded-lg font-medium hover:bg-primary/90 transition-colors">
            Load More Temples
          </button>
        </div>
      )}
    </div>
  );
};

export default TempleList;