import React from 'react';
import { useTheme } from '../../hooks/useTheme';
import SalonNavbar from './SalonNavbar';
import HeroSection from './HeroSection';
import ServiceCard from './ServiceCard';
import VendorCard from './VendorCard';
import LocationCard from './LocationCard';
import { salonInfo, services, vendors } from '../../data/sampleData';

/**
 * PreviewContainer - Wrapper for all preview components with theme context
 */
function PreviewContainer({ tokens }) {
  const theme = useTheme(tokens);

  return (
    <div className="w-full bg-white overflow-hidden">
      {/* Navbar */}
      <SalonNavbar theme={theme} salonInfo={salonInfo} />

      {/* Hero Section */}
      <HeroSection theme={theme} salonInfo={salonInfo} />

      {/* Services Section */}
      <section className="px-8 py-16 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 
            className="text-4xl font-bold mb-3 text-center"
            style={{ 
              fontFamily: theme.typography.displayFont,
              color: theme.colors.primary 
            }}
          >
            Our Premium Services
          </h2>
          <p className="text-center text-slate-600 mb-12 max-w-2xl mx-auto">
            Indulge in our carefully curated selection of beauty and wellness treatments
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.slice(0, 6).map(service => (
              <ServiceCard key={service.id} service={service} theme={theme} />
            ))}
          </div>
        </div>
      </section>

      {/* Vendors Section */}
      <section 
        className="px-8 py-16"
        style={{ 
          background: `linear-gradient(to bottom, ${theme.colors.backgroundAlt}, white)`
        }}
      >
        <div className="max-w-7xl mx-auto">
          <h2 
            className="text-4xl font-bold mb-3 text-center"
            style={{ 
              fontFamily: theme.typography.displayFont,
              color: theme.colors.primary 
            }}
          >
            Meet Our Expert Team
          </h2>
          <p className="text-center text-slate-600 mb-12 max-w-2xl mx-auto">
            Our talented professionals are dedicated to bringing out your natural beauty
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {vendors.map(vendor => (
              <VendorCard key={vendor.id} vendor={vendor} theme={theme} />
            ))}
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section className="px-8 py-16 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 
            className="text-4xl font-bold mb-3 text-center"
            style={{ 
              fontFamily: theme.typography.displayFont,
              color: theme.colors.primary 
            }}
          >
            Visit Our Studio
          </h2>
          <p className="text-center text-slate-600 mb-12 max-w-2xl mx-auto">
            Experience luxury and relaxation in our beautifully designed space
          </p>
          <LocationCard theme={theme} salonInfo={salonInfo} />
        </div>
      </section>
    </div>
  );
}

export default PreviewContainer;
