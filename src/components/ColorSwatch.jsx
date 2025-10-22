import React from 'react'

export default function ColorSwatch({ name, value, usage, varName, onCopy, size = 'default' }) {
  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(value)
      onCopy?.(value)
    } catch (e) {
      console.error('copy failed', e)
    }
  }

  const isLight = isLightColor(value)
  
  if (size === 'large') {
    return (
      <button
        onClick={handleCopy}
        className="relative w-full min-h-[140px] rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-transform hover:scale-[1.02] cursor-pointer"
        style={{ background: value }}
        title={`Click to copy ${value}`}
      >
        <div className={`absolute bottom-0 left-0 right-0 p-3 ${isLight ? 'bg-black/20 text-slate-900' : 'bg-black/20 text-white'}`}>
          <div className="font-semibold text-sm">{name}</div>
          <div className={`text-xs mt-0.5 ${isLight ? 'opacity-70' : 'opacity-80'}`}>{value}</div>
        </div>
      </button>
    )
  }

  if (size === 'compact') {
    return (
      <button
        onClick={handleCopy}
        className="flex flex-col items-center justify-end min-h-[96px] w-14 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700 p-2 transition-transform hover:scale-105 cursor-pointer"
        style={{ background: value }}
        title={`Click to copy ${value}`}
      >
        <div className={`text-[10px] font-medium text-center ${isLight ? 'text-slate-900' : 'text-white'}`}>
          {name.split(' ').pop()}
        </div>
      </button>
    )
  }

  return (
    <div className="flex items-start space-x-3">
      <button
        onClick={handleCopy}
        className="w-16 h-16 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700 flex-shrink-0 transition-transform hover:scale-105 cursor-pointer"
        style={{ background: value }}
        title={`Click to copy ${value}`}
      />
      <div className="flex-1 min-w-0">
        <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">{name}</div>
        <div className="text-xs text-slate-600 dark:text-slate-400 mt-0.5 font-mono">{value}</div>
        {varName && <div className="text-xs text-slate-500 dark:text-slate-500 mt-1 font-mono">{varName}</div>}
        {usage && <div className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 italic">{usage}</div>}
      </div>
    </div>
  )
}

function isLightColor(hex) {
  const rgb = parseInt(hex.slice(1), 16)
  const r = (rgb >> 16) & 0xff
  const g = (rgb >> 8) & 0xff
  const b = (rgb >> 0) & 0xff
  const luma = 0.299 * r + 0.587 * g + 0.114 * b
  return luma > 186
}
