const EditIcon = () => (
  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
    />
  </svg>
)

const DeleteIcon = () => (
  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
    />
  </svg>
)

const SectionHeader = ({ title, onEdit, onDelete, disabled, small = false }) => (
  <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 bg-gray-50/80">
    <div className="flex items-center gap-3">
      <div className="w-3 h-3 rounded-full bg-redrose-600" />
      <h2 className={`font-semibold text-black ${small ? 'text-base' : 'text-lg'}`}>{title}</h2>
    </div>
    <div className="flex gap-2">
      <button
        onClick={onEdit}
        disabled={disabled}
        className={`${
          small ? 'px-3 py-1.5 text-xs' : 'px-4 py-1.5 text-sm'
        } bg-redrose-600 hover:bg-redrose-700 disabled:opacity-50 text-white rounded-lg transition-colors duration-200 cursor-pointer flex items-center gap-1.5 shadow-sm shadow-redrose-600/20`}
      >
        <EditIcon />
        Edit
      </button>
      <button
        onClick={onDelete}
        disabled={disabled}
        className={`${
          small ? 'px-3 py-1.5 text-xs' : 'px-4 py-1.5 text-sm'
        } bg-white hover:bg-red-50 disabled:opacity-50 text-gray-500 hover:text-redrose-600 border border-gray-200 hover:border-redrose-200 rounded-lg transition-colors duration-200 cursor-pointer flex items-center gap-1.5`}
      >
        <DeleteIcon />
        Clear
      </button>
    </div>
  </div>
)

export default SectionHeader