// src/components/mediaEvents/cards/PressCard.jsx
import SectionHeader from './SectionHeader'
const PressCard = ({ data, onEdit, disabled }) => (
  <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
    <SectionHeader title={`Press Releases (${data?.pressReleases?.length || 0})`} onEdit={onEdit} disabled={disabled} />
    <div className="p-4 sm:p-6">
      {data?.pressReleases?.length > 0 ? (
        <div className="space-y-3">{data.pressReleases.map((p, idx) => (
          <div key={idx} className="flex items-start gap-3 bg-gray-50 rounded-xl p-3 border border-gray-100">
            {p.imageUrl && <img src={p.imageUrl} alt="" className="w-16 h-16 rounded-lg object-cover shrink-0" onError={e => { e.target.src = 'https://placehold.co/100/f3f4f6/9ca3af?text=...' }} />}
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[10px] px-2 py-0.5 rounded-full font-bold text-white" style={{ backgroundColor: p.tagColor || '#6b7280' }}>{p.category}</span>
                <span className="text-[10px] text-gray-400">{p.date}</span>
              </div>
              <p className="text-sm font-bold text-black truncate">{p.title}</p>
              <p className="text-xs text-gray-500 truncate">{p.source}</p>
            </div>
          </div>
        ))}</div>
      ) : <p className="text-gray-400 italic text-sm text-center py-8">No press releases. Click edit to add.</p>}
    </div>
  </div>
)
export default PressCard
