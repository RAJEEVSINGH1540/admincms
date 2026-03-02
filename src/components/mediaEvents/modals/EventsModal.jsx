// src/components/mediaEvents/modals/EventsModal.jsx
import { useState } from 'react'
import ModalWrapper from './ModalWrapper'
import ColorPicker from '../../common/ColorPicker'

const EventsModal = ({ data, onSave, onClose, saving }) => {
  const [form, setForm] = useState({ eventsBadge: data?.eventsBadge || '', eventsHeading: data?.eventsHeading || '', eventsSubtitle: data?.eventsSubtitle || '' })
  const [items, setItems] = useState(data?.events?.map(e => ({ ...e })) || [])
  const set = (k, v) => setForm(p => ({ ...p, [k]: v }))
  const cls = 'w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm text-black focus:outline-none focus:ring-2 focus:ring-redrose-600/20 focus:border-redrose-600 transition-all'
  const upd = (i, k, v) => setItems(p => p.map((x, idx) => idx === i ? { ...x, [k]: v } : x))
  const add = () => setItems(p => [...p, { title: '', description: '', date: '', time: '', location: '', imageUrl: '', status: 'upcoming', statusColor: '#3b82f6', registerUrl: '', sortOrder: p.length }])
  const rm = (i) => setItems(p => p.filter((_, idx) => idx !== i))

  return (
    <ModalWrapper title="Edit Events" onClose={onClose} onSave={() => onSave({ ...form, events: items.map((x, i) => ({ ...x, sortOrder: i })) })} saving={saving} size="xl">
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div><label className="block text-[10px] font-semibold text-redrose-600 mb-1.5 tracking-widest uppercase">Badge</label><input type="text" value={form.eventsBadge} onChange={e => set('eventsBadge', e.target.value)} className={cls} /></div>
          <div><label className="block text-[10px] font-semibold text-redrose-600 mb-1.5 tracking-widest uppercase">Heading</label><input type="text" value={form.eventsHeading} onChange={e => set('eventsHeading', e.target.value)} className={cls} /></div>
          <div><label className="block text-[10px] font-semibold text-redrose-600 mb-1.5 tracking-widest uppercase">Subtitle</label><input type="text" value={form.eventsSubtitle} onChange={e => set('eventsSubtitle', e.target.value)} className={cls} /></div>
        </div>
        <div>
          <div className="flex items-center justify-between mb-3">
            <label className="text-[10px] font-semibold text-redrose-600 tracking-widest uppercase">Events ({items.length})</label>
            <button onClick={add} className="flex items-center gap-1.5 text-xs font-semibold text-redrose-600 hover:bg-redrose-50 px-3 py-1.5 rounded-lg cursor-pointer"><svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" /></svg>Add</button>
          </div>
          <div className="space-y-4">
            {items.map((e, idx) => (
              <div key={idx} className="border border-gray-200 rounded-xl overflow-hidden">
                <div className="flex items-center justify-between px-4 py-3 bg-gray-50 border-b border-gray-200">
                  <div className="flex items-center gap-2"><span className="text-[10px] bg-redrose-600 text-white w-5 h-5 rounded-full flex items-center justify-center font-bold">{idx + 1}</span><span className="text-sm font-bold text-black truncate max-w-[200px]">{e.title || 'New Event'}</span></div>
                  <button onClick={() => rm(idx)} className="p-1.5 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg cursor-pointer"><svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg></button>
                </div>
                <div className="p-4 space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div><label className="block text-[10px] font-semibold text-gray-500 mb-1 tracking-widest uppercase">Title</label><input type="text" value={e.title} onChange={ev => upd(idx, 'title', ev.target.value)} className={cls} /></div>
                    <div><label className="block text-[10px] font-semibold text-gray-500 mb-1 tracking-widest uppercase">Date</label><input type="text" value={e.date} onChange={ev => upd(idx, 'date', ev.target.value)} className={cls} placeholder="March 15-17, 2025" /></div>
                  </div>
                  <div><label className="block text-[10px] font-semibold text-gray-500 mb-1 tracking-widest uppercase">Description</label><textarea value={e.description} onChange={ev => upd(idx, 'description', ev.target.value)} className={cls} rows={2} /></div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div><label className="block text-[10px] font-semibold text-gray-500 mb-1 tracking-widest uppercase">Time</label><input type="text" value={e.time} onChange={ev => upd(idx, 'time', ev.target.value)} className={cls} /></div>
                    <div><label className="block text-[10px] font-semibold text-gray-500 mb-1 tracking-widest uppercase">Location</label><input type="text" value={e.location} onChange={ev => upd(idx, 'location', ev.target.value)} className={cls} /></div>
                    <div><label className="block text-[10px] font-semibold text-gray-500 mb-1 tracking-widest uppercase">Image URL</label><input type="url" value={e.imageUrl} onChange={ev => upd(idx, 'imageUrl', ev.target.value)} className={cls} /></div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div><label className="block text-[10px] font-semibold text-gray-500 mb-1 tracking-widest uppercase">Status</label>
                      <select value={e.status} onChange={ev => upd(idx, 'status', ev.target.value)} className={`${cls} cursor-pointer`}>
                        <option value="upcoming">Upcoming</option><option value="ongoing">Ongoing</option><option value="completed">Completed</option>
                      </select></div>
                    <ColorPicker label="Status Color" value={e.statusColor} onChange={v => upd(idx, 'statusColor', v)} />
                    <div><label className="block text-[10px] font-semibold text-gray-500 mb-1 tracking-widest uppercase">Register URL</label><input type="url" value={e.registerUrl} onChange={ev => upd(idx, 'registerUrl', ev.target.value)} className={cls} /></div>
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
export default EventsModal