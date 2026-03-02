// src/components/mediaEvents/cards/CTACard.jsx
import SectionHeader from './SectionHeader'
const CTACard = ({ data, onEdit, disabled }) => (
  <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
    <SectionHeader title="Newsletter CTA Section" onEdit={onEdit} disabled={disabled} />
    <div className="p-4 sm:p-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {[{ l: 'Heading', v: data?.ctaHeading }, { l: 'Highlight', v: data?.ctaHighlightText }, { l: 'Button Text', v: data?.ctaButtonText }, { l: 'Placeholder', v: data?.ctaPlaceholder }].map((i, idx) => (
          <div key={idx}><p className="text-[10px] text-redrose-600 font-semibold tracking-widest uppercase mb-1">{i.l}</p><p className="text-sm text-gray-700 font-medium">{i.v || <span className="text-gray-300 italic">Not set</span>}</p></div>
        ))}
      </div>
    </div>
  </div>
)
export default CTACard