// src/components/vision/cards/VisionMissionCard.jsx
import SectionHeader from './SectionHeader'

const VisionMissionCard = ({ data, onEdit, disabled }) => (
  <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
    <SectionHeader title="Vision & Mission Section" onEdit={onEdit} disabled={disabled} />
    <div className="p-4 sm:p-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Vision */}
        <div className="border border-gray-100 rounded-xl p-4">
          <p className="text-[10px] text-redrose-600 font-semibold tracking-widest uppercase mb-3">Vision</p>
          {data?.visionHeading ? (
            <div className="text-sm font-bold text-black mb-2 prose prose-sm max-w-none" dangerouslySetInnerHTML={{ __html: data.visionHeading }} />
          ) : <p className="text-gray-300 italic text-sm">No heading</p>}
          {data?.visionDescription ? (
            <div className="text-sm text-gray-600 prose prose-sm max-w-none" dangerouslySetInnerHTML={{ __html: data.visionDescription }} />
          ) : null}
          {/* Pillars */}
          {data?.visionPillars?.length > 0 && (
            <div className="mt-3 space-y-2">
              <p className="text-[10px] text-gray-500 font-semibold tracking-widest uppercase">Pillars ({data.visionPillars.length})</p>
              {data.visionPillars.map((p, idx) => (
                <div key={idx} className="flex items-center gap-2 bg-gray-50 rounded-lg px-3 py-2 text-sm">
                  <span>{p.icon}</span>
                  <span className="text-gray-700">{p.text}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Mission */}
        <div className="border border-gray-100 rounded-xl p-4">
          <p className="text-[10px] text-redrose-600 font-semibold tracking-widest uppercase mb-3">Mission</p>
          {data?.missionHeading ? (
            <div className="text-sm font-bold text-black mb-2 prose prose-sm max-w-none" dangerouslySetInnerHTML={{ __html: data.missionHeading }} />
          ) : <p className="text-gray-300 italic text-sm">No heading</p>}
          {data?.missionDescription ? (
            <div className="text-sm text-gray-600 prose prose-sm max-w-none" dangerouslySetInnerHTML={{ __html: data.missionDescription }} />
          ) : null}
          {/* Metrics */}
          {data?.missionMetrics?.length > 0 && (
            <div className="mt-3 grid grid-cols-2 gap-2">
              {data.missionMetrics.map((m, idx) => (
                <div key={idx} className="bg-gray-50 rounded-lg px-3 py-2 text-center">
                  <p className="text-sm font-bold text-black">{m.value}</p>
                  <p className="text-[10px] text-gray-500">{m.label}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  </div>
)

export default VisionMissionCard