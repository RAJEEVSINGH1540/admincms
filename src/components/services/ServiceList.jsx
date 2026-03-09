// src/components/services/ServiceList.jsx
import serviceApi from '../../api/serviceApi'

const ServiceList = ({ services, loading, onEdit, onDelete }) => {
  if (loading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-white rounded-2xl border border-gray-200 p-5 animate-pulse">
            <div className="flex gap-4">
              <div className="w-24 h-24 bg-gray-200 rounded-xl flex-shrink-0" />
              <div className="flex-1 space-y-3">
                <div className="h-5 bg-gray-200 rounded w-1/3" />
                <div className="h-4 bg-gray-200 rounded w-full" />
                <div className="h-4 bg-gray-200 rounded w-2/3" />
              </div>
            </div>
          </div>
        ))}
      </div>
    )
  }

  if (services.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center">
        <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
              d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
          </svg>
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-1">No services yet</h3>
        <p className="text-gray-500 text-sm">Create your first service to get started.</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {services.map((service) => (
        <div
          key={service.serviceId}
          className="bg-white rounded-2xl border border-gray-200 hover:border-gray-300 
                     hover:shadow-md transition-all duration-200 overflow-hidden"
        >
          <div className="flex flex-col sm:flex-row gap-4 p-5">
            {/* Image */}
            <div className="w-full sm:w-32 h-40 sm:h-28 bg-gray-100 rounded-xl overflow-hidden flex-shrink-0">
              {service.imageUrl ? (
                <img
                  src={serviceApi.getImageUrl(service.imageUrl)}
                  alt={service.title}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.style.display = 'none'
                    e.target.nextSibling.style.display = 'flex'
                  }}
                />
              ) : null}
              <div
                className={`w-full h-full items-center justify-center ${service.imageUrl ? 'hidden' : 'flex'}`}
              >
                <svg className="w-10 h-10 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                    d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <h3 className="text-lg font-bold text-gray-900 mb-2 truncate">{service.title}</h3>
              {service.paragraphs && service.paragraphs.length > 0 && (
                <div className="space-y-1">
                  {service.paragraphs.slice(0, 2).map((p, idx) => (
                    <p key={idx} className="text-sm text-gray-500 line-clamp-2">{p}</p>
                  ))}
                  {service.paragraphs.length > 2 && (
                    <p className="text-xs text-gray-400 italic">
                      +{service.paragraphs.length - 2} more paragraph{service.paragraphs.length - 2 > 1 ? 's' : ''}
                    </p>
                  )}
                </div>
              )}

              {/* Meta */}
              <div className="flex items-center gap-3 mt-3">
                <span className="text-xs text-gray-400">
                  {service.paragraphs?.length || 0} paragraph{(service.paragraphs?.length || 0) !== 1 ? 's' : ''}
                </span>
                <span className="text-gray-300">•</span>
                <span className="text-xs text-gray-400">
                  {new Date(service.createdAt).toLocaleDateString('en-US', {
                    month: 'short', day: 'numeric', year: 'numeric'
                  })}
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex sm:flex-col gap-2 flex-shrink-0">
              <button
                onClick={() => onEdit(service)}
                className="flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-gray-700 
                           bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors cursor-pointer"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
                Edit
              </button>
              <button
                onClick={() => onDelete(service.serviceId)}
                className="flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-red-600 
                           bg-red-50 rounded-lg hover:bg-red-100 transition-colors cursor-pointer"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
                Delete
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default ServiceList