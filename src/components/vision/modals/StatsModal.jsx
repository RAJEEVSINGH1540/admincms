// src/components/vision/modals/StatsModal.jsx
import { useState } from 'react'
import ModalWrapper from './ModalWrapper'

const StatsModal = ({ data, onSave, onClose, saving }) => {
  const [form, setForm] = useState({
    statsBadge: data?.statsBadge || '',
    statsHeading: data?.statsHeading || '',
    statsSubtitle: data?.statsSubtitle || '',
  })
  const [stats, setStats] = useState(data?.stats?.map(s => ({ ...s })) || [])

  const set = (key, val) => setForm(p => ({ ...p, [key]: val }))
  const inputCls = 'w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm text-black focus:outline-none focus:ring-2 focus:ring-redrose-600/20 focus:border-redrose-600 transition-all'

  const updateStat = (i, key, val) => setStats(p => p.map((x, idx) => idx === i ? { ...x, [key]: val } : x))
  const addStat = () => setStats(p => [...p, { value: 0, suffix: '+', prefix: '', label: '', description: '', iconName: 'building', sortOrder: p.length }])
  const removeStat = (i) => setStats(p => p.filter((_, idx) => idx !== i))

  const handleSave = () => onSave({
    ...form,
    stats: stats.map((s, i) => ({ ...s, sortOrder: i })),
  })

  return (
    <ModalWrapper title="Edit Stats / Numbers" onClose={onClose} onSave={handleSave} saving={saving} size="xl">
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-[10px] font-semibold text-redrose-600 mb-1.5 tracking-widest uppercase">Badge</label>
            <input type="text" value={form.statsBadge} onChange={e => set('statsBadge', e.target.value)} className={inputCls} placeholder="Numbers That Speak" />
          </div>
          <div>
            <label className="block text-[10px] font-semibold text-redrose-600 mb-1.5 tracking-widest uppercase">Heading</label>
            <input type="text" value={form.statsHeading} onChange={e => set('statsHeading', e.target.value)} className={inputCls} placeholder="Impact in Numbers" />
          </div>
          <div>
            <label className="block text-[10px] font-semibold text-redrose-600 mb-1.5 tracking-widest uppercase">Subtitle</label>
            <input type="text" value={form.statsSubtitle} onChange={e => set('statsSubtitle', e.target.value)} className={inputCls} placeholder="Our track record..." />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-3">
            <label className="text-[10px] font-semibold text-redrose-600 tracking-widest uppercase">Stats ({stats.length})</label>
            <button onClick={addStat} className="flex items-center gap-1.5 text-xs font-semibold text-redrose-600 hover:bg-redrose-50 px-3 py-1.5 rounded-lg cursor-pointer">
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" /></svg>
              Add Stat
            </button>
          </div>
          <div className="space-y-3">
            {stats.map((s, idx) => (
              <div key={idx} className="border border-gray-200 rounded-xl p-4 bg-gray-50/50">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] bg-redrose-600 text-white w-5 h-5 rounded-full flex items-center justify-center font-bold">{idx + 1}</span>
                    <span className="text-sm font-bold text-black">{s.prefix}{s.value}{s.suffix} — {s.label || 'New Stat'}</span>
                  </div>
                  <button onClick={() => removeStat(idx)} className="p-1.5 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg cursor-pointer">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                  </button>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                  <div>
                    <label className="block text-[10px] font-semibold text-gray-500 mb-1 tracking-widest uppercase">Value</label>
                    <input type="number" value={s.value} onChange={e => updateStat(idx, 'value', parseInt(e.target.value) || 0)} className={inputCls} />
                  </div>
                  <div>
                    <label className="block text-[10px] font-semibold text-gray-500 mb-1 tracking-widest uppercase">Prefix</label>
                    <input type="text" value={s.prefix} onChange={e => updateStat(idx, 'prefix', e.target.value)} className={inputCls} placeholder="$" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-semibold text-gray-500 mb-1 tracking-widest uppercase">Suffix</label>
                    <input type="text" value={s.suffix} onChange={e => updateStat(idx, 'suffix', e.target.value)} className={inputCls} placeholder="+" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-semibold text-gray-500 mb-1 tracking-widest uppercase">Label</label>
                    <input type="text" value={s.label} onChange={e => updateStat(idx, 'label', e.target.value)} className={inputCls} placeholder="Projects" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-semibold text-gray-500 mb-1 tracking-widest uppercase">Description</label>
                    <input type="text" value={s.description} onChange={e => updateStat(idx, 'description', e.target.value)} className={inputCls} placeholder="Short desc" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-semibold text-gray-500 mb-1 tracking-widest uppercase">Icon Name</label>
                    <input type="text" value={s.iconName} onChange={e => updateStat(idx, 'iconName', e.target.value)} className={inputCls} placeholder="building" />
                  </div>
                </div>
              </div>
            ))}
            {stats.length === 0 && (
              <p className="text-gray-400 text-sm text-center py-6 border-2 border-dashed border-gray-200 rounded-xl">No stats yet.</p>
            )}
          </div>
        </div>
      </div>
    </ModalWrapper>
  )
}

export default StatsModal