import React from 'react'
import ColorSwatch from './ColorSwatch'
import TypographyPreview from './TypographyPreview'
import GradientPreview from './GradientPreview'

export default function TokenCard({ tokenSet, onCopy }) {
  const colors = tokenSet.colors || {}
  const hasNestedColors = colors.primary || colors.accent || colors.neutral
  
  return (
    <div className="space-y-5">
      {/* Primary Colors */}
      {hasNestedColors && colors.primary && (
        <section className="token-card">
          <h3 className="text-base font-semibold mb-4 text-slate-800 dark:text-slate-200">Primary & Accent Colors</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {colors.primary.map((c) => (
              <ColorSwatch 
                key={c.name} 
                name={c.name} 
                value={c.value} 
                usage={c.usage}
                varName={c.var}
                onCopy={onCopy}
                size="large"
              />
            ))}
            {colors.accent?.map((c) => (
              <ColorSwatch 
                key={c.name} 
                name={c.name} 
                value={c.value} 
                usage={c.usage}
                varName={c.var}
                onCopy={onCopy}
                size="large"
              />
            ))}
          </div>
        </section>
      )}

      {/* Neutral Grays */}
      {hasNestedColors && colors.neutral && (
        <section className="token-card">
          <h3 className="text-base font-semibold mb-4 text-slate-800 dark:text-slate-200">Neutral Grays</h3>
          <div className="flex gap-2 flex-wrap">
            {colors.neutral.map((c) => (
              <div key={c.name} className="flex flex-col items-center">
                <ColorSwatch 
                  name={c.name.split(' ').pop()} 
                  value={c.value} 
                  onCopy={onCopy}
                  size="compact"
                />
                <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-1 font-mono">{c.value}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Border Colors */}
      {colors.border && colors.border.length > 0 && (
        <section className="token-card">
          <h3 className="text-base font-semibold mb-4 text-slate-800 dark:text-slate-200">Border Colors</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {colors.border.map((c) => (
              <ColorSwatch 
                key={c.name} 
                name={c.name} 
                value={c.value} 
                usage={c.usage}
                varName={c.var}
                onCopy={onCopy}
                size="default"
              />
            ))}
          </div>
        </section>
      )}

      {/* Semantic Colors */}
      {colors.semantic && colors.semantic.length > 0 && (
        <section className="token-card">
          <h3 className="text-base font-semibold mb-4 text-slate-800 dark:text-slate-200">Semantic Colors</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {colors.semantic.map((c) => (
              <ColorSwatch 
                key={c.name} 
                name={c.name} 
                value={c.value} 
                usage={c.usage}
                varName={c.var}
                onCopy={onCopy}
                size="large"
              />
            ))}
          </div>
        </section>
      )}

      {/* Gradients */}
      {tokenSet.gradients && tokenSet.gradients.length > 0 && (
        <section className="token-card">
          <h3 className="text-base font-semibold mb-4 text-slate-800 dark:text-slate-200">Gradients & Compositions</h3>
          <GradientPreview gradients={tokenSet.gradients} onCopy={onCopy} />
        </section>
      )}

      {/* Background Colors */}
      {colors.background && colors.background.length > 0 && (
        <section className="token-card">
          <h3 className="text-base font-semibold mb-4 text-slate-800 dark:text-slate-200">Background Colors</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {colors.background.map((c) => (
              <ColorSwatch 
                key={c.name} 
                name={c.name} 
                value={c.value} 
                usage={c.usage}
                varName={c.var}
                onCopy={onCopy}
                size="default"
              />
            ))}
          </div>
        </section>
      )}

      {/* Spacing & Radius */}
      {(tokenSet.spacing || tokenSet.radius) && (
        <section className="token-card">
          <h3 className="text-base font-semibold mb-4 text-slate-800 dark:text-slate-200">Spacing & Radius</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {tokenSet.spacing && (
              <div>
                <h4 className="text-sm font-medium mb-3 text-slate-700 dark:text-slate-300">Spacing Scale</h4>
                <div className="space-y-2">
                  {Object.entries(tokenSet.spacing).map(([key, value]) => (
                    <div key={key} className="flex items-center gap-3">
                      <div 
                        className="bg-blue-500 dark:bg-blue-400 rounded"
                        style={{ width: value, height: '24px' }}
                      />
                      <div className="text-sm">
                        <span className="font-mono text-slate-900 dark:text-slate-100">{key}</span>
                        <span className="text-slate-500 dark:text-slate-400 ml-2">({value})</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            {tokenSet.radius && (
              <div>
                <h4 className="text-sm font-medium mb-3 text-slate-700 dark:text-slate-300">Border Radius</h4>
                <div className="space-y-2">
                  {Object.entries(tokenSet.radius).map(([key, value]) => (
                    <div key={key} className="flex items-center gap-3">
                      <div 
                        className="bg-purple-500 dark:bg-purple-400 w-12 h-12"
                        style={{ borderRadius: value }}
                      />
                      <div className="text-sm">
                        <span className="font-mono text-slate-900 dark:text-slate-100">{key}</span>
                        <span className="text-slate-500 dark:text-slate-400 ml-2">({value})</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Shadows */}
      {tokenSet.shadows && (
        <section className="token-card">
          <h3 className="text-base font-semibold mb-4 text-slate-800 dark:text-slate-200">Box Shadows</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Object.entries(tokenSet.shadows).map(([key, value]) => (
              <div key={key} className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                <div 
                  className="w-full h-24 bg-white dark:bg-slate-700 rounded-lg flex items-center justify-center mb-3"
                  style={{ boxShadow: value }}
                >
                  <span className="text-sm font-medium text-slate-600 dark:text-slate-300">{key}</span>
                </div>
                <div className="text-xs font-mono text-slate-500 dark:text-slate-400 break-all">{value}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Component Tokens */}
      {tokenSet.componentTokens && (
        <section className="token-card">
          <h3 className="text-base font-semibold mb-4 text-slate-800 dark:text-slate-200">Component Tokens</h3>
          <div className="space-y-6">
            {Object.entries(tokenSet.componentTokens).map(([category, components]) => (
              <div key={category}>
                <h4 className="text-sm font-semibold mb-3 text-slate-700 dark:text-slate-300 capitalize">{category}</h4>
                <div className="grid grid-cols-1 gap-3">
                  {Object.entries(components).map(([name, tokens]) => (
                    <div key={name} className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                      <div className="font-medium text-sm mb-2 text-slate-900 dark:text-slate-100 capitalize">{name}</div>
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        {Object.entries(tokens).map(([prop, val]) => (
                          <div key={prop} className="flex justify-between">
                            <span className="text-slate-600 dark:text-slate-400">{prop}:</span>
                            <span className="font-mono text-slate-900 dark:text-slate-100">{val}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
