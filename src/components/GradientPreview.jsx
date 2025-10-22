import React from 'react'

export default function GradientPreview({ gradients, onCopy }) {
  if (!gradients || gradients.length === 0) return null
  
  async function handleCopy(value) {
    try {
      await navigator.clipboard.writeText(value)
      onCopy?.(value)
    } catch (e) {
      console.error('copy failed', e)
    }
  }
  
  return (
    <div>
      <div className="grid grid-cols-1 gap-3">
        {gradients.map((g) => (
          <button
            key={g.name}
            onClick={() => handleCopy(g.value)}
            className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 text-left transition-transform hover:scale-[1.02] cursor-pointer"
          >
            <div 
              style={{ background: g.value }} 
              className="h-20 flex items-center justify-center"
            >
              <div className="bg-black/20 backdrop-blur-sm px-4 py-2 rounded-lg">
                <div className="text-white font-semibold text-sm">{g.name}</div>
              </div>
            </div>
            <div className="p-3 bg-white dark:bg-slate-800">
              {g.usage && <div className="text-xs text-slate-600 dark:text-slate-400 mb-1 italic">{g.usage}</div>}
              <div className="text-xs font-mono text-slate-500 dark:text-slate-500 truncate">{g.value}</div>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
