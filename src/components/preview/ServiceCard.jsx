import React from 'react';

/**
 * ServiceCard - Modern service card with elegant design and hero image
 */
function ServiceCard({ service, theme }) {
  // Get service icon and gradient colors based on category
  const getServiceVisuals = (category) => {
    switch(category) {
      case 'Hair':
        return { icon: '✂️', gradient: ['#8B5CF6', '#EC4899'] };
      case 'Skincare':
        return { icon: '✨', gradient: ['#10B981', '#3B82F6'] };
      case 'Nails':
        return { icon: '💅', gradient: ['#F59E0B', '#EF4444'] };
      case 'Beauty':
        return { icon: '💄', gradient: ['#EC4899', '#8B5CF6'] };
      default:
        return { icon: '🌟', gradient: ['#6366F1', '#8B5CF6'] };
    }
  };

  const visuals = getServiceVisuals(service.category);

  return (
    <div 
      className="group rounded-2xl overflow-hidden transition-all duration-300 hover:translate-y-[-8px] bg-white"
      style={{ 
        borderColor: theme.colors.border,
        border: `2px solid ${theme.colors.border}`,
        boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
        cursor: 'pointer'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = `0 12px 40px ${theme.colors.primary}20`;
        e.currentTarget.style.borderColor = theme.colors.primary;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.06)';
        e.currentTarget.style.borderColor = theme.colors.border;
      }}
    >
      {/* Hero Image Section */}
      <div 
        className="h-56 relative overflow-hidden"
      >
        {/* Background Image */}
        <img 
          src={service.image} 
          alt={service.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        
        {/* Gradient Overlay */}
        <div 
          className="absolute inset-0"
          style={{ 
            background: `linear-gradient(135deg, ${theme.colors.primary}90, ${theme.colors.accent}70)`
          }}
        />

        {/* Category Badge */}
        <div 
          className="absolute top-4 left-4 px-3 py-1.5 rounded-full text-xs font-bold backdrop-blur-md shadow-lg"
          style={{ 
            backgroundColor: 'rgba(255,255,255,0.95)',
            color: theme.colors.primary,
            fontFamily: theme.typography.bodyFont
          }}
        >
          {service.category}
        </div>

        {/* Duration Badge */}
        <div 
          className="absolute top-4 right-4 px-3 py-1.5 rounded-full text-xs font-medium backdrop-blur-md flex items-center gap-1 shadow-lg"
          style={{ 
            backgroundColor: 'rgba(255,255,255,0.95)',
            color: '#64748b',
            fontFamily: theme.typography.bodyFont
          }}
        >
          <span>🕐</span> {service.duration}
        </div>

        {/* Icon Badge - Bottom Center */}
        <div 
          className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 w-20 h-20 rounded-2xl flex items-center justify-center text-4xl bg-white shadow-2xl transition-transform duration-300 group-hover:scale-110 z-10"
          style={{ 
            border: `3px solid ${theme.colors.primary}`
          }}
        >
          {visuals.icon}
        </div>
      </div>

      {/* Content */}
      <div className="p-6 pt-12">
        <h3 
          className="text-xl font-bold mb-3 leading-snug"
          style={{ 
            fontFamily: theme.typography.headingFont || theme.typography.displayFont,
            color: '#1e293b'
          }}
        >
          {service.name}
        </h3>
        <p 
          className="text-sm mb-6 leading-relaxed"
          style={{ 
            fontFamily: theme.typography.bodyFont,
            color: '#64748b',
            minHeight: '60px'
          }}
        >
          {service.description}
        </p>
        
        {/* Price & Action */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-100">
          <div>
            <div className="text-xs text-slate-500 mb-1" style={{ fontFamily: theme.typography.bodyFont }}>
              Starting at
            </div>
            <div 
              className="text-3xl font-bold"
              style={{ 
                fontFamily: theme.typography.displayFont,
                color: theme.colors.primary 
              }}
            >
              {service.price}
            </div>
          </div>
          <button
            className="px-6 py-3 rounded-xl font-bold transition-all duration-300 hover:scale-105 group-hover:shadow-lg"
            style={{
              background: `linear-gradient(135deg, ${theme.colors.accent}, ${theme.colors.accentDark})`,
              color: '#ffffff',
              fontFamily: theme.typography.bodyFont,
              fontSize: '14px'
            }}
          >
            Book →
          </button>
        </div>
      </div>
    </div>
  );
}

export default ServiceCard;
