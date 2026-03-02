// src/components/vision/cards/TimelineCard.jsx
import SectionHeader from './SectionHeader'

const TimelineCard = ({ data, onEdit, disabled }) => (
  <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
    <SectionHeader title="Timeline / Milestones Section" onEdit={onEdit} disabled={disabled} />
    <div className="p-4 sm:p-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
        {[
          { label: 'Badge', value: data?.timelineBadge },
          { label: 'Heading', value: data?.timelineHeading },
        ].map((item, idx) => (
          <div key={idx}>
            <p className="text-[10px] text-redrose-600 font-semibold tracking-widest uppercase mb-1">{item.label}</p>
            <p className="text-sm text-gray-700 font-medium">{item.value || <span className="text-gray-300 italic">Not set</span>}</p>
          </div>
        ))}
      </div>
      {data?.milestones?.length > 0 ? (
        <div className="space-y-2">
          {data.milestones.map((m, idx) => (
            <div key={idx} className="flex items-center gap-3 bg-gray-50 rounded-xl px-4 py-3 border border-gray-100">
              <span className="text-2xl">{m.icon}</span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-redrose-600">{m.year}</span>
                  <span className="text-sm font-bold text-black">{m.title}</span>
                </div>
                <p className="text-xs text-gray-500 truncate">{m.description}</p>
              </div>
              <span className="text-[10px] bg-gray-200 text-gray-600 px-2 py-0.5 rounded-full shrink-0">{m.side}</span>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-8 border-2 border-dashed border-gray-200 rounded-xl">
          <p className="text-gray-400 italic text-sm">No milestones. Click edit to add.</p>
        </div>
      )}
    </div>
  </div>
)

export default TimelineCard