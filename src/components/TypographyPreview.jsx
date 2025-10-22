import React from 'react'

export default function TypographyPreview({ typography }) {
  const fontFamilies = typography.fontFamilies || {}
  
  return (
    <div>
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
                  fontFamily: fontFamily,
                  lineHeight: s.lineHeight || 1.5,
                  letterSpacing: s.letterSpacing || '0'
                }} 
                className="mb-2"
              >
                Aa — {s.size}px / {s.name}
              </div>
              <div className="text-xs text-slate-600 dark:text-slate-400">
                {familyName} · {weightName} · {s.size}px
                {s.lineHeight && <span className="ml-2">LH: {s.lineHeight}</span>}
                {s.letterSpacing && <span className="ml-2">LS: {s.letterSpacing}</span>}
                {s.var && <span className="ml-2 font-mono text-slate-500">({s.var})</span>}
              </div>
            </div>
          )
        })}
      </div>

      {typography.weights && typography.weights.length > 0 && (
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <h4 className="text-sm font-semibold mb-3 text-slate-700 dark:text-slate-300">Font Weights</h4>
          <div className="space-y-2">
            {typography.weights.map((w) => (
              <div 
                key={w.name} 
                style={{ 
                  fontWeight: w.value,
                  fontFamily: w.family === 'display' ? fontFamilies.display : w.family === 'body' ? fontFamilies.body : fontFamilies.body
                }}
                className="text-base"
              >
                {w.family === 'display' ? 'Archivo' : w.family === 'body' ? 'Quicksand' : 'Mixed'} — {w.name} ({w.value})
              </div>
            ))}
          </div>
        </div>
      )}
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
