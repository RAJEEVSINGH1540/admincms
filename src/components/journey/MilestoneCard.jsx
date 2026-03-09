// src/components/journey/MilestoneCard.jsx
const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8080'

const resolveUrl = (path) => {
  if (!path) return ''
  if (path.startsWith('http')) return path
  return `${API_BASE}${path}`
}

const MilestoneCard = ({ milestone, onEdit, onDelete, onToggle }) => (
  <div
    className={`bg-white rounded-2xl border overflow-hidden transition-all duration-300 hover:shadow-xl group ${
      milestone.active ? 'border-gray-200' : 'border-orange-200 opacity-75'
    }`}
  >
    {/* Image */}
    <div className="relative overflow-hidden">
      <img
        src={resolveUrl(milestone.image)}
        alt={milestone.title}
        className="w-full h-44 object-cover transition-transform duration-500 group-hover:scale-105"
        onError={(e) => {
          e.target.src = 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&h=300&fit=crop'
        }}
      />

      {/* Top Badges */}
      <div className="absolute top-3 left-3 flex items-center gap-2">
        <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold tracking-wide backdrop-blur-sm ${
          milestone.active
            ? 'bg-green-500/90 text-white'
            : 'bg-orange-500/90 text-white'
        }`}>
          {milestone.active ? 'ACTIVE' : 'HIDDEN'}
        </span>
      </div>

      <div className="absolute top-3 right-3">
        <span className="px-2 py-1 rounded-lg text-[11px] font-bold bg-black/60 text-white backdrop-blur-sm">
          #{milestone.displayOrder}
        </span>
      </div>

      {/* Year Overlay */}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="text-redrose-400 font-extrabold text-xl tracking-tight">{milestone.year}</span>
          <span className="text-white/40">|</span>
          <span className="text-white/60 text-xs font-medium">{milestone.era}</span>
        </div>
      </div>
    </div>

    {/* Content */}
    <div className="p-4">
      <h4 className="font-bold text-gray-900 text-sm mb-1.5 uppercase tracking-wider leading-tight line-clamp-1">
        {milestone.title}
      </h4>
      <p className="text-xs text-gray-500 line-clamp-3 leading-relaxed">
        {milestone.description}
      </p>
    </div>

    {/* Actions */}
    <div className="px-4 pb-4 flex items-center gap-2">
      <button
        onClick={onToggle}
        className={`flex-1 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
          milestone.active
            ? 'border-orange-200 text-orange-600 hover:bg-orange-50'
            : 'border-green-200 text-green-600 hover:bg-green-50'
        }`}
      >
        {milestone.active ? '⏸ Hide' : '▶ Show'}
      </button>
      <button
        onClick={onEdit}
        className="flex-1 py-2 rounded-xl text-xs font-semibold bg-redrose-50 text-redrose-600 hover:bg-redrose-100 transition-all cursor-pointer"
      >
        ✏️ Edit
      </button>
      <button
        onClick={onDelete}
        className="py-2 px-3 rounded-xl text-xs font-semibold bg-red-50 text-red-500 hover:bg-red-100 transition-all cursor-pointer"
      >
        🗑️
      </button>
    </div>
  </div>
)

export default MilestoneCard