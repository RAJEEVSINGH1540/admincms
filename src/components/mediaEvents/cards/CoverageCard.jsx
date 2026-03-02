// src/components/mediaEvents/cards/CoverageCard.jsx
import SectionHeader from './SectionHeader'
const CoverageCard = ({ data, onEdit, disabled }) => (
  <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
    <SectionHeader title={`Media Coverage (${data?.coverages?.length || 0})`} onEdit={onEdit} disabled={disabled} />
    <div className="p-4 sm:p-6">
      {data?.coverages?.length > 0 ? (
        <div className="space-y-2">{data.coverages.map((c, idx) => (
          <div key={idx} className="flex items-center gap-3 bg-gray-50 rounded-xl px-4 py-3 border border-gray-100">
            <div className="w-10 h-10 bg-gray-200 rounded-lg flex items-center justify-center shrink-0"><span className="text-[10px] font-bold text-gray-500">{c.outlet?.charAt(0)}</span></div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold text-black truncate">{c.title}</p>
              <p className="text-[10px] text-gray-500">{c.outlet} · {c.date}</p>
            </div>
          </div>
        ))}</div>
      ) : <p className="text-gray-400 italic text-sm text-center py-8">No media coverage. Click edit to add.</p>}
    </div>
  </div>
)
export default CoverageCard