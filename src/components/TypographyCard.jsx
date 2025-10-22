import React from 'react'

export default function TypographyCard({ tokenSet }) {
  const typography = tokenSet.typography
  if (!typography) return null

  return (
    <div className="token-card">
      <h3 className="text-base font-semibold mb-4 text-slate-800 dark:text-slate-200">Typography Scale</h3>
      <TypographyPreview typography={typography} />
    </div>
  )
}

function TypographyPreview({ typography }) {
  const fontFamilies = typography.fontFamilies || {}
  
  return (
    <div className="space-y-4">
      {typography.scales.map((s) => {
        const fontFamily = s.family === 'display' 
          ? fontFamilies.display 
          : s.family === 'accent' 
          ? fontFamilies.accent 
          : fontFamilies.body
        const weightName = getWeightName(s.weight)
        const familyName = getFamilyName(s.family, fontFamilies)
        
        return (
          <div key={s.name} className="rounded-xl p-4 bg-gradient-to-br from-slate-50/50 to-transparent dark:from-slate-800/30 dark:to-transparent border border-slate-100 dark:border-slate-800">
            <div 
              style={{ 
                fontSize: `${s.size}px`, 
                fontWeight: s.weight,
                fontFamily: fontFamily
              }} 
              className="leading-tight mb-2"
            >
              Aa — {s.size}px / {s.name}
            </div>
            <div className="text-xs text-slate-600 dark:text-slate-400">
              {familyName} · {weightName} · {s.size}px
            </div>
          </div>
        )
      })}
    </div>
  )
}

function getFamilyName(family, fontFamilies) {
  if (family === 'display') {
    if (fontFamilies.display?.includes('Playfair')) return 'Playfair Display'
    if (fontFamilies.display?.includes('Marcellus')) return 'Marcellus'
    if (fontFamilies.display?.includes('Archivo')) return 'Archivo'
    return 'Display'
  }
  if (family === 'accent') {
    if (fontFamilies.accent?.includes('Playfair')) return 'Playfair Display'
    if (fontFamilies.accent?.includes('Montserrat')) return 'Montserrat'
    return 'Accent'
  }
  if (fontFamilies.body?.includes('Manrope')) return 'Manrope'
  if (fontFamilies.body?.includes('DM Sans')) return 'DM Sans'
  if (fontFamilies.body?.includes('Quicksand')) return 'Quicksand'
  return 'Body'
}

function getWeightName(weight) {
  const map = {
    400: 'Regular',
    500: 'Medium',
    600: 'Semibold',
    700: 'Bold'
  }
  return map[weight] || weight
}
