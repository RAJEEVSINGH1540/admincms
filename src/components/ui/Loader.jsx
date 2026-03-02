const Loader = ({ message = 'Loading...' }) => (
  <div className="flex items-center justify-center h-[calc(100vh-4rem)]">
    <div className="text-center">
      <div className="w-12 h-12 border-4 border-gray-200 border-t-redrose-600 rounded-full animate-spin mx-auto mb-4" />
      <p className="text-gray-500 font-medium">{message}</p>
    </div>
  </div>
)

export default Loader