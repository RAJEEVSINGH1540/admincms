const PlaceholderPage = ({ title, iconPath }) => (
  <div className="flex items-center justify-center h-[calc(100vh-4rem)]">
    <div className="text-center">
      <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-redrose-50 flex items-center justify-center">
        <svg className="w-10 h-10 text-redrose-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={iconPath} />
        </svg>
      </div>
      <h2 className="text-3xl font-bold text-black mb-2">{title}</h2>
      <p className="text-gray-500">Content coming soon</p>
    </div>
  </div>
)

export default PlaceholderPage