// src/components/contact/contactShared.jsx

export const SectionHeader = ({ icon, title, subtitle }) => (
  <div className="flex items-start gap-3 mb-6">
    <div className="w-10 h-10 rounded-xl bg-redrose-100 flex items-center justify-center flex-shrink-0 mt-0.5">
      <svg className="w-5 h-5 text-redrose-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={icon} />
      </svg>
    </div>
    <div>
      <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
      {subtitle && <p className="text-sm text-gray-500 mt-0.5">{subtitle}</p>}
    </div>
  </div>
)

export const StatusBadge = ({ saving, success, error }) => {
  if (saving)
    return (
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-amber-50 text-amber-700 border border-amber-200">
        <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
        Saving...
      </span>
    )
  if (success)
    return (
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
        Saved!
      </span>
    )
  if (error)
    return (
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-red-50 text-red-700 border border-red-200">
        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
        {error}
      </span>
    )
  return null
}

export const ImageUpload = ({ label, current, onChange, id }) => (
  <div>
    <label className="block text-sm font-medium text-gray-700 mb-2">{label}</label>
    {current && (
      <div className="mb-3 relative group">
        <img
          src={current}
          alt={label}
          className="w-full h-48 object-cover rounded-xl border border-gray-200"
        />
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl flex items-center justify-center">
          <span className="text-white text-sm font-medium">Click below to replace</span>
        </div>
      </div>
    )}
    <label
      htmlFor={id}
      className="flex items-center justify-center gap-2 px-4 py-3 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer hover:border-redrose-400 hover:bg-redrose-50/30 transition-all"
    >
      <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
        />
      </svg>
      <span className="text-sm text-gray-600">Choose image...</span>
      <input id={id} type="file" accept="image/*" className="hidden" onChange={onChange} />
    </label>
  </div>
)

export const TabButton = ({ active, onClick, children, badge }) => (
  <button
    onClick={onClick}
    className={`px-4 py-2.5 text-sm font-medium rounded-lg transition-all duration-200 cursor-pointer flex items-center gap-2 ${
      active
        ? 'bg-redrose-600 text-white shadow-lg shadow-redrose-600/25'
        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
    }`}
  >
    {children}
    {badge != null && badge > 0 && (
      <span
        className={`px-1.5 py-0.5 text-[10px] font-bold rounded-full ${
          active ? 'bg-white/20 text-white' : 'bg-redrose-100 text-redrose-600'
        }`}
      >
        {badge}
      </span>
    )}
  </button>
)