// src/components/journey/JourneyTimelinePreview.jsx
import { useState } from 'react'

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8080'

const resolveUrl = (path) => {
  if (!path) return ''
  if (path.startsWith('http')) return path
  return `${API_BASE}${path}`
}

const JourneyTimelinePreview = ({ milestones, config }) => {
  const [activeIdx, setActiveIdx] = useState(0)
  const activeMilestones = milestones.filter((m) => m.active)
  const eras = [...new Set(activeMilestones.map((m) => m.era))]
  const current = activeMilestones[activeIdx]

  const goPrev = () => setActiveIdx((p) => Math.max(0, p - 1))
  const goNext = () => setActiveIdx((p) => Math.min(activeMilestones.length - 1, p + 1))

  if (activeMilestones.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-dashed border-gray-300 p-16 text-center">
        <svg className="size-12 text-gray-300 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0zM2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
        </svg>
        <p className="text-gray-400 text-sm font-medium">No active milestones to preview</p>
        <p className="text-gray-400 text-xs mt-1">Activate milestones from the list to see them here</p>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
      {/* Browser Bar */}
      <div className="px-5 py-3 bg-gray-50 border-b border-gray-200 flex items-center gap-3">
        <div className="flex gap-1.5">
          <div className="size-3 rounded-full bg-red-400" />
          <div className="size-3 rounded-full bg-yellow-400" />
          <div className="size-3 rounded-full bg-green-400" />
        </div>
        <span className="text-xs text-gray-400 font-mono tracking-wide">Live Preview — Journey Timeline</span>
      </div>

      <div className="p-6 sm:p-10">
        {/* Section Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-redrose-50 rounded-full mb-4">
            <div className="size-1.5 rounded-full bg-redrose-600" />
            <span className="text-xs font-bold text-redrose-600 uppercase tracking-widest">Our Journey</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight mb-3 leading-tight">
            {config?.sectionHeading || 'PIVOTAL MILESTONES IN OUR EVOLUTION'}
          </h2>
          <p className="text-sm sm:text-base text-gray-500 max-w-2xl mx-auto leading-relaxed">
            {config?.sectionSubtext || 'A heritage spanning decades of engineering mastery.'}
          </p>
        </div>

        {/* Era Navigation */}
        <div className="relative flex items-center mb-10 px-2">
          <button
            onClick={goPrev}
            disabled={activeIdx === 0}
            className="size-9 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors disabled:opacity-25 cursor-pointer shrink-0 z-10"
          >
            <svg className="size-4 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <div className="flex-1 relative mx-4">
            {/* Track Line */}
            <div className="absolute left-0 right-0 top-1/2 h-[2px] bg-gray-200 -translate-y-1/2 z-0" />
            <div
              className="absolute left-0 top-1/2 h-[2px] bg-redrose-600 -translate-y-1/2 z-[1] transition-all duration-500"
              style={{ width: `${eras.length > 1 ? (eras.indexOf(current?.era) / (eras.length - 1)) * 100 : 0}%` }}
            />

            <div className="relative z-10 flex items-center justify-between">
              {eras.map((era) => {
                const isActive = current?.era === era
                return (
                  <button
                    key={era}
                    onClick={() => {
                      const idx = activeMilestones.findIndex((m) => m.era === era)
                      if (idx !== -1) setActiveIdx(idx)
                    }}
                    className="flex flex-col items-center cursor-pointer group"
                  >
                    <div className={`size-4 rounded-full border-[2.5px] transition-all duration-400 ${
                      isActive
                        ? 'bg-redrose-600 border-redrose-600 scale-[1.4] shadow-lg shadow-redrose-600/30'
                        : 'bg-white border-gray-300 group-hover:border-redrose-400 group-hover:scale-110'
                    }`} />
                    <span className={`text-[11px] mt-2.5 font-semibold transition-colors ${
                      isActive ? 'text-redrose-600' : 'text-gray-400 group-hover:text-gray-600'
                    }`}>
                      {era}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          <button
            onClick={goNext}
            disabled={activeIdx === activeMilestones.length - 1}
            className="size-9 rounded-full bg-redrose-600 flex items-center justify-center hover:bg-redrose-700 transition-colors disabled:opacity-25 cursor-pointer shrink-0 z-10 shadow-lg shadow-redrose-600/25"
          >
            <svg className="size-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Active Milestone Display */}
        {current && (
          <div className="relative rounded-2xl overflow-hidden shadow-2xl group">
            <img
              src={resolveUrl(current.image)}
              alt={current.title}
              className="w-full h-72 sm:h-96 object-cover transition-transform duration-700 group-hover:scale-[1.02]"
              onError={(e) => {
                e.target.src = 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&h=600&fit=crop'
              }}
            />

            {/* Nav Arrows on Image */}
            <button
              onClick={goPrev}
              disabled={activeIdx === 0}
              className="absolute left-4 top-1/2 -translate-y-1/2 size-11 rounded-full bg-white/15 backdrop-blur-md flex items-center justify-center hover:bg-white/30 transition-all disabled:opacity-20 cursor-pointer border border-white/20"
            >
              <svg className="size-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={goNext}
              disabled={activeIdx === activeMilestones.length - 1}
              className="absolute right-4 top-1/2 -translate-y-1/2 size-11 rounded-full bg-redrose-600/80 backdrop-blur-md flex items-center justify-center hover:bg-redrose-600 transition-all disabled:opacity-20 cursor-pointer shadow-xl border border-redrose-500/30"
            >
              <svg className="size-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
              </svg>
            </button>

            {/* Content Overlay */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/95 via-black/70 to-transparent p-6 sm:p-8">
              <div className="flex items-start gap-5">
                <div className="shrink-0">
                  <div className="bg-redrose-600 text-white px-4 py-2.5 rounded-xl shadow-lg shadow-redrose-600/30">
                    <span className="font-extrabold text-xl tracking-tight">{current.year}</span>
                  </div>
                  <p className="text-white/50 text-[10px] text-center mt-1.5 font-medium">{current.era}</p>
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="text-white font-extrabold text-lg sm:text-xl uppercase tracking-wider mb-2 leading-tight">
                    {current.title}
                  </h3>
                  <p className="text-white/75 text-sm sm:text-base leading-relaxed line-clamp-3">
                    {current.description}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Dot Indicators */}
        <div className="flex justify-center gap-2 mt-6">
          {activeMilestones.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIdx(idx)}
              className={`rounded-full transition-all duration-400 cursor-pointer ${
                idx === activeIdx
                  ? 'w-7 h-2.5 bg-redrose-600 shadow-sm shadow-redrose-600/30'
                  : 'size-2.5 bg-gray-300 hover:bg-gray-400'
              }`}
            />
          ))}
        </div>

        {/* Counter */}
        <p className="text-center text-xs text-gray-400 mt-3 font-medium">
          {activeIdx + 1} of {activeMilestones.length} milestones
        </p>
      </div>
    </div>
  )
}

export default JourneyTimelinePreview