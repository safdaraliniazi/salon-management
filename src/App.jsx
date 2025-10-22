import { useEffect, useMemo, useState } from 'react'
import Navbar from './components/Navbar'
import TokenCard from './components/TokenCard'
import TypographyCard from './components/TypographyCard'
import Toast from './components/Toast'
import PreviewContainer from './components/preview/PreviewContainer'
import './index.css'

function App() {
  const modules = import.meta.glob('./tokens/*.json', { query: '?json', eager: true })

  const tokenSets = useMemo(() => {
    return Object.values(modules).map((m) => m)
  }, [modules])

  const [selectedId, setSelectedId] = useState(tokenSets[0]?.id ?? null)
  const [isDark, setIsDark] = useState(() => {
    try {
      return localStorage.getItem('dtg:dark') === '1'
    } catch (e) {
      return false
    }
  })
  const [activeTab, setActiveTab] = useState('tokens') // 'tokens' or 'preview'

  const [toast, setToast] = useState({ show: false, message: '' })

  useEffect(() => {
    if (isDark) document.documentElement.classList.add('dark')
    else document.documentElement.classList.remove('dark')
    try { localStorage.setItem('dtg:dark', isDark ? '1' : '0') } catch (e) {}
  }, [isDark])

  useEffect(() => {
    if (!selectedId && tokenSets.length > 0) setSelectedId(tokenSets[0].id)
  }, [tokenSets, selectedId])

  const selectedSet = tokenSets.find((s) => s.id === selectedId) || tokenSets[0]

  function showToast(message) {
    setToast({ show: true, message })
  }

  function handleCopy(value) {
    showToast(`${value} copied to clipboard`)
  }

  function handleExportCSS() {
    if (!selectedSet) return
    const css = generateCSSVariables(selectedSet)
    navigator.clipboard.writeText(css).then(() => {
      showToast('CSS variables copied to clipboard')
    }).catch(() => {
      showToast('Failed to copy CSS')
    })
  }

  function handleExportJSON() {
    if (!selectedSet) return
    const json = JSON.stringify(selectedSet, null, 2)
    navigator.clipboard.writeText(json).then(() => {
      showToast('Token JSON copied to clipboard')
    }).catch(() => {
      showToast('Failed to copy JSON')
    })
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100">
      {/* Top Navbar */}
      <Navbar
        sets={tokenSets}
        selectedId={selectedId}
        onSelect={setSelectedId}
        onToggleTheme={() => setIsDark((v) => !v)}
        isDark={isDark}
        onExportCSS={handleExportCSS}
        onExportJSON={handleExportJSON}
      />

      {/* Main Content Area */}
      <div className={`mx-auto ${activeTab === 'preview' ? 'max-w-full' : 'max-w-[1400px] grid grid-cols-1 lg:grid-cols-[1fr,340px] gap-6 p-6'}`}>
        <main className={`overflow-y-auto ${activeTab === 'preview' ? 'p-0' : ''}`}>
          {selectedSet ? (
            <>
              {/* Tab Navigation */}
              <div className={`flex gap-2 mb-6 border-b border-slate-200 dark:border-slate-700 ${activeTab === 'preview' ? 'px-6 pt-6' : ''}`}>
                <button
                  onClick={() => setActiveTab('tokens')}
                  className={`px-4 py-3 text-sm font-semibold transition-all duration-200 ${
                    activeTab === 'tokens'
                      ? 'text-slate-900 dark:text-slate-100 border-b-2 border-slate-900 dark:border-slate-100'
                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300'
                  }`}
                >
                  Design Tokens
                </button>
                <button
                  onClick={() => setActiveTab('preview')}
                  className={`px-4 py-3 text-sm font-semibold transition-all duration-200 ${
                    activeTab === 'preview'
                      ? 'text-slate-900 dark:text-slate-100 border-b-2 border-slate-900 dark:border-slate-100'
                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300'
                  }`}
                >
                  Live Preview
                </button>
              </div>

              {/* Tab Content with fade transition */}
              <div className={`transition-opacity duration-300 ${activeTab === 'tokens' ? 'opacity-100' : 'opacity-0 hidden'}`}>
                <header className="mb-6">
                  <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-2">
                    {selectedSet.name}
                  </h1>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    Click any color swatch to copy its value to clipboard.
                  </p>
                </header>
                <TokenCard tokenSet={selectedSet} onCopy={handleCopy} />
              </div>

              <div className={`transition-opacity duration-300 ${activeTab === 'preview' ? 'opacity-100' : 'opacity-0 hidden'}`}>
                <header className="mb-6">
                  <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-2">
                    Live Component Preview
                  </h1>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    See how the {selectedSet.name} tokens look in real salon components. Switch themes to compare designs.
                  </p>
                </header>
                <PreviewContainer key={selectedSet.id} tokens={selectedSet} />
              </div>
            </>
          ) : (
            <div className="token-card">
              <p className="text-slate-600 dark:text-slate-400">No token sets found. Add JSON files to <code className="text-xs bg-slate-200 dark:bg-slate-700 px-1 py-0.5 rounded">src/tokens/</code></p>
            </div>
          )}
        </main>

        {/* Only show aside in Design Tokens tab */}
        {activeTab === 'tokens' && (
          <aside className="hidden lg:block overflow-y-auto">
            <div className="sticky top-6 space-y-5">
              {selectedSet && <TypographyCard tokenSet={selectedSet} />}
              
              {selectedSet && (
                <div className="token-card">
                  <h3 className="text-base font-semibold mb-3 text-slate-800 dark:text-slate-200">CSS Snippet Preview</h3>
                  <pre className="bg-slate-900 dark:bg-slate-950 text-slate-100 text-xs p-3 rounded-lg overflow-x-auto border border-slate-700">
                    {generateCSSVariablesPreview(selectedSet)}
                  </pre>
                  <button
                    onClick={handleExportCSS}
                    className="mt-3 w-full px-3 py-2 bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 rounded-lg text-sm font-medium transition-colors"
                  >
                    Copy Full CSS
                  </button>
                </div>
              )}
            </div>
          </aside>
        )}
      </div>

      <Toast 
        message={toast.message} 
        show={toast.show} 
        onHide={() => setToast({ show: false, message: '' })} 
      />
    </div>
  )
}

function generateCSSVariables(tokenSet) {
  let css = ':root {\n'
  
  // Colors
  if (tokenSet.colors) {
    css += '  /* Colors */\n'
    const colors = tokenSet.colors
    if (colors.primary) {
      colors.primary.forEach(c => {
        css += `  ${c.var}: ${c.value};\n`
      })
    }
    if (colors.accent) {
      colors.accent.forEach(c => {
        css += `  ${c.var}: ${c.value};\n`
      })
    }
    if (colors.neutral) {
      css += '\n  /* Neutrals */\n'
      colors.neutral.forEach(c => {
        css += `  ${c.var}: ${c.value};\n`
      })
    }
  }

  // Typography
  if (tokenSet.typography) {
    css += '\n  /* Typography */\n'
    const typo = tokenSet.typography
    if (typo.fontFamilies) {
      css += `  --font-display: ${typo.fontFamilies.display};\n`
      css += `  --font-body: ${typo.fontFamilies.body};\n`
    }
    if (typo.scales) {
      css += '\n  /* Font Sizes */\n'
      typo.scales.forEach(s => {
        if (s.var) css += `  ${s.var}: ${s.size}px;\n`
      })
    }
  }

  // Spacing
  if (tokenSet.spacing) {
    css += '\n  /* Spacing */\n'
    Object.entries(tokenSet.spacing).forEach(([key, value]) => {
      css += `  --spacing-${key}: ${value};\n`
    })
  }

  // Radius
  if (tokenSet.radius) {
    css += '\n  /* Border Radius */\n'
    Object.entries(tokenSet.radius).forEach(([key, value]) => {
      css += `  --radius-${key}: ${value};\n`
    })
  }

  // Shadows
  if (tokenSet.shadows) {
    css += '\n  /* Box Shadows */\n'
    Object.entries(tokenSet.shadows).forEach(([key, value]) => {
      css += `  --shadow-${key}: ${value};\n`
    })
  }

  // Background Colors
  if (tokenSet.colors && tokenSet.colors.background) {
    css += '\n  /* Background Colors */\n'
    tokenSet.colors.background.forEach(c => {
      if (c.var) css += `  ${c.var}: ${c.value};\n`
    })
  }

  // Border Colors
  if (tokenSet.colors && tokenSet.colors.border) {
    css += '\n  /* Border Colors */\n'
    tokenSet.colors.border.forEach(c => {
      if (c.var) css += `  ${c.var}: ${c.value};\n`
    })
  }

  // Semantic Colors
  if (tokenSet.colors && tokenSet.colors.semantic) {
    css += '\n  /* Semantic Colors */\n'
    tokenSet.colors.semantic.forEach(c => {
      if (c.var) css += `  ${c.var}: ${c.value};\n`
    })
  }

  css += '}\n'
  return css
}

function generateCSSVariablesPreview(tokenSet) {
  const full = generateCSSVariables(tokenSet)
  const lines = full.split('\n')
  if (lines.length > 12) {
    return lines.slice(0, 12).join('\n') + '\n  /* ... */\n}'
  }
  return full
}

export default App
