// src/components/mediaEvents/cards/EventsCard.jsx
import SectionHeader from './SectionHeader'
const EventsCard = ({ data, onEdit, disabled }) => (
  <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
    <SectionHeader title={`Events (${data?.events?.length || 0})`} onEdit={onEdit} disabled={disabled} />
    <div className="p-4 sm:p-6">
      {data?.events?.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">{data.events.map((e, idx) => (
          <div key={idx} className="border border-gray-100 rounded-xl overflow-hidden">
            {e.imageUrl && <img src={e.imageUrl} alt="" className="w-full h-28 object-cover" onError={ev => { ev.target.src = 'https://placehold.co/400x200/f3f4f6/9ca3af?text=...' }} />}
            <div className="p-3">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[10px] px-2 py-0.5 rounded-full font-bold text-white" style={{ backgroundColor: e.statusColor || '#6b7280' }}>{e.status}</span>
                <span className="text-[10px] text-gray-400">{e.date}</span>
              </div>
              <p className="text-sm font-bold text-black truncate">{e.title}</p>
              <p className="text-[10px] text-gray-500 mt-1">{e.location}</p>
            </div>
          </div>
        ))}</div>
      ) : <p className="text-gray-400 italic text-sm text-center py-8">No events. Click edit to add.</p>}
    </div>
  </div>
)
export default EventsCard