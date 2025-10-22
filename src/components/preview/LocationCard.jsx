import React from 'react';

/**
 * LocationCard - Modern location card with map and info
 */
function LocationCard({ theme, salonInfo }) {
  const { address, hours, phone, email } = salonInfo;

  return (
    <div className="max-w-5xl mx-auto">
      <div 
        className="rounded-2xl overflow-hidden bg-white"
        style={{ 
          boxShadow: '0 8px 30px rgba(0,0,0,0.1)',
          border: `2px solid ${theme.colors.border}`
        }}
      >
        <div className="grid md:grid-cols-5 gap-0">
          {/* Map Placeholder */}
          <div 
            className="md:col-span-2 h-80 md:h-auto flex flex-col items-center justify-center relative overflow-hidden"
            style={{ 
              background: `linear-gradient(135deg, ${theme.colors.primary}20, ${theme.colors.accent}15)`
            }}
          >
            <div className="text-center p-8 relative z-10">
              <div 
                className="w-24 h-24 mx-auto rounded-full flex items-center justify-center text-5xl mb-4 bg-white shadow-xl"
                style={{ 
                  color: theme.colors.primary
                }}
              >
                📍
              </div>
              <p 
                className="text-sm font-bold mb-1"
                style={{ 
                  fontFamily: theme.typography.bodyFont,
                  color: '#1e293b'
                }}
              >
                {address.city}, {address.state}
              </p>
              <button
                className="mt-4 px-6 py-2 rounded-full font-semibold text-sm transition-all duration-300 hover:scale-105"
                style={{
                  background: `linear-gradient(135deg, ${theme.colors.primary}, ${theme.colors.primaryDark})`,
                  color: '#ffffff',
                  fontFamily: theme.typography.bodyFont,
                  boxShadow: '0 4px 15px rgba(0,0,0,0.15)'
                }}
              >
                Open Map →
              </button>
            </div>
            {/* Decorative elements */}
            <div className="absolute inset-0 opacity-20">
              <div className="absolute top-0 left-0 w-32 h-32 rounded-full bg-white blur-2xl" />
              <div className="absolute bottom-0 right-0 w-40 h-40 rounded-full bg-white blur-2xl" />
            </div>
          </div>

          {/* Contact Information */}
          <div className="md:col-span-3 p-8 md:p-10">
            <h3 
              className="text-3xl font-bold mb-2"
              style={{ 
                fontFamily: theme.typography.displayFont,
                color: theme.colors.primary 
              }}
            >
              Visit Our Studio
            </h3>
            <p className="text-slate-500 mb-8" style={{ fontFamily: theme.typography.bodyFont }}>
              We'd love to welcome you to our beautiful space
            </p>

            <div className="space-y-6">
              {/* Address */}
              <div className="flex gap-4">
                <div 
                  className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ 
                    background: `linear-gradient(135deg, ${theme.colors.primary}15, ${theme.colors.accent}10)`,
                    color: theme.colors.primary,
                    fontSize: '20px'
                  }}
                >
                  🏢
                </div>
                <div>
                  <h4 
                    className="text-sm font-bold uppercase tracking-wide mb-2"
                    style={{ 
                      fontFamily: theme.typography.bodyFont,
                      color: theme.colors.primary 
                    }}
                  >
                    Address
                  </h4>
                  <p 
                    className="text-slate-700 leading-relaxed"
                    style={{ 
                      fontFamily: theme.typography.bodyFont
                    }}
                  >
                    {address.street}<br />
                    {address.city}, {address.state} {address.zip}
                  </p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex gap-4">
                <div 
                  className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ 
                    background: `linear-gradient(135deg, ${theme.colors.primary}15, ${theme.colors.accent}10)`,
                    color: theme.colors.primary,
                    fontSize: '20px'
                  }}
                >
                  🕐
                </div>
                <div className="flex-1">
                  <h4 
                    className="text-sm font-bold uppercase tracking-wide mb-2"
                    style={{ 
                      fontFamily: theme.typography.bodyFont,
                      color: theme.colors.primary 
                    }}
                  >
                    Opening Hours
                  </h4>
                  <div 
                    className="space-y-1.5 text-slate-700"
                    style={{ 
                      fontFamily: theme.typography.bodyFont
                    }}
                  >
                    <div className="flex justify-between">
                      <span className="font-medium">Monday - Friday</span>
                      <span className="text-slate-600">{hours.weekday}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-medium">Saturday</span>
                      <span className="text-slate-600">{hours.saturday}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-medium">Sunday</span>
                      <span className="text-slate-600">{hours.sunday}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact */}
              <div className="flex gap-4">
                <div 
                  className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ 
                    background: `linear-gradient(135deg, ${theme.colors.primary}15, ${theme.colors.accent}10)`,
                    color: theme.colors.primary,
                    fontSize: '20px'
                  }}
                >
                  📞
                </div>
                <div>
                  <h4 
                    className="text-sm font-bold uppercase tracking-wide mb-2"
                    style={{ 
                      fontFamily: theme.typography.bodyFont,
                      color: theme.colors.primary 
                    }}
                  >
                    Contact Us
                  </h4>
                  <div 
                    className="space-y-1 text-slate-700"
                    style={{ 
                      fontFamily: theme.typography.bodyFont
                    }}
                  >
                    <p className="flex items-center gap-2">
                      <span className="font-semibold">Phone:</span> {phone}
                    </p>
                    <p className="flex items-center gap-2">
                      <span className="font-semibold">Email:</span> {email}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 mt-8">
              <button
                className="flex-1 px-6 py-3.5 rounded-xl font-bold transition-all duration-300 hover:scale-105"
                style={{
                  background: `linear-gradient(135deg, ${theme.colors.accent}, ${theme.colors.accentDark})`,
                  color: '#ffffff',
                  fontFamily: theme.typography.bodyFont,
                  boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
                }}
              >
                Get Directions
              </button>
              <button
                className="px-6 py-3.5 rounded-xl font-bold transition-all duration-300 hover:scale-105 bg-white"
                style={{
                  color: theme.colors.primary,
                  fontFamily: theme.typography.bodyFont,
                  border: `2px solid ${theme.colors.primary}`
                }}
              >
                Call Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LocationCard;
