import Badge from '../ui/Badge'

const BulletSectionCard = ({ title, data, onEdit, onDelete, onDeleteBullet, onDeleteSection, disabled }) => {
  const hasImage = data?.image?.trim()
  const hasHeading = data?.heading?.replace(/<[^>]*>/g, '').trim()
  const hasBullets = data?.bullets?.length > 0
  const hasAnyContent = hasImage || hasHeading || hasBullets

  return (
    <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4 border-b border-gray-200 bg-gray-50/80">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <div className="size-3 rounded-full bg-redrose-600 shrink-0" />
          <h2 className="text-sm sm:text-base font-semibold text-black truncate">{title}</h2>
        </div>
        <div className="flex gap-1.5 sm:gap-2 shrink-0">
          <button
            onClick={onEdit}
            disabled={disabled}
            className="px-2 sm:px-3 py-1.5 text-xs bg-redrose-600 hover:bg-redrose-700 disabled:opacity-50 text-white rounded-lg transition-colors cursor-pointer flex items-center gap-1 shadow-sm shadow-redrose-600/20"
          >
            <svg className="size-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
            <span className="hidden sm:inline">Edit</span>
          </button>
          <button
            onClick={onDelete}
            disabled={disabled}
            className="px-2 sm:px-3 py-1.5 text-xs bg-white hover:bg-red-50 disabled:opacity-50 text-gray-500 hover:text-redrose-600 border border-gray-200 rounded-lg transition-colors cursor-pointer flex items-center gap-1"
          >
            <svg className="size-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
            <span className="hidden sm:inline">Clear</span>
          </button>
          {onDeleteSection && (
            <button
              onClick={onDeleteSection}
              disabled={disabled}
              className="px-2 sm:px-3 py-1.5 text-xs bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white rounded-lg transition-colors cursor-pointer flex items-center gap-1"
            >
              <svg className="size-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
              <span className="hidden sm:inline">Delete</span>
            </button>
          )}
        </div>
      </div>

      {/* Body */}
      <div className="p-4 sm:p-6 space-y-3 sm:space-y-4">
        {/* Image with proper preview */}
        {hasImage && (
          <div className="relative rounded-xl overflow-hidden shadow-md">
            <img
              src={data.image}
              alt={title}
              className="w-full h-36 sm:h-48 object-cover block"
              onError={(e) => {
                e.target.onerror = null
                e.target.src = ''
                e.target.parentElement.innerHTML = `
                  <div class="w-full h-36 sm:h-48 bg-gray-100 flex flex-col items-center justify-center gap-2">
                    <svg class="w-10 h-10 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <p class="text-xs text-gray-400">Image failed to load</p>
                  </div>
                `
              }}
            />
            <div className="absolute top-2 right-2">
              <Badge className="bg-white/90 text-black text-[10px]">Image</Badge>
            </div>
          </div>
        )}

        {/* Heading */}
        {hasHeading && (
          <div
            className="text-base sm:text-xl font-bold text-black prose prose-sm max-w-none"
            dangerouslySetInnerHTML={{ __html: data.heading }}
          />
        )}

        {/* Bullets */}
        {hasBullets ? (
          <ul className="space-y-2 sm:space-y-3 list-none m-0 p-0">
            {data.bullets.map((bullet, index) => (
              <li key={index} className="flex items-start gap-2 sm:gap-3 group">
                <div className="mt-1.5 size-2 rounded-full bg-redrose-600 shrink-0" />
                <div
                  className="text-gray-600 text-xs sm:text-sm flex-1 prose prose-sm max-w-none"
                  dangerouslySetInnerHTML={{ __html: bullet }}
                />
                <button
                  onClick={() => onDeleteBullet(index)}
                  className="opacity-0 group-hover:opacity-100 transition-opacity text-gray-300 hover:text-redrose-600 cursor-pointer shrink-0"
                  title="Remove"
                >
                  <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </li>
            ))}
          </ul>
        ) : !hasImage && !hasHeading ? (
          <div className="text-center py-6 text-gray-400">
            <svg className="size-10 mx-auto mb-2 text-gray-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
            <p className="text-xs sm:text-sm italic">Empty section. Click Edit to add content.</p>
          </div>
        ) : (
          <p className="text-gray-400 italic text-xs sm:text-sm">No bullets. Click Edit to add.</p>
        )}
      </div>
    </div>
  )
}

export default BulletSectionCard