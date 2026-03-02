// src/components/vision/modals/CoreValuesModal.jsx
import { useState } from 'react'
import ModalWrapper from './ModalWrapper'
import ColorPicker from '../../common/ColorPicker'

const CoreValuesModal = ({ data, onSave, onClose, saving }) => {
  const [form, setForm] = useState({
    coreValuesBadge: data?.coreValuesBadge || '',
    coreValuesHeading: data?.coreValuesHeading || '',
    coreValuesSubtitle: data?.coreValuesSubtitle || '',
  })
  const [values, setValues] = useState(data?.coreValues?.map(v => ({ ...v })) || [])

  const set = (key, val) => setForm(p => ({ ...p, [key]: val }))
  const inputCls = 'w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm text-black focus:outline-none focus:ring-2 focus:ring-redrose-600/20 focus:border-redrose-600 transition-all'

  const updateValue = (i, key, val) => setValues(p => p.map((x, idx) => idx === i ? { ...x, [key]: val } : x))
  const addValue = () => setValues(p => [...p, {
    title: '', description: '', iconName: 'shield',
    accentColorFrom: '#3b82f6', accentColorTo: '#1d4ed8',
    hoverBgColor: '#eff6ff', hoverBorderColor: '#bfdbfe',
    sortOrder: p.length,
  }])
  const removeValue = (i) => setValues(p => p.filter((_, idx) => idx !== i))

  const handleSave = () => onSave({
    ...form,
    coreValues: values.map((v, i) => ({ ...v, sortOrder: i })),
  })

  return (
    <ModalWrapper title="Edit Core Values" onClose={onClose} onSave={handleSave} saving={saving} size="xl">
      <div className="space-y-6">
        {/* Section Header Fields */}
        <div className="grid grid-cols-1 gap-4">
          <div>
            <label className="block text-[10px] font-semibold text-redrose-600 mb-1.5 tracking-widest uppercase">Badge Text</label>
            <input type="text" value={form.coreValuesBadge} onChange={e => set('coreValuesBadge', e.target.value)} className={inputCls} placeholder="The Foundation We Build On" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-semibold text-redrose-600 mb-1.5 tracking-widest uppercase">Heading</label>
              <input type="text" value={form.coreValuesHeading} onChange={e => set('coreValuesHeading', e.target.value)} className={inputCls} placeholder="Our Core Values" />
            </div>
            <div>
              <label className="block text-[10px] font-semibold text-redrose-600 mb-1.5 tracking-widest uppercase">Subtitle</label>
              <input type="text" value={form.coreValuesSubtitle} onChange={e => set('coreValuesSubtitle', e.target.value)} className={inputCls} placeholder="These aren't just words..." />
            </div>
          </div>
        </div>

        {/* Values List */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <label className="text-[10px] font-semibold text-redrose-600 tracking-widest uppercase">
              Values ({values.length})
            </label>
            <button
              onClick={addValue}
              className="flex items-center gap-1.5 text-xs font-semibold text-redrose-600 hover:bg-redrose-50 px-3 py-1.5 rounded-lg cursor-pointer transition-all"
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              </svg>
              Add Value
            </button>
          </div>

          <div className="space-y-5">
            {values.map((v, idx) => (
              <div key={idx} className="border border-gray-200 rounded-xl overflow-hidden">
                {/* Card Header */}
                <div className="flex items-center justify-between px-4 py-3 bg-gray-50 border-b border-gray-200">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="text-[10px] bg-redrose-600 text-white w-5 h-5 rounded-full flex items-center justify-center font-bold shrink-0">
                      {idx + 1}
                    </span>
                    <span className="text-sm font-bold text-black truncate">
                      {v.title || 'New Value'}
                    </span>
                    {/* Live gradient preview */}
                    <div
                      className="w-6 h-6 rounded-md shadow-sm shrink-0 hidden sm:block"
                      style={{
                        background: `linear-gradient(135deg, ${v.accentColorFrom || '#6b7280'}, ${v.accentColorTo || '#374151'})`,
                      }}
                    />
                  </div>
                  <button
                    onClick={() => removeValue(idx)}
                    className="p-1.5 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg cursor-pointer shrink-0 transition-all"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>

                {/* Card Body */}
                <div className="p-4 space-y-4">
                  {/* Basic Fields */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-semibold text-gray-500 mb-1 tracking-widest uppercase">
                        Title
                      </label>
                      <input
                        type="text"
                        value={v.title}
                        onChange={e => updateValue(idx, 'title', e.target.value)}
                        className={inputCls}
                        placeholder="Integrity"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-semibold text-gray-500 mb-1 tracking-widest uppercase">
                        Icon
                      </label>
                      <select
                        value={v.iconName}
                        onChange={e => updateValue(idx, 'iconName', e.target.value)}
                        className={`${inputCls} cursor-pointer`}
                      >
                        {['shield', 'star', 'bulb', 'globe', 'alert', 'users'].map(icon => (
                          <option key={icon} value={icon}>
                            {icon.charAt(0).toUpperCase() + icon.slice(1)}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-semibold text-gray-500 mb-1 tracking-widest uppercase">
                      Description
                    </label>
                    <textarea
                      value={v.description}
                      onChange={e => updateValue(idx, 'description', e.target.value)}
                      className={inputCls}
                      rows={2}
                      placeholder="Description..."
                    />
                  </div>

                  {/* Color Pickers Section */}
                  <div className="pt-3 border-t border-gray-100">
                    <div className="flex items-center gap-2 mb-3">
                      <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                      </svg>
                      <span className="text-[10px] font-semibold text-gray-500 tracking-widest uppercase">
                        Colors
                      </span>
                      {/* Live full preview */}
                      <div className="flex items-center gap-2 ml-auto">
                        <div
                          className="w-8 h-8 rounded-lg shadow-sm"
                          style={{
                            background: `linear-gradient(135deg, ${v.accentColorFrom || '#6b7280'}, ${v.accentColorTo || '#374151'})`,
                          }}
                          title="Gradient preview"
                        />
                        <div
                          className="w-8 h-8 rounded-lg shadow-sm"
                          style={{
                            backgroundColor: v.hoverBgColor || '#f9fafb',
                            border: `2px solid ${v.hoverBorderColor || '#e5e7eb'}`,
                          }}
                          title="Hover state preview"
                        />
                      </div>
                    </div>

                    {/* Row 1: Gradient Colors */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                      <ColorPicker
                        label="Gradient From"
                        value={v.accentColorFrom}
                        onChange={val => updateValue(idx, 'accentColorFrom', val)}
                      />
                      <ColorPicker
                        label="Gradient To"
                        value={v.accentColorTo}
                        onChange={val => updateValue(idx, 'accentColorTo', val)}
                      />
                    </div>

                    {/* Row 2: Hover Colors */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <ColorPicker
                        label="Hover Background"
                        value={v.hoverBgColor}
                        onChange={val => updateValue(idx, 'hoverBgColor', val)}
                        presetType="light"
                      />
                      <ColorPicker
                        label="Hover Border"
                        value={v.hoverBorderColor}
                        onChange={val => updateValue(idx, 'hoverBorderColor', val)}
                        presetType="light"
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {values.length === 0 && (
              <div className="text-center py-8 border-2 border-dashed border-gray-200 rounded-xl">
                <svg className="w-10 h-10 text-gray-200 mx-auto mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
                </svg>
                <p className="text-gray-400 italic text-sm">No values added yet.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </ModalWrapper>
  )
}

export default CoreValuesModal