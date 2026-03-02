// src/components/mediaEvents/modals/CTAModal.jsx
import { useState } from 'react'
import ModalWrapper from './ModalWrapper'
import RichTextEditor from '../../editor/RichTextEditor'

const CTAModal = ({ data, onSave, onClose, saving }) => {
  const [form, setForm] = useState({ ctaHeading: data?.ctaHeading || '', ctaHighlightText: data?.ctaHighlightText || '', ctaDescription: data?.ctaDescription || '', ctaButtonText: data?.ctaButtonText || '', ctaPlaceholder: data?.ctaPlaceholder || '' })
  const set = (k, v) => setForm(p => ({ ...p, [k]: v }))
  const cls = 'w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm text-black focus:outline-none focus:ring-2 focus:ring-redrose-600/20 focus:border-redrose-600 transition-all'

  return (
    <ModalWrapper title="Edit Newsletter CTA" onClose={onClose} onSave={() => onSave(form)} saving={saving}>
      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div><label className="block text-[10px] font-semibold text-redrose-600 mb-1.5 tracking-widest uppercase">Heading</label><input type="text" value={form.ctaHeading} onChange={e => set('ctaHeading', e.target.value)} className={cls} placeholder="Stay" /></div>
          <div><label className="block text-[10px] font-semibold text-redrose-600 mb-1.5 tracking-widest uppercase">Highlight Text</label><input type="text" value={form.ctaHighlightText} onChange={e => set('ctaHighlightText', e.target.value)} className={cls} placeholder="Connected" /></div>
        </div>
        <div><label className="block text-[10px] font-semibold text-redrose-600 mb-1.5 tracking-widest uppercase">Description</label><RichTextEditor value={form.ctaDescription} onChange={v => set('ctaDescription', v)} placeholder="Subscribe..." height="80px" /></div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div><label className="block text-[10px] font-semibold text-redrose-600 mb-1.5 tracking-widest uppercase">Button Text</label><input type="text" value={form.ctaButtonText} onChange={e => set('ctaButtonText', e.target.value)} className={cls} /></div>
          <div><label className="block text-[10px] font-semibold text-redrose-600 mb-1.5 tracking-widest uppercase">Input Placeholder</label><input type="text" value={form.ctaPlaceholder} onChange={e => set('ctaPlaceholder', e.target.value)} className={cls} /></div>
        </div>
      </div>
    </ModalWrapper>
  )
}
export default CTAModal