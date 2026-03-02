// src/components/vision/modals/VisionMissionModal.jsx
import { useState } from 'react'
import ModalWrapper from './ModalWrapper'
import RichTextEditor from '../../editor/RichTextEditor'
import ColorPicker from '../../common/ColorPicker'

const VisionMissionModal = ({ data, onSave, onClose, saving }) => {
  const [form, setForm] = useState({
    visionLabel: data?.visionLabel || '',
    visionHeading: data?.visionHeading || '',
    visionDescription: data?.visionDescription || '',
    missionLabel: data?.missionLabel || '',
    missionHeading: data?.missionHeading || '',
    missionDescription: data?.missionDescription || '',
  })
  const [pillars, setPillars] = useState(data?.visionPillars?.map(p => ({ ...p })) || [])
  const [metrics, setMetrics] = useState(data?.missionMetrics?.map(m => ({ ...m })) || [])

  const set = (key, val) => setForm(p => ({ ...p, [key]: val }))
  const inputCls = 'w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm text-black focus:outline-none focus:ring-2 focus:ring-redrose-600/20 focus:border-redrose-600 transition-all'

  const updatePillar = (i, key, val) => setPillars(p => p.map((x, idx) => idx === i ? { ...x, [key]: val } : x))
  const addPillar = () => setPillars(p => [...p, { icon: '🏗️', text: '', sortOrder: p.length }])
  const removePillar = (i) => setPillars(p => p.filter((_, idx) => idx !== i))

  const updateMetric = (i, key, val) => setMetrics(p => p.map((x, idx) => idx === i ? { ...x, [key]: val } : x))
  const addMetric = () => setMetrics(p => [...p, {
    value: '', label: '',
    bgColor: '#eff6ff', textColor: '#1d4ed8', borderColor: '#bfdbfe',
    sortOrder: p.length,
  }])
  const removeMetric = (i) => setMetrics(p => p.filter((_, idx) => idx !== i))

  const handleSave = () => onSave({
    ...form,
    visionPillars: pillars.map((p, i) => ({ ...p, sortOrder: i })),
    missionMetrics: metrics.map((m, i) => ({ ...m, sortOrder: i })),
  })

  return (
    <ModalWrapper title="Edit Vision & Mission" onClose={onClose} onSave={handleSave} saving={saving} size="xl">
      <div className="space-y-8">
        {/* ===== VISION ===== */}
        <div>
          <h3 className="text-sm font-bold text-black mb-4 flex items-center gap-2">
            <div className="w-1.5 h-5 bg-redrose-600 rounded-full" />
            Vision Section
          </h3>
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-semibold text-redrose-600 mb-1.5 tracking-widest uppercase">Label</label>
                <input type="text" value={form.visionLabel} onChange={e => set('visionLabel', e.target.value)} className={inputCls} placeholder="Our Vision" />
              </div>
              <div>
                <label className="block text-[10px] font-semibold text-redrose-600 mb-1.5 tracking-widest uppercase">Heading</label>
                <input type="text" value={form.visionHeading} onChange={e => set('visionHeading', e.target.value)} className={inputCls} placeholder="Redefining Skylines..." />
              </div>
            </div>
            <div>
              <label className="block text-[10px] font-semibold text-redrose-600 mb-1.5 tracking-widest uppercase">Description</label>
              <RichTextEditor value={form.visionDescription} onChange={v => set('visionDescription', v)} placeholder="At Colossal Construction..." height="100px" />
            </div>

            {/* Pillars */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-[10px] font-semibold text-redrose-600 tracking-widest uppercase">
                  Vision Pillars ({pillars.length})
                </label>
                <button onClick={addPillar} className="flex items-center gap-1 text-xs font-semibold text-redrose-600 hover:bg-redrose-50 px-3 py-1.5 rounded-lg cursor-pointer transition-all">
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                  </svg>
                  Add
                </button>
              </div>
              <div className="space-y-2">
                {pillars.map((p, idx) => (
                  <div key={idx} className="flex items-center gap-2 bg-gray-50 rounded-xl px-3 py-2.5 border border-gray-100">
                    <input
                      type="text"
                      value={p.icon}
                      onChange={e => updatePillar(idx, 'icon', e.target.value)}
                      className="w-10 sm:w-12 px-1.5 py-1.5 border border-gray-200 rounded-lg text-center text-lg shrink-0"
                    />
                    <input
                      type="text"
                      value={p.text}
                      onChange={e => updatePillar(idx, 'text', e.target.value)}
                      className={`flex-1 min-w-0 ${inputCls}`}
                      placeholder="Pillar text..."
                    />
                    <button onClick={() => removePillar(idx)} className="p-1.5 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg cursor-pointer shrink-0">
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ===== MISSION ===== */}
        <div>
          <h3 className="text-sm font-bold text-black mb-4 flex items-center gap-2">
            <div className="w-1.5 h-5 bg-redrose-600 rounded-full" />
            Mission Section
          </h3>
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-semibold text-redrose-600 mb-1.5 tracking-widest uppercase">Label</label>
                <input type="text" value={form.missionLabel} onChange={e => set('missionLabel', e.target.value)} className={inputCls} placeholder="Our Mission" />
              </div>
              <div>
                <label className="block text-[10px] font-semibold text-redrose-600 mb-1.5 tracking-widest uppercase">Heading</label>
                <input type="text" value={form.missionHeading} onChange={e => set('missionHeading', e.target.value)} className={inputCls} placeholder="Excellence in Every Detail" />
              </div>
            </div>
            <div>
              <label className="block text-[10px] font-semibold text-redrose-600 mb-1.5 tracking-widest uppercase">Description</label>
              <RichTextEditor value={form.missionDescription} onChange={v => set('missionDescription', v)} placeholder="To deliver world-class..." height="100px" />
            </div>

            {/* Metrics */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <label className="text-[10px] font-semibold text-redrose-600 tracking-widest uppercase">
                  Mission Metrics ({metrics.length})
                </label>
                <button onClick={addMetric} className="flex items-center gap-1 text-xs font-semibold text-redrose-600 hover:bg-redrose-50 px-3 py-1.5 rounded-lg cursor-pointer transition-all">
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                  </svg>
                  Add
                </button>
              </div>

              <div className="space-y-4">
                {metrics.map((m, idx) => (
                  <div key={idx} className="border border-gray-200 rounded-xl overflow-hidden">
                    {/* Metric Header */}
                    <div className="flex items-center justify-between px-4 py-3 bg-gray-50 border-b border-gray-200">
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="text-[10px] bg-black text-white w-5 h-5 rounded-full flex items-center justify-center font-bold shrink-0">
                          {idx + 1}
                        </span>
                        {/* Live preview badge */}
                        <div
                          className="px-3 py-1 rounded-lg text-xs font-bold truncate"
                          style={{
                            backgroundColor: m.bgColor || '#f3f4f6',
                            color: m.textColor || '#374151',
                            border: `1px solid ${m.borderColor || '#e5e7eb'}`,
                          }}
                        >
                          {m.value || '...'} — {m.label || '...'}
                        </div>
                      </div>
                      <button
                        onClick={() => removeMetric(idx)}
                        className="p-1.5 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg cursor-pointer shrink-0 transition-all"
                      >
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>

                    {/* Metric Body */}
                    <div className="p-4 space-y-4">
                      {/* Value & Label */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[10px] font-semibold text-gray-500 mb-1 tracking-widest uppercase">Value</label>
                          <input type="text" value={m.value} onChange={e => updateMetric(idx, 'value', e.target.value)} className={inputCls} placeholder="Zero" />
                        </div>
                        <div>
                          <label className="block text-[10px] font-semibold text-gray-500 mb-1 tracking-widest uppercase">Label</label>
                          <input type="text" value={m.label} onChange={e => updateMetric(idx, 'label', e.target.value)} className={inputCls} placeholder="Compromise on Safety" />
                        </div>
                      </div>

                      {/* Color Pickers - stacked on mobile, row on desktop */}
                      <div className="pt-3 border-t border-gray-100">
                        <div className="flex items-center gap-2 mb-3">
                          <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                          </svg>
                          <span className="text-[10px] font-semibold text-gray-500 tracking-widest uppercase">Colors</span>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          <ColorPicker
                            label="Background"
                            value={m.bgColor}
                            onChange={val => updateMetric(idx, 'bgColor', val)}
                            presetType="light"
                          />
                          <ColorPicker
                            label="Text Color"
                            value={m.textColor}
                            onChange={val => updateMetric(idx, 'textColor', val)}
                          />
                          <ColorPicker
                            label="Border"
                            value={m.borderColor}
                            onChange={val => updateMetric(idx, 'borderColor', val)}
                            presetType="light"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}

                {metrics.length === 0 && (
                  <div className="text-center py-6 border-2 border-dashed border-gray-200 rounded-xl">
                    <p className="text-gray-400 italic text-sm">No metrics added yet.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </ModalWrapper>
  )
}

export default VisionMissionModal