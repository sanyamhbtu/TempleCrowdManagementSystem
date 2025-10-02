import React, { useState } from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';


const TempleImageGallery = ({ temple }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const images = [
    temple?.mainImage,
    ...temple?.galleryImages
  ];

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images?.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images?.length) % images?.length);
  };

  return (
    <div className="relative bg-card rounded-lg overflow-hidden shadow-soft">
      {/* Main Image Display */}
      <div className="relative h-80 md:h-96 overflow-hidden">
        <Image
          src={images?.[currentImageIndex]}
          alt={`${temple?.name} - Image ${currentImageIndex + 1}`}
          className="w-full h-full object-cover"
        />
        
        {/* Navigation Arrows */}
        {images?.length > 1 && (
          <>
            <button
              onClick={prevImage}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-black bg-opacity-50 text-white rounded-full flex items-center justify-center hover:bg-opacity-70 transition-hover"
              aria-label="Previous image"
            >
              <Icon name="ChevronLeft" size={20} />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-black bg-opacity-50 text-white rounded-full flex items-center justify-center hover:bg-opacity-70 transition-hover"
              aria-label="Next image"
            >
              <Icon name="ChevronRight" size={20} />
            </button>
          </>
        )}

        {/* Crowd Status Overlay */}
        <div className="absolute top-4 left-4">
          <div className={`px-3 py-1 rounded-full text-sm font-medium flex items-center space-x-2 ${
            temple?.crowdStatus === 'low' ? 'bg-green-100 text-green-800' :
            temple?.crowdStatus === 'medium'? 'bg-orange-100 text-orange-800' : 'bg-red-100 text-red-800'
          }`}>
            <div className={`w-2 h-2 rounded-full ${
              temple?.crowdStatus === 'low' ? 'bg-green-500' :
              temple?.crowdStatus === 'medium'? 'bg-orange-500' : 'bg-red-500'
            }`}></div>
            <span className="capitalize">{temple?.crowdStatus} Crowd</span>
          </div>
        </div>

        {/* Live Indicator */}
        <div className="absolute top-4 right-4">
          <div className="bg-red-600 text-white px-2 py-1 rounded text-xs font-medium flex items-center space-x-1">
            <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
            <span>LIVE</span>
          </div>
        </div>
      </div>
      {/* Image Thumbnails */}
      {images?.length > 1 && (
        <div className="p-4 bg-muted">
          <div className="flex space-x-2 overflow-x-auto">
            {images?.map((image, index) => (
              <button
                key={index}
                onClick={() => setCurrentImageIndex(index)}
                className={`flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden border-2 transition-hover ${
                  index === currentImageIndex ? 'border-primary' : 'border-transparent'
                }`}
              >
                <Image
                  src={image}
                  alt={`${temple?.name} thumbnail ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default TempleImageGallery;