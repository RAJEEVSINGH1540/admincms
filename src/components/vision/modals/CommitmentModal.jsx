// src/components/vision/modals/CommitmentModal.jsx
import { useState } from 'react'
import ModalWrapper from './ModalWrapper'
import RichTextEditor from '../../editor/RichTextEditor'

const CommitmentModal = ({ data, onSave, onClose, saving }) => {
  const [form, setForm] = useState({
    commitmentBadge: data?.commitmentBadge || '',
    commitmentHeading: data?.commitmentHeading || '',
    commitmentSubtitle: data?.commitmentSubtitle || '',
    commitmentQuote: data?.commitmentQuote || '',
    commitmentQuoteAuthor: data?.commitmentQuoteAuthor || '',
  })
  const [commitments, setCommitments] = useState(data?.commitments?.map(c => ({ ...c, items: [...(c.items || [])] })) || [])

  const set = (key, val) => setForm(p => ({ ...p, [key]: val }))
  const inputCls = 'w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm text-black focus:outline-none focus:ring-2 focus:ring-redrose-600/20 focus:border-redrose-600 transition-all'

  const updateCommitment = (i, key, val) => setCommitments(p => p.map((x, idx) => idx === i ? { ...x, [key]: val } : x))
  const addCommitment = () => setCommitments(p => [...p, { title: '', description: '', iconName: 'user', items: [], sortOrder: p.length }])
  const removeCommitment = (i) => setCommitments(p => p.filter((_, idx) => idx !== i))

  const addItem = (ci) => setCommitments(p => p.map((c, i) => i === ci ? { ...c, items: [...c.items, ''] } : c))
  const updateItem = (ci, ii, val) => setCommitments(p => p.map((c, i) => i === ci ? { ...c, items: c.items.map((item, j) => j === ii ? val : item) } : c))
  const removeItem = (ci, ii) => setCommitments(p => p.map((c, i) => i === ci ? { ...c, items: c.items.filter((_, j) => j !== ii) } : c))

  const handleSave = () => onSave({
    ...form,
    commitments: commitments.map((c, i) => ({ ...c, sortOrder: i })),
  })

  return (
    <ModalWrapper title="Edit Commitments" onClose={onClose} onSave={handleSave} saving={saving} size="xl">
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-[10px] font-semibold text-redrose-600 mb-1.5 tracking-widest uppercase">Badge</label>
            <input type="text" value={form.commitmentBadge} onChange={e => set('commitmentBadge', e.target.value)} className={inputCls} placeholder="Our Commitments" />
          </div>
          <div>
            <label className="block text-[10px] font-semibold text-redrose-600 mb-1.5 tracking-widest uppercase">Heading</label>
            <input type="text" value={form.commitmentHeading} onChange={e => set('commitmentHeading', e.target.value)} className={inputCls} placeholder="Promises We Keep" />
          </div>
          <div>
            <label className="block text-[10px] font-semibold text-redrose-600 mb-1.5 tracking-widest uppercase">Subtitle</label>
            <input type="text" value={form.commitmentSubtitle} onChange={e => set('commitmentSubtitle', e.target.value)} className={inputCls} placeholder="Our commitments..." />
          </div>
        </div>

        <div>
          <label className="block text-[10px] font-semibold text-redrose-600 mb-1.5 tracking-widest uppercase">Quote</label>
          <RichTextEditor value={form.commitmentQuote} onChange={v => set('commitmentQuote', v)} placeholder="Our greatest construction..." height="80px" />
        </div>
        <div>
          <label className="block text-[10px] font-semibold text-redrose-600 mb-1.5 tracking-widest uppercase">Quote Author</label>
          <input type="text" value={form.commitmentQuoteAuthor} onChange={e => set('commitmentQuoteAuthor', e.target.value)} className={inputCls} placeholder="— Leadership Team, Colossal Construction" />
        </div>

        <div>
          <div className="flex items-center justify-between mb-3">
            <label className="text-[10px] font-semibold text-redrose-600 tracking-widest uppercase">Commitment Tabs ({commitments.length})</label>
            <button onClick={addCommitment} className="flex items-center gap-1.5 text-xs font-semibold text-redrose-600 hover:bg-redrose-50 px-3 py-1.5 rounded-lg cursor-pointer">
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" /></svg>
              Add Tab
            </button>
          </div>
          <div className="space-y-4">
            {commitments.map((c, idx) => (
              <div key={idx} className="border border-gray-200 rounded-xl p-4 bg-gray-50/50">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] bg-redrose-600 text-white w-5 h-5 rounded-full flex items-center justify-center font-bold">{idx + 1}</span>
                    <span className="text-sm font-bold text-black">{c.title || 'New Commitment'}</span>
                  </div>
                  <button onClick={() => removeCommitment(idx)} className="p-1.5 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg cursor-pointer">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                  <div>
                    <label className="block text-[10px] font-semibold text-gray-500 mb-1 tracking-widest uppercase">Title</label>
                    <input type="text" value={c.title} onChange={e => updateCommitment(idx, 'title', e.target.value)} className={inputCls} placeholder="To Our Clients" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-semibold text-gray-500 mb-1 tracking-widest uppercase">Icon Name</label>
                    <input type="text" value={c.iconName} onChange={e => updateCommitment(idx, 'iconName', e.target.value)} className={inputCls} placeholder="user / globe / heart" />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-[10px] font-semibold text-gray-500 mb-1 tracking-widest uppercase">Description</label>
                    <textarea value={c.description} onChange={e => updateCommitment(idx, 'description', e.target.value)} className={inputCls} rows={2} placeholder="We promise transparent..." />
                  </div>
                </div>
                {/* Checklist Items */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-[10px] font-semibold text-gray-500 tracking-widest uppercase">Checklist Items ({c.items?.length || 0})</label>
                    <button onClick={() => addItem(idx)} className="text-[10px] text-redrose-600 font-bold hover:bg-redrose-50 px-2 py-1 rounded cursor-pointer">+ Add Item</button>
                  </div>
                  <div className="space-y-1.5">
                    {c.items?.map((item, ii) => (
                      <div key={ii} className="flex items-center gap-2">
                        <svg className="w-3.5 h-3.5 text-green-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                        <input type="text" value={item} onChange={e => updateItem(idx, ii, e.target.value)} className={`flex-1 ${inputCls} py-1.5`} placeholder="Checklist item..." />
                        <button onClick={() => removeItem(idx, ii)} className="p-1 text-red-400 hover:text-red-600 cursor-pointer">
                          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
            {commitments.length === 0 && (
              <p className="text-gray-400 text-sm text-center py-6 border-2 border-dashed border-gray-200 rounded-xl">No commitments yet.</p>
            )}
          </div>
        </div>
      </div>
    </ModalWrapper>
  )
}

export default CommitmentModal