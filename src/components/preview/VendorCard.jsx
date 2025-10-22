import React from 'react';

/**
 * VendorCard - Modern team member card with professional styling
 */
function VendorCard({ vendor, theme }) {
  return (
    <div 
      className="group rounded-2xl overflow-hidden transition-all duration-300 hover:translate-y-[-8px] bg-white"
      style={{ 
        boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
        border: `2px solid ${theme.colors.border}`,
        cursor: 'pointer'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = `0 12px 40px ${theme.colors.primary}25`;
        e.currentTarget.style.borderColor = theme.colors.accent;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.08)';
        e.currentTarget.style.borderColor = theme.colors.border;
      }}
    >
      {/* Avatar Section */}
      <div 
        className="w-full h-64 flex flex-col items-center justify-center relative overflow-hidden"
        style={{ 
          background: `linear-gradient(135deg, ${theme.colors.primary}, ${theme.colors.accent})`
        }}
      >
        {/* Profile Image */}
        <div className="relative z-10">
          <div 
            className="w-32 h-32 rounded-full overflow-hidden shadow-2xl transition-transform duration-300 group-hover:scale-110 bg-white"
            style={{ 
              border: `4px solid rgba(255,255,255,0.9)`
            }}
          >
            <img 
              src={vendor.image} 
              alt={vendor.name}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        
        {/* Decorative circles */}
        <div className="absolute top-0 right-0 w-24 h-24 rounded-full bg-white opacity-10 blur-xl" />
        <div className="absolute bottom-0 left-0 w-32 h-32 rounded-full bg-white opacity-10 blur-xl" />
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 
          className="text-xl font-bold mb-1 leading-tight"
          style={{ 
            fontFamily: theme.typography.headingFont || theme.typography.displayFont,
            color: '#1e293b'
          }}
        >
          {vendor.name}
        </h3>
        <p 
          className="text-sm font-bold mb-3"
          style={{ 
            fontFamily: theme.typography.bodyFont,
            color: theme.colors.accent 
          }}
        >
          {vendor.role}
        </p>
        <p 
          className="text-xs mb-4 leading-relaxed"
          style={{ 
            fontFamily: theme.typography.bodyFont,
            color: '#64748b',
            minHeight: '40px'
          }}
        >
          {vendor.bio}
        </p>

        {/* Specialty Badge */}
        <div 
          className="inline-flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-bold mb-4"
          style={{ 
            background: `linear-gradient(135deg, ${theme.colors.primary}15, ${theme.colors.accent}10)`,
            color: theme.colors.primary,
            fontFamily: theme.typography.bodyFont
          }}
        >
          <span>⚡</span>
          {vendor.specialty}
        </div>

        {/* Rating */}
        <div 
          className="flex items-center justify-between pt-4 border-t"
          style={{ borderColor: '#e2e8f0' }}
        >
          <div className="flex items-center gap-2">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <span 
                  key={i} 
                  className="text-yellow-400 text-sm"
                  style={{ opacity: i < Math.floor(vendor.rating) ? 1 : 0.3 }}
                >
                  ★
                </span>
              ))}
            </div>
            <span 
              className="text-sm font-bold"
              style={{ 
                fontFamily: theme.typography.bodyFont,
                color: '#1e293b'
              }}
            >
              {vendor.rating}
            </span>
          </div>
          <span 
            className="text-xs"
            style={{ 
              fontFamily: theme.typography.bodyFont,
              color: '#94a3b8'
            }}
          >
            {vendor.reviews} reviews
          </span>
        </div>
      </div>
    </div>
  );
}

export default VendorCard;
