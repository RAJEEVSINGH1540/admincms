const ErrorState = ({ message, onRetry }) => (
  <div className="flex items-center justify-center h-[calc(100vh-4rem)]">
    <div className="text-center max-w-md mx-auto p-8">
      <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-red-50 flex items-center justify-center">
        <svg className="w-8 h-8 text-redrose-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z"
          />
        </svg>
      </div>
      <h3 className="text-xl font-bold text-black mb-2">Connection Error</h3>
      <p className="text-gray-500 mb-4 text-sm">{message}</p>
      <button
        onClick={onRetry}
        className="px-6 py-2.5 bg-redrose-600 hover:bg-redrose-700 text-white rounded-xl transition-colors cursor-pointer text-sm font-medium shadow-md shadow-redrose-600/20"
      >
        Try Again
      </button>
    </div>
  </div>
)

export default ErrorState