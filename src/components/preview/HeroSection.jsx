import React from 'react';

/**
 * HeroSection - Modern hero banner with gradient background
 */
function HeroSection({ theme, salonInfo }) {
  return (
    <section 
      className="relative px-8 py-24 overflow-hidden"
      style={{ 
        background: `linear-gradient(135deg, ${theme.colors.backgroundAlt} 0%, white 100%)`
      }}
    >
      {/* Decorative elements */}
      <div 
        className="absolute top-0 right-0 w-96 h-96 rounded-full blur-3xl opacity-20"
        style={{ backgroundColor: theme.colors.primary }}
      />
      <div 
        className="absolute bottom-0 left-0 w-80 h-80 rounded-full blur-3xl opacity-15"
        style={{ backgroundColor: theme.colors.accent }}
      />

      <div className="max-w-5xl mx-auto text-center relative z-10">
        {/* Badge */}
        <div 
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
          style={{ 
            backgroundColor: 'rgba(255,255,255,0.9)',
            border: `1px solid ${theme.colors.border}`,
            fontFamily: theme.typography.bodyFont,
            color: theme.colors.primary,
            fontSize: '14px',
            fontWeight: 600,
            boxShadow: '0 2px 10px rgba(0,0,0,0.05)'
          }}
        >
          <span className="text-lg">✨</span>
          <span>Award-Winning Beauty Studio</span>
        </div>

        {/* Headline */}
        <h1 
          className="text-5xl md:text-7xl font-bold mb-6 leading-tight"
          style={{ 
            fontFamily: theme.typography.displayFont,
            background: `linear-gradient(135deg, ${theme.colors.primary}, ${theme.colors.accent})`,
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}
        >
          Elevate Your Beauty
        </h1>

        {/* Subheadline */}
        <p 
          className="text-xl md:text-2xl mb-10 max-w-3xl mx-auto leading-relaxed"
          style={{ 
            fontFamily: theme.typography.bodyFont,
            color: '#64748b'
          }}
        >
          {salonInfo.description}
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
          <button
            className="px-10 py-4 rounded-full font-bold transition-all duration-300 hover:scale-105 hover:shadow-xl min-w-[200px] group"
            style={{
              background: `linear-gradient(135deg, ${theme.colors.primary}, ${theme.colors.primaryDark})`,
              color: '#ffffff',
              fontFamily: theme.typography.bodyFont,
              boxShadow: '0 8px 20px rgba(0,0,0,0.12)'
            }}
          >
            <span className="flex items-center justify-center gap-2">
              Book Appointment
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </span>
          </button>
          <button
            className="px-10 py-4 rounded-full font-bold transition-all duration-300 hover:scale-105 min-w-[200px] bg-white"
            style={{
              color: theme.colors.primary,
              fontFamily: theme.typography.bodyFont,
              border: `2px solid ${theme.colors.primary}`,
              boxShadow: '0 4px 15px rgba(0,0,0,0.05)'
            }}
          >
            View Services
          </button>
        </div>

        {/* Trust Indicators */}
        <div className="flex flex-wrap justify-center gap-12">
          <div className="text-center">
            <div 
              className="text-3xl font-bold mb-1"
              style={{ 
                fontFamily: theme.typography.displayFont,
                color: theme.colors.primary 
              }}
            >
              4.9★
            </div>
            <p className="text-sm text-slate-500" style={{ fontFamily: theme.typography.bodyFont }}>
              Average Rating
            </p>
          </div>
          <div className="text-center">
            <div 
              className="text-3xl font-bold mb-1"
              style={{ 
                fontFamily: theme.typography.displayFont,
                color: theme.colors.primary 
              }}
            >
              1000+
            </div>
            <p className="text-sm text-slate-500" style={{ fontFamily: theme.typography.bodyFont }}>
              Happy Clients
            </p>
          </div>
          <div className="text-center">
            <div 
              className="text-3xl font-bold mb-1"
              style={{ 
                fontFamily: theme.typography.displayFont,
                color: theme.colors.primary 
              }}
            >
              15+
            </div>
            <p className="text-sm text-slate-500" style={{ fontFamily: theme.typography.bodyFont }}>
              Expert Stylists
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
