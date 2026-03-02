// src/components/common/ColorPicker.jsx
import { useState, useRef, useEffect } from 'react'

const PRESET_COLORS = [
  '#e11d48', '#f43f5e', '#ef4444', '#f97316', '#f59e0b', '#eab308',
  '#84cc16', '#22c55e', '#10b981', '#14b8a6', '#06b6d4', '#0ea5e9',
  '#3b82f6', '#6366f1', '#8b5cf6', '#a855f7', '#d946ef', '#ec4899',
  '#1d4ed8', '#7e22ce', '#15803d', '#b45309', '#0e7490', '#be123c',
  '#0f766e', '#4338ca', '#047857', '#c2410c', '#0369a1', '#6d28d9',
  '#111827', '#374151', '#6b7280', '#9ca3af', '#d1d5db', '#f3f4f6',
]

const PRESET_LIGHT_COLORS = [
  '#fff1f2', '#fef2f2', '#fff7ed', '#fffbeb', '#fefce8', '#f7fee7',
  '#f0fdf4', '#ecfdf5', '#f0fdfa', '#ecfeff', '#f0f9ff', '#eff6ff',
  '#eef2ff', '#f5f3ff', '#faf5ff', '#fdf4ff', '#fdf2f8', '#fecdd3',
  '#fecaca', '#fed7aa', '#fde68a', '#fef08a', '#d9f99d', '#bbf7d0',
  '#a7f3d0', '#99f6e4', '#a5f3fc', '#bae6fd', '#bfdbfe', '#c7d2fe',
  '#ddd6fe', '#e9d5ff', '#f5d0fe', '#fbcfe8', '#e5e7eb', '#f9fafb',
]

const ColorPicker = ({ label, value, onChange, presetType = 'default' }) => {
  const [isOpen, setIsOpen] = useState(false)
  const ref = useRef(null)
  const buttonRef = useRef(null)
  const [dropdownPosition, setDropdownPosition] = useState('bottom')

  const presets = presetType === 'light' ? PRESET_LIGHT_COLORS : PRESET_COLORS

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setIsOpen(false)
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // Calculate dropdown position to prevent overflow
  useEffect(() => {
    if (isOpen && buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect()
      const spaceBelow = window.innerHeight - rect.bottom
      const spaceAbove = rect.top
      // Dropdown height is roughly 280px
      if (spaceBelow < 300 && spaceAbove > spaceBelow) {
        setDropdownPosition('top')
      } else {
        setDropdownPosition('bottom')
      }
    }
  }, [isOpen])

  const handleToggle = () => {
    setIsOpen(!isOpen)
  }

  return (
    <div className="relative" ref={ref}>
      <label className="block text-[10px] font-semibold text-redrose-600 mb-1.5 tracking-widest uppercase">
        {label}
      </label>
      <div className="flex items-center gap-1.5">
        {/* Color swatch button */}
        <button
          ref={buttonRef}
          type="button"
          onClick={handleToggle}
          className="w-8 h-8 rounded-lg border-2 border-gray-200 cursor-pointer hover:border-gray-400 transition-all shrink-0 shadow-sm"
          style={{ backgroundColor: value || '#e5e7eb' }}
          title={value || 'No color'}
        />
        {/* Hex input */}
        <input
          type="text"
          value={value || ''}
          onChange={(e) => onChange(e.target.value)}
          className="flex-1 min-w-0 px-2 py-1.5 border border-gray-200 rounded-lg text-xs text-black focus:outline-none focus:ring-2 focus:ring-redrose-600/20 focus:border-redrose-600 transition-all font-mono"
          placeholder="#hex"
        />
        {/* Native color picker */}
        <label className="relative cursor-pointer shrink-0">
          <input
            type="color"
            value={value || '#3b82f6'}
            onChange={(e) => onChange(e.target.value)}
            className="absolute inset-0 w-0 h-0 opacity-0"
          />
          <div className="w-8 h-8 rounded-lg border-2 border-dashed border-gray-300 hover:border-redrose-600 flex items-center justify-center transition-all">
            <svg className="w-3.5 h-3.5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
            </svg>
          </div>
        </label>
      </div>

      {/* Preset dropdown */}
      {isOpen && (
        <>
          {/* Backdrop for mobile */}
          <div className="fixed inset-0 z-40 sm:hidden" onClick={() => setIsOpen(false)} />

          {/* Mobile: Fixed bottom sheet */}
          <div className="fixed inset-x-0 bottom-0 z-50 sm:hidden animate-[slideUp_0.2s_ease]">
            <div className="bg-white rounded-t-2xl border-t border-gray-200 shadow-2xl p-4 pb-8">
              <div className="flex items-center justify-between mb-3">
                <p className="text-xs font-bold text-black">{label}</p>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 hover:bg-gray-100 rounded-lg cursor-pointer"
                >
                  <svg className="w-5 h-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              {/* Current color display */}
              <div className="flex items-center gap-3 mb-4 p-3 bg-gray-50 rounded-xl">
                <div
                  className="w-10 h-10 rounded-xl border-2 border-gray-200 shadow-sm shrink-0"
                  style={{ backgroundColor: value || '#e5e7eb' }}
                />
                <span className="text-sm font-mono text-gray-600">{value || 'No color selected'}</span>
              </div>
              <div className="grid grid-cols-9 gap-2">
                {presets.map((color) => (
                  <button
                    key={color}
                    type="button"
                    onClick={() => {
                      onChange(color)
                      setIsOpen(false)
                    }}
                    className={`w-full aspect-square rounded-lg cursor-pointer hover:scale-110 transition-all border ${
                      value === color
                        ? 'ring-2 ring-redrose-600 ring-offset-1 border-redrose-600'
                        : 'border-gray-200'
                    }`}
                    style={{ backgroundColor: color }}
                    title={color}
                  />
                ))}
              </div>
              {value && (
                <button
                  type="button"
                  onClick={() => {
                    onChange('')
                    setIsOpen(false)
                  }}
                  className="mt-3 w-full text-sm text-red-500 font-medium py-2.5 rounded-xl bg-red-50 hover:bg-red-100 transition-all cursor-pointer"
                >
                  Clear Color
                </button>
              )}
            </div>
          </div>

          {/* Desktop: Positioned dropdown */}
          <div
            className={`hidden sm:block absolute z-50 left-0 bg-white rounded-xl border border-gray-200 shadow-2xl p-3 w-64 animate-[slideUp_0.2s_ease] ${
              dropdownPosition === 'top' ? 'bottom-full mb-2' : 'top-full mt-2'
            }`}
          >
            <p className="text-[10px] font-semibold text-gray-400 tracking-widest uppercase mb-2">
              Presets
            </p>
            <div className="grid grid-cols-9 gap-1.5">
              {presets.map((color) => (
                <button
                  key={color}
                  type="button"
                  onClick={() => {
                    onChange(color)
                    setIsOpen(false)
                  }}
                  className={`w-5 h-5 rounded cursor-pointer hover:scale-125 transition-all border ${
                    value === color
                      ? 'ring-2 ring-redrose-600 ring-offset-1 border-redrose-600'
                      : 'border-gray-200'
                  }`}
                  style={{ backgroundColor: color }}
                  title={color}
                />
              ))}
            </div>
            {value && (
              <button
                type="button"
                onClick={() => {
                  onChange('')
                  setIsOpen(false)
                }}
                className="mt-2 w-full text-xs text-gray-400 hover:text-red-500 py-1.5 rounded-lg hover:bg-red-50 transition-all cursor-pointer"
              >
                Clear Color
              </button>
            )}
          </div>
        </>
      )}
    </div>
  )
}

export default ColorPicker