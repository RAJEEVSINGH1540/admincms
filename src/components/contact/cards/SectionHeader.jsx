const SectionHeader = ({ title, onEdit, onDelete, disabled }) => (
  <div className="flex items-center justify-between px-4 sm:px-6 py-3 bg-gray-50/80 border-b border-gray-200">
    <h3 className="text-sm font-bold text-black tracking-wide">{title}</h3>
    <div className="flex items-center gap-1.5">
      {onEdit && (
        <button
          onClick={onEdit}
          disabled={disabled}
          className="p-2 text-redrose-600 hover:bg-redrose-50 rounded-lg transition-all disabled:opacity-40 cursor-pointer"
          title="Edit"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
          </svg>
        </button>
      )}
      {onDelete && (
        <button
          onClick={onDelete}
          disabled={disabled}
          className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all disabled:opacity-40 cursor-pointer"
          title="Delete"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      )}
    </div>
  </div>
)

export default SectionHeader