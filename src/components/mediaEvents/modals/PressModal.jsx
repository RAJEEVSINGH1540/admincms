// src/components/mediaEvents/modals/PressModal.jsx
import { useState } from 'react'
import ModalWrapper from './ModalWrapper'
import ColorPicker from '../../common/ColorPicker'

const PressModal = ({ data, onSave, onClose, saving }) => {
  const [form, setForm] = useState({ pressBadge: data?.pressBadge || '', pressHeading: data?.pressHeading || '', pressSubtitle: data?.pressSubtitle || '' })
  const [items, setItems] = useState(data?.pressReleases?.map(p => ({ ...p })) || [])
  const set = (k, v) => setForm(p => ({ ...p, [k]: v }))
  const cls = 'w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm text-black focus:outline-none focus:ring-2 focus:ring-redrose-600/20 focus:border-redrose-600 transition-all'
  const upd = (i, k, v) => setItems(p => p.map((x, idx) => idx === i ? { ...x, [k]: v } : x))
  const add = () => setItems(p => [...p, { title: '', summary: '', date: '', source: '', sourceUrl: '', imageUrl: '', category: 'News', tagColor: '#3b82f6', sortOrder: p.length }])
  const rm = (i) => setItems(p => p.filter((_, idx) => idx !== i))

  return (
    <ModalWrapper title="Edit Press Releases" onClose={onClose} onSave={() => onSave({ ...form, pressReleases: items.map((x, i) => ({ ...x, sortOrder: i })) })} saving={saving} size="xl">
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div><label className="block text-[10px] font-semibold text-redrose-600 mb-1.5 tracking-widest uppercase">Badge</label><input type="text" value={form.pressBadge} onChange={e => set('pressBadge', e.target.value)} className={cls} /></div>
          <div><label className="block text-[10px] font-semibold text-redrose-600 mb-1.5 tracking-widest uppercase">Heading</label><input type="text" value={form.pressHeading} onChange={e => set('pressHeading', e.target.value)} className={cls} /></div>
          <div><label className="block text-[10px] font-semibold text-redrose-600 mb-1.5 tracking-widest uppercase">Subtitle</label><input type="text" value={form.pressSubtitle} onChange={e => set('pressSubtitle', e.target.value)} className={cls} /></div>
        </div>
        <div>
          <div className="flex items-center justify-between mb-3">
            <label className="text-[10px] font-semibold text-redrose-600 tracking-widest uppercase">Press Releases ({items.length})</label>
            <button onClick={add} className="flex items-center gap-1.5 text-xs font-semibold text-redrose-600 hover:bg-redrose-50 px-3 py-1.5 rounded-lg cursor-pointer"><svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" /></svg>Add</button>
          </div>
          <div className="space-y-4">
            {items.map((p, idx) => (
              <div key={idx} className="border border-gray-200 rounded-xl overflow-hidden">
                <div className="flex items-center justify-between px-4 py-3 bg-gray-50 border-b border-gray-200">
                  <div className="flex items-center gap-2"><span className="text-[10px] bg-redrose-600 text-white w-5 h-5 rounded-full flex items-center justify-center font-bold">{idx + 1}</span><span className="text-sm font-bold text-black truncate max-w-[200px]">{p.title || 'New Release'}</span></div>
                  <button onClick={() => rm(idx)} className="p-1.5 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg cursor-pointer"><svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg></button>
                </div>
                <div className="p-4 space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div><label className="block text-[10px] font-semibold text-gray-500 mb-1 tracking-widest uppercase">Title</label><input type="text" value={p.title} onChange={e => upd(idx, 'title', e.target.value)} className={cls} /></div>
                    <div><label className="block text-[10px] font-semibold text-gray-500 mb-1 tracking-widest uppercase">Date</label><input type="text" value={p.date} onChange={e => upd(idx, 'date', e.target.value)} className={cls} placeholder="Dec 15, 2024" /></div>
                  </div>
                  <div><label className="block text-[10px] font-semibold text-gray-500 mb-1 tracking-widest uppercase">Summary</label><textarea value={p.summary} onChange={e => upd(idx, 'summary', e.target.value)} className={cls} rows={2} /></div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div><label className="block text-[10px] font-semibold text-gray-500 mb-1 tracking-widest uppercase">Source</label><input type="text" value={p.source} onChange={e => upd(idx, 'source', e.target.value)} className={cls} /></div>
                    <div><label className="block text-[10px] font-semibold text-gray-500 mb-1 tracking-widest uppercase">Source URL</label><input type="url" value={p.sourceUrl} onChange={e => upd(idx, 'sourceUrl', e.target.value)} className={cls} /></div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div><label className="block text-[10px] font-semibold text-gray-500 mb-1 tracking-widest uppercase">Image URL</label><input type="url" value={p.imageUrl} onChange={e => upd(idx, 'imageUrl', e.target.value)} className={cls} /></div>
                    <div><label className="block text-[10px] font-semibold text-gray-500 mb-1 tracking-widest uppercase">Category</label><input type="text" value={p.category} onChange={e => upd(idx, 'category', e.target.value)} className={cls} /></div>
                    <ColorPicker label="Tag Color" value={p.tagColor} onChange={v => upd(idx, 'tagColor', v)} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </ModalWrapper>
  )
}
export default PressModal