// src/components/vision/cards/StatsCard.jsx
import SectionHeader from './SectionHeader'

const StatsCard = ({ data, onEdit, disabled }) => (
  <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
    <SectionHeader title="Stats / Numbers Section" onEdit={onEdit} disabled={disabled} />
    <div className="p-4 sm:p-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
        {[
          { label: 'Badge', value: data?.statsBadge },
          { label: 'Heading', value: data?.statsHeading },
        ].map((item, idx) => (
          <div key={idx}>
            <p className="text-[10px] text-redrose-600 font-semibold tracking-widest uppercase mb-1">{item.label}</p>
            <p className="text-sm text-gray-700 font-medium">{item.value || <span className="text-gray-300 italic">Not set</span>}</p>
          </div>
        ))}
      </div>
      {data?.stats?.length > 0 ? (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {data.stats.map((s, idx) => (
            <div key={idx} className="border border-gray-100 rounded-xl p-4 text-center hover:border-gray-200 transition-all">
              <p className="text-2xl font-black text-black">{s.prefix}{s.value}{s.suffix}</p>
              <p className="text-[10px] text-redrose-600 font-bold tracking-wider uppercase mt-1">{s.label}</p>
              <p className="text-[10px] text-gray-400 mt-1">{s.description}</p>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-8 border-2 border-dashed border-gray-200 rounded-xl">
          <p className="text-gray-400 italic text-sm">No stats. Click edit to add.</p>
        </div>
      )}
    </div>
  </div>
)

export default StatsCard