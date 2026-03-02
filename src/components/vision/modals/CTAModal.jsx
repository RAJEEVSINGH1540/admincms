// src/components/vision/modals/CTAModal.jsx
import { useState } from 'react'
import ModalWrapper from './ModalWrapper'
import RichTextEditor from '../../editor/RichTextEditor'

const CTAModal = ({ data, onSave, onClose, saving }) => {
  const [form, setForm] = useState({
    ctaHeading1: data?.ctaHeading1 || '',
    ctaHighlightText: data?.ctaHighlightText || '',
    ctaDescription: data?.ctaDescription || '',
    ctaPrimaryButtonText: data?.ctaPrimaryButtonText || '',
    ctaPrimaryButtonLink: data?.ctaPrimaryButtonLink || '',
    ctaSecondaryButtonText: data?.ctaSecondaryButtonText || '',
    ctaSecondaryButtonLink: data?.ctaSecondaryButtonLink || '',
    ctaTrustLabel: data?.ctaTrustLabel || '',
  })
  const [badges, setBadges] = useState(data?.trustBadges?.map(b => ({ ...b })) || [])

  const set = (key, val) => setForm(p => ({ ...p, [key]: val }))
  const inputCls = 'w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm text-black focus:outline-none focus:ring-2 focus:ring-redrose-600/20 focus:border-redrose-600 transition-all'

  const updateBadge = (i, val) => setBadges(p => p.map((b, idx) => idx === i ? { ...b, name: val } : b))
  const addBadge = () => setBadges(p => [...p, { name: '', sortOrder: p.length }])
  const removeBadge = (i) => setBadges(p => p.filter((_, idx) => idx !== i))

  const handleSave = () => onSave({
    ...form,
    trustBadges: badges.map((b, i) => ({ ...b, sortOrder: i })),
  })

  return (
    <ModalWrapper title="Edit Call to Action" onClose={onClose} onSave={handleSave} saving={saving} size="lg">
      <div className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-[10px] font-semibold text-redrose-600 mb-1.5 tracking-widest uppercase">Heading Line 1</label>
            <input type="text" value={form.ctaHeading1} onChange={e => set('ctaHeading1', e.target.value)} className={inputCls} placeholder="Ready to Build" />
          </div>
          <div>
            <label className="block text-[10px] font-semibold text-redrose-600 mb-1.5 tracking-widest uppercase">Highlight Text</label>
            <input type="text" value={form.ctaHighlightText} onChange={e => set('ctaHighlightText', e.target.value)} className={inputCls} placeholder="Something Extraordinary?" />
          </div>
        </div>
        <div>
          <label className="block text-[10px] font-semibold text-redrose-600 mb-1.5 tracking-widest uppercase">Description</label>
          <RichTextEditor value={form.ctaDescription} onChange={v => set('ctaDescription', v)} placeholder="Whether it's a towering..." height="80px" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-[10px] font-semibold text-redrose-600 mb-1.5 tracking-widest uppercase">Primary Button Text</label>
            <input type="text" value={form.ctaPrimaryButtonText} onChange={e => set('ctaPrimaryButtonText', e.target.value)} className={inputCls} placeholder="Start Your Project" />
          </div>
          <div>
            <label className="block text-[10px] font-semibold text-redrose-600 mb-1.5 tracking-widest uppercase">Primary Button Link</label>
            <input type="text" value={form.ctaPrimaryButtonLink} onChange={e => set('ctaPrimaryButtonLink', e.target.value)} className={inputCls} placeholder="#contact" />
          </div>
          <div>
            <label className="block text-[10px] font-semibold text-redrose-600 mb-1.5 tracking-widest uppercase">Secondary Button Text</label>
            <input type="text" value={form.ctaSecondaryButtonText} onChange={e => set('ctaSecondaryButtonText', e.target.value)} className={inputCls} placeholder="View Our Portfolio" />
          </div>
          <div>
            <label className="block text-[10px] font-semibold text-redrose-600 mb-1.5 tracking-widest uppercase">Secondary Button Link</label>
            <input type="text" value={form.ctaSecondaryButtonLink} onChange={e => set('ctaSecondaryButtonLink', e.target.value)} className={inputCls} placeholder="#gallery" />
          </div>
        </div>

        {/* Trust Badges */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <div>
              <label className="block text-[10px] font-semibold text-redrose-600 tracking-widest uppercase">Trust Label</label>
              <input type="text" value={form.ctaTrustLabel} onChange={e => set('ctaTrustLabel', e.target.value)} className={`${inputCls} mt-1.5`} placeholder="Trusted & Certified By" />
            </div>
            <button onClick={addBadge} className="flex items-center gap-1.5 text-xs font-semibold text-redrose-600 hover:bg-redrose-50 px-3 py-1.5 rounded-lg cursor-pointer">
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" /></svg>
              Add Badge
            </button>
          </div>
          <div className="space-y-2 mt-3">
            {badges.map((b, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <span className="text-[10px] bg-gray-200 text-gray-600 w-5 h-5 rounded-full flex items-center justify-center font-bold shrink-0">{idx + 1}</span>
                <input type="text" value={b.name} onChange={e => updateBadge(idx, e.target.value)} className={`flex-1 ${inputCls}`} placeholder="ISO 9001" />
                <button onClick={() => removeBadge(idx)} className="p-1.5 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg cursor-pointer">
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
              </div>
            ))}
            {badges.length === 0 && (
              <p className="text-gray-400 text-sm text-center py-4 border-2 border-dashed border-gray-200 rounded-xl">No trust badges yet.</p>
            )}
          </div>
        </div>
      </div>
    </ModalWrapper>
  )
}

export default CTAModal