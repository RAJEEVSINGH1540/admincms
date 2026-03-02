// src/components/mediaEvents/modals/HeroModal.jsx
import { useState } from 'react'
import ModalWrapper from './ModalWrapper'
import RichTextEditor from '../../editor/RichTextEditor'
const HeroModal = ({ data, onSave, onClose, saving }) => {
  const [form, setForm] = useState({ heroBadgeText: data?.heroBadgeText || '', heroHeading1: data?.heroHeading1 || '', heroHighlightWord: data?.heroHighlightWord || '', heroSubtitle: data?.heroSubtitle || '', heroScrollText: data?.heroScrollText || '' })
  const set = (k, v) => setForm(p => ({ ...p, [k]: v }))
  const cls = 'w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm text-black focus:outline-none focus:ring-2 focus:ring-redrose-600/20 focus:border-redrose-600 transition-all'
  return (
    <ModalWrapper title="Edit Hero Section" onClose={onClose} onSave={() => onSave(form)} saving={saving}>
      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div><label className="block text-[10px] font-semibold text-redrose-600 mb-1.5 tracking-widest uppercase">Badge</label><input type="text" value={form.heroBadgeText} onChange={e => set('heroBadgeText', e.target.value)} className={cls} placeholder="Media & Events" /></div>
          <div><label className="block text-[10px] font-semibold text-redrose-600 mb-1.5 tracking-widest uppercase">Heading</label><input type="text" value={form.heroHeading1} onChange={e => set('heroHeading1', e.target.value)} className={cls} placeholder="In the" /></div>
          <div><label className="block text-[10px] font-semibold text-redrose-600 mb-1.5 tracking-widest uppercase">Highlight Word</label><input type="text" value={form.heroHighlightWord} onChange={e => set('heroHighlightWord', e.target.value)} className={cls} placeholder="Spotlight" /></div>
        </div>
        <div><label className="block text-[10px] font-semibold text-redrose-600 mb-1.5 tracking-widest uppercase">Subtitle</label><RichTextEditor value={form.heroSubtitle} onChange={v => set('heroSubtitle', v)} placeholder="Stay informed..." height="100px" /></div>
        <div><label className="block text-[10px] font-semibold text-redrose-600 mb-1.5 tracking-widest uppercase">Scroll Text</label><input type="text" value={form.heroScrollText} onChange={e => set('heroScrollText', e.target.value)} className={cls} placeholder="Explore Updates" /></div>
      </div>
    </ModalWrapper>
  )
}
export default HeroModal