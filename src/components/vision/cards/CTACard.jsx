// src/components/vision/cards/CTACard.jsx
import SectionHeader from './SectionHeader'

const CTACard = ({ data, onEdit, disabled }) => (
  <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
    <SectionHeader title="Call to Action Section" onEdit={onEdit} disabled={disabled} />
    <div className="p-4 sm:p-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {[
          { label: 'Heading', value: data?.ctaHeading1 },
          { label: 'Highlight Text', value: data?.ctaHighlightText },
          { label: 'Primary Button', value: data?.ctaPrimaryButtonText },
          { label: 'Primary Link', value: data?.ctaPrimaryButtonLink },
          { label: 'Secondary Button', value: data?.ctaSecondaryButtonText },
          { label: 'Secondary Link', value: data?.ctaSecondaryButtonLink },
          { label: 'Trust Label', value: data?.ctaTrustLabel },
        ].map((item, idx) => (
          <div key={idx}>
            <p className="text-[10px] text-redrose-600 font-semibold tracking-widest uppercase mb-1">{item.label}</p>
            <p className="text-sm text-gray-700 font-medium break-all">{item.value || <span className="text-gray-300 italic">Not set</span>}</p>
          </div>
        ))}
      </div>
      {data?.ctaDescription && (
        <div className="mt-4 pt-4 border-t border-gray-100">
          <p className="text-[10px] text-redrose-600 font-semibold tracking-widest uppercase mb-1">Description</p>
          <div className="text-sm text-gray-600 prose prose-sm max-w-none" dangerouslySetInnerHTML={{ __html: data.ctaDescription }} />
        </div>
      )}
      {/* Trust Badges */}
      {data?.trustBadges?.length > 0 && (
        <div className="mt-4 pt-4 border-t border-gray-100">
          <p className="text-[10px] text-redrose-600 font-semibold tracking-widest uppercase mb-2">Trust Badges ({data.trustBadges.length})</p>
          <div className="flex flex-wrap gap-2">
            {data.trustBadges.map((b, idx) => (
              <span key={idx} className="text-xs bg-gray-100 text-gray-700 px-3 py-1 rounded-full font-medium">{b.name}</span>
            ))}
          </div>
        </div>
      )}
    </div>
  </div>
)

export default CTACard