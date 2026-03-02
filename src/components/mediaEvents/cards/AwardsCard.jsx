// src/components/mediaEvents/cards/AwardsCard.jsx
import SectionHeader from './SectionHeader'
const AwardsCard = ({ data, onEdit, disabled }) => (
  <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
    <SectionHeader title={`Awards (${data?.awards?.length || 0})`} onEdit={onEdit} disabled={disabled} />
    <div className="p-4 sm:p-6">
      {data?.awards?.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">{data.awards.map((a, idx) => (
          <div key={idx} className="border border-gray-100 rounded-xl p-3 text-center" style={{ borderTopWidth: '3px', borderTopColor: a.accentColor || '#e5e7eb' }}>
            <p className="text-xs font-bold text-redrose-600">{a.year}</p>
            <p className="text-sm font-bold text-black mt-1 truncate">{a.title}</p>
            <p className="text-[10px] text-gray-500 mt-1">{a.organization}</p>
          </div>
        ))}</div>
      ) : <p className="text-gray-400 italic text-sm text-center py-8">No awards. Click edit to add.</p>}
    </div>
  </div>
)
export default AwardsCard