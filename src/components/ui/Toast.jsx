const ICONS = {
  success: (
    <div className="w-6 h-6 rounded-full bg-green-50 flex items-center justify-center">
      <svg className="w-4 h-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
      </svg>
    </div>
  ),
  error: (
    <div className="w-6 h-6 rounded-full bg-redrose-50 flex items-center justify-center">
      <svg className="w-4 h-4 text-redrose-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
      </svg>
    </div>
  ),
  delete: (
    <div className="w-6 h-6 rounded-full bg-redrose-50 flex items-center justify-center">
      <svg className="w-4 h-4 text-redrose-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
        />
      </svg>
    </div>
  ),
}

const STYLES = {
  success: 'bg-white border-green-200 text-green-700',
  error: 'bg-white border-redrose-200 text-redrose-600',
  delete: 'bg-white border-redrose-200 text-redrose-600',
}

const Toast = ({ message, type = 'success' }) => (
  <div className="fixed bottom-6 right-6 z-[80] animate-[slideUp_0.3s_ease-out]">
    <div className={`flex items-center gap-3 px-5 py-3 rounded-xl shadow-lg border ${STYLES[type]}`}>
      {ICONS[type]}
      <span className="text-sm font-medium">{message}</span>
    </div>
  </div>
)

export default Toast