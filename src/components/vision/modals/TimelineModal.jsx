// src/components/vision/modals/TimelineModal.jsx
import { useState } from 'react'
import ModalWrapper from './ModalWrapper'

const TimelineModal = ({ data, onSave, onClose, saving }) => {
  const [form, setForm] = useState({
    timelineBadge: data?.timelineBadge || '',
    timelineHeading: data?.timelineHeading || '',
    timelineSubtitle: data?.timelineSubtitle || '',
  })
  const [milestones, setMilestones] = useState(data?.milestones?.map(m => ({ ...m })) || [])

  const set = (key, val) => setForm(p => ({ ...p, [key]: val }))
  const inputCls = 'w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm text-black focus:outline-none focus:ring-2 focus:ring-redrose-600/20 focus:border-redrose-600 transition-all'

  const updateMs = (i, key, val) => setMilestones(p => p.map((x, idx) => idx === i ? { ...x, [key]: val } : x))
  const addMs = () => setMilestones(p => [...p, {
    year: '', title: '', description: '', icon: '🏁',
    side: p.length % 2 === 0 ? 'left' : 'right', sortOrder: p.length,
  }])
  const removeMs = (i) => setMilestones(p => p.filter((_, idx) => idx !== i))

  const handleSave = () => onSave({
    ...form,
    milestones: milestones.map((m, i) => ({ ...m, sortOrder: i })),
  })

  return (
    <ModalWrapper title="Edit Timeline / Milestones" onClose={onClose} onSave={handleSave} saving={saving} size="xl">
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-[10px] font-semibold text-redrose-600 mb-1.5 tracking-widest uppercase">Badge</label>
            <input type="text" value={form.timelineBadge} onChange={e => set('timelineBadge', e.target.value)} className={inputCls} placeholder="Our Journey" />
          </div>
          <div>
            <label className="block text-[10px] font-semibold text-redrose-600 mb-1.5 tracking-widest uppercase">Heading</label>
            <input type="text" value={form.timelineHeading} onChange={e => set('timelineHeading', e.target.value)} className={inputCls} placeholder="Milestones That Define Us" />
          </div>
          <div>
            <label className="block text-[10px] font-semibold text-redrose-600 mb-1.5 tracking-widest uppercase">Subtitle</label>
            <input type="text" value={form.timelineSubtitle} onChange={e => set('timelineSubtitle', e.target.value)} className={inputCls} placeholder="From humble beginnings..." />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-3">
            <label className="text-[10px] font-semibold text-redrose-600 tracking-widest uppercase">Milestones ({milestones.length})</label>
            <button onClick={addMs} className="flex items-center gap-1.5 text-xs font-semibold text-redrose-600 hover:bg-redrose-50 px-3 py-1.5 rounded-lg cursor-pointer">
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" /></svg>
              Add Milestone
            </button>
          </div>
          <div className="space-y-3">
            {milestones.map((m, idx) => (
              <div key={idx} className="border border-gray-200 rounded-xl p-4 bg-gray-50/50">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{m.icon}</span>
                    <span className="text-sm font-bold text-black">{m.year} — {m.title || 'New Milestone'}</span>
                  </div>
                  <button onClick={() => removeMs(idx)} className="p-1.5 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg cursor-pointer">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                  </button>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div>
                    <label className="block text-[10px] font-semibold text-gray-500 mb-1 tracking-widest uppercase">Year</label>
                    <input type="text" value={m.year} onChange={e => updateMs(idx, 'year', e.target.value)} className={inputCls} placeholder="2025" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-semibold text-gray-500 mb-1 tracking-widest uppercase">Title</label>
                    <input type="text" value={m.title} onChange={e => updateMs(idx, 'title', e.target.value)} className={inputCls} placeholder="Milestone title" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-semibold text-gray-500 mb-1 tracking-widest uppercase">Icon (emoji)</label>
                    <input type="text" value={m.icon} onChange={e => updateMs(idx, 'icon', e.target.value)} className={`${inputCls} text-center text-lg`} placeholder="🏁" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-semibold text-gray-500 mb-1 tracking-widest uppercase">Side</label>
                    <select value={m.side} onChange={e => updateMs(idx, 'side', e.target.value)} className={`${inputCls} cursor-pointer`}>
                      <option value="left">Left</option>
                      <option value="right">Right</option>
                    </select>
                  </div>
                  <div className="col-span-2 sm:col-span-4">
                    <label className="block text-[10px] font-semibold text-gray-500 mb-1 tracking-widest uppercase">Description</label>
                    <textarea value={m.description} onChange={e => updateMs(idx, 'description', e.target.value)} className={inputCls} rows={2} placeholder="Describe this milestone..." />
                  </div>
                </div>
              </div>
            ))}
            {milestones.length === 0 && (
              <p className="text-gray-400 text-sm text-center py-6 border-2 border-dashed border-gray-200 rounded-xl">No milestones yet.</p>
            )}
          </div>
        </div>
      </div>
    </ModalWrapper>
  )
}

export default TimelineModal