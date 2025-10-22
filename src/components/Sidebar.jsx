import React from 'react'

export default function Sidebar({ sets, selectedId, onSelect, onToggleTheme, isDark, onExportCSS, onExportJSON }) {
  return (
    <aside className="w-64 p-4 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 h-full overflow-y-auto">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
          Design Tokens
        </h2>
        <button
          onClick={onToggleTheme}
          className="px-2 py-1.5 bg-slate-100 dark:bg-slate-800 rounded text-sm hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
          aria-label="Toggle theme"
          title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {isDark ? '🌙' : '☀️'}
        </button>
      </div>

      <nav className="mb-6">
        <h3 className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase mb-2">Themes</h3>
        <ul className="space-y-1">
          {sets.map((s) => (
            <li key={s.id}>
              <button
                className={`w-full text-left px-3 py-2 rounded text-sm transition-colors ${
                  s.id === selectedId 
                    ? 'bg-slate-900 dark:bg-slate-700 text-white font-medium' 
                    : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
                onClick={() => onSelect(s.id)}
              >
                {s.name}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <div className="border-t border-slate-200 dark:border-slate-700 pt-4 space-y-2">
        <button
          onClick={onExportCSS}
          className="w-full px-3 py-2 bg-slate-900 dark:bg-slate-700 text-white rounded text-sm font-medium hover:bg-slate-800 dark:hover:bg-slate-600 transition-colors"
        >
          Copy CSS Variables
        </button>
        <button
          onClick={onExportJSON}
          className="w-full px-3 py-2 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 rounded text-sm font-medium hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
        >
          Export JSON
        </button>
      </div>

      <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-700">
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Click any color to copy its value
        </p>
      </div>
    </aside>
  )
}
