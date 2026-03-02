// src/components/vision/cards/CoreValuesCard.jsx
import SectionHeader from './SectionHeader'

const CoreValuesCard = ({ data, onEdit, disabled }) => (
  <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
    <SectionHeader title="Core Values Section" onEdit={onEdit} disabled={disabled} />
    <div className="p-4 sm:p-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
        {[
          { label: 'Badge', value: data?.coreValuesBadge },
          { label: 'Heading', value: data?.coreValuesHeading },
        ].map((item, idx) => (
          <div key={idx}>
            <p className="text-[10px] text-redrose-600 font-semibold tracking-widest uppercase mb-1">{item.label}</p>
            <p className="text-sm text-gray-700 font-medium">{item.value || <span className="text-gray-300 italic">Not set</span>}</p>
          </div>
        ))}
      </div>
      {data?.coreValues?.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {data.coreValues.map((v, idx) => (
            <div key={idx} className="border border-gray-100 rounded-xl p-3 hover:border-gray-200 transition-all">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[10px] bg-redrose-600 text-white w-5 h-5 rounded-full flex items-center justify-center font-bold">{idx + 1}</span>
                <span className="text-sm font-bold text-black">{v.title}</span>
              </div>
              <p className="text-xs text-gray-500 line-clamp-2">{v.description}</p>
              <p className="text-[10px] text-gray-400 mt-1">Icon: {v.iconName || 'default'}</p>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-8 border-2 border-dashed border-gray-200 rounded-xl">
          <p className="text-gray-400 italic text-sm">No core values. Click edit to add.</p>
        </div>
      )}
    </div>
  </div>
)

export default CoreValuesCard