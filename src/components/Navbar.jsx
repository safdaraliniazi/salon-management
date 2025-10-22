import React, { useState } from 'react'

export default function Navbar({ sets, selectedId, onSelect, onToggleTheme, isDark, onExportCSS, onExportJSON }) {
  const [showThemeDropdown, setShowThemeDropdown] = useState(false)
  const selectedSet = sets.find(s => s.id === selectedId)

  return (
    <nav className="w-full bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 sticky top-0 z-50">
      <div className="max-w-[1920px] mx-auto px-6 py-4">
        <div className="flex items-center justify-between gap-6">
          {/* Logo/Brand */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold text-lg">
              DT
            </div>
            <div>
              <h1 className="text-lg font-bold text-slate-900 dark:text-slate-100 leading-tight">
                Design Token Gallery
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Visual token system explorer
              </p>
            </div>
          </div>

          {/* Center - Theme Selector */}
          <div className="flex-1 max-w-md relative">
            <button
              onClick={() => setShowThemeDropdown(!showThemeDropdown)}
              className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg text-left flex items-center justify-between transition-colors border border-slate-200 dark:border-slate-700"
            >
              <div>
                <span className="text-xs text-slate-500 dark:text-slate-400 block mb-0.5">Selected Theme</span>
                <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {selectedSet?.name || 'Select Theme'}
                </span>
              </div>
              <svg 
                className={`w-5 h-5 text-slate-400 transition-transform ${showThemeDropdown ? 'rotate-180' : ''}`}
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {/* Dropdown */}
            {showThemeDropdown && (
              <>
                <div 
                  className="fixed inset-0 z-10" 
                  onClick={() => setShowThemeDropdown(false)}
                />
                <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-slate-800 rounded-lg shadow-xl border border-slate-200 dark:border-slate-700 overflow-hidden z-20">
                  <div className="p-2">
                    <div className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase px-3 py-2">
                      Available Themes
                    </div>
                    {sets.map((s) => (
                      <button
                        key={s.id}
                        className={`w-full text-left px-3 py-2.5 rounded-md text-sm transition-colors ${
                          s.id === selectedId 
                            ? 'bg-slate-900 dark:bg-slate-700 text-white font-medium' 
                            : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
                        }`}
                        onClick={() => {
                          onSelect(s.id)
                          setShowThemeDropdown(false)
                        }}
                      >
                        <div className="flex items-center justify-between">
                          <span>{s.name}</span>
                          {s.id === selectedId && (
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          )}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Right - Actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={onExportCSS}
              className="px-4 py-2 bg-slate-900 dark:bg-slate-700 text-white rounded-lg text-sm font-medium hover:bg-slate-800 dark:hover:bg-slate-600 transition-colors flex items-center gap-2"
              title="Copy CSS Variables"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
              <span className="hidden md:inline">CSS</span>
            </button>
            <button
              onClick={onExportJSON}
              className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 rounded-lg text-sm font-medium hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors flex items-center gap-2"
              title="Export JSON"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <span className="hidden md:inline">JSON</span>
            </button>
            <button
              onClick={onToggleTheme}
              className="px-3 py-2 bg-slate-100 dark:bg-slate-800 rounded-lg text-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
              aria-label="Toggle theme"
              title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {isDark ? '🌙' : '☀️'}
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}
