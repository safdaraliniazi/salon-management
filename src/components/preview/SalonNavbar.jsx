import React from 'react';

/**
 * SalonNavbar - Themed navigation bar component with modern design
 */
function SalonNavbar({ theme, salonInfo }) {
  const navItems = ['Services', 'Team', 'Gallery', 'Contact'];

  return (
    <nav 
      className="px-8 py-5 transition-colors duration-300 backdrop-blur-sm sticky top-0 z-50"
      style={{ 
        background: `linear-gradient(135deg, ${theme.colors.primary}, ${theme.colors.primaryDark})`,
        boxShadow: '0 4px 20px rgba(0,0,0,0.08)'
      }}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo/Brand */}
        <div className="flex items-center gap-3">
          <div 
            className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg"
            style={{ 
              backgroundColor: 'rgba(255,255,255,0.2)',
              color: '#ffffff',
              fontFamily: theme.typography.displayFont
            }}
          >
            L
          </div>
          <div>
            <h1 
              className="text-2xl font-bold transition-colors duration-300 leading-tight"
              style={{ 
                fontFamily: theme.typography.displayFont,
                color: '#ffffff'
              }}
            >
              {salonInfo.name}
            </h1>
            <p 
              className="text-xs transition-colors duration-300 leading-tight"
              style={{ 
                fontFamily: theme.typography.bodyFont,
                color: 'rgba(255, 255, 255, 0.85)'
              }}
            >
              {salonInfo.tagline}
            </p>
          </div>
        </div>

        {/* Navigation Items */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map(item => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-sm font-medium transition-all duration-200 hover:translate-y-[-2px]"
              style={{ 
                fontFamily: theme.typography.bodyFont,
                color: 'rgba(255, 255, 255, 0.95)'
              }}
            >
              {item}
            </a>
          ))}
          <button
            className="px-7 py-2.5 rounded-full font-semibold transition-all duration-200 hover:scale-105 hover:shadow-lg"
            style={{
              background: `linear-gradient(135deg, ${theme.colors.accent}, ${theme.colors.accentDark})`,
              color: '#ffffff',
              fontFamily: theme.typography.bodyFont,
              boxShadow: '0 4px 15px rgba(0,0,0,0.15)'
            }}
          >
            Book Now
          </button>
        </div>
      </div>
    </nav>
  );
}

export default SalonNavbar;
