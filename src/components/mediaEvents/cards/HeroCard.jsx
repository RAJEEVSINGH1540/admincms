// src/components/mediaEvents/cards/HeroCard.jsx
import SectionHeader from './SectionHeader'
const HeroCard = ({ data, onEdit, disabled }) => (
  <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
    <SectionHeader title="Hero Section" onEdit={onEdit} disabled={disabled} />
    <div className="p-4 sm:p-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {[{ l: 'Badge', v: data?.heroBadgeText }, { l: 'Heading', v: data?.heroHeading1 }, { l: 'Highlight', v: data?.heroHighlightWord }, { l: 'Scroll Text', v: data?.heroScrollText }].map((i, idx) => (
          <div key={idx}><p className="text-[10px] text-redrose-600 font-semibold tracking-widest uppercase mb-1">{i.l}</p><p className="text-sm text-gray-700 font-medium">{i.v || <span className="text-gray-300 italic">Not set</span>}</p></div>
        ))}
      </div>
      {data?.heroSubtitle && <div className="mt-4 pt-4 border-t border-gray-100"><p className="text-[10px] text-redrose-600 font-semibold tracking-widest uppercase mb-1">Subtitle</p><div className="text-sm text-gray-600 prose prose-sm max-w-none" dangerouslySetInnerHTML={{ __html: data.heroSubtitle }} /></div>}
    </div>
  </div>
)
export default HeroCard