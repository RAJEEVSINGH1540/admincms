// src/components/vision/cards/SectionHeader.jsx
const SectionHeader = ({ title, onEdit, disabled }) => (
  <div className="flex items-center justify-between px-4 sm:px-6 py-3 bg-gray-50/80 border-b border-gray-200">
    <h3 className="text-sm font-bold text-black tracking-wide">{title}</h3>
    {onEdit && (
      <button onClick={onEdit} disabled={disabled}
        className="p-2 text-redrose-600 hover:bg-redrose-50 rounded-lg transition-all disabled:opacity-40 cursor-pointer" title="Edit">
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
        </svg>
      </button>
    )}
  </div>
)

export default SectionHeader