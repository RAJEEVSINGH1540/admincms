const GalleryCategoryCard = ({ category, onEdit, onDelete, onManageImages, disabled }) => {
  const imageCount = category.images?.length || 0
  const stripHtml = (html) => { if (!html) return ''; const t = document.createElement('div'); t.innerHTML = html; return t.textContent || '' }

  return (
    <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm group">
      {/* Cover Image */}
      <div className="relative h-44 sm:h-52 overflow-hidden cursor-pointer" onClick={onManageImages}>
        {category.coverImage?.trim() ? (
          <img src={category.coverImage} alt={stripHtml(category.title)} className="w-full h-full object-cover block group-hover:scale-105 transition-transform duration-500" />
        ) : (
          <div className="w-full h-full bg-gray-100 flex items-center justify-center">
            <svg className="size-12 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
        )}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
        <div className="absolute top-2 right-2">
          <span className="bg-black/60 text-white text-[11px] px-2.5 py-1 rounded-full font-medium">{imageCount} photos</span>
        </div>
      </div>

      {/* Info */}
      <div className="p-4">
        {category.title && (
          <div className="text-sm sm:text-base font-semibold text-black mb-3 line-clamp-2 prose prose-sm max-w-none" dangerouslySetInnerHTML={{ __html: category.title }} />
        )}

        <div className="flex items-center gap-2">
          <button onClick={onManageImages} disabled={disabled} className="flex-1 px-3 py-2 text-xs sm:text-sm bg-redrose-50 hover:bg-redrose-100 text-redrose-600 rounded-lg transition-colors cursor-pointer font-medium disabled:opacity-50 flex items-center justify-center gap-1.5">
            <svg className="size-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            Images
          </button>
          <button onClick={onEdit} disabled={disabled} className="px-3 py-2 text-xs sm:text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors cursor-pointer disabled:opacity-50">
            <svg className="size-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </button>
          <button onClick={onDelete} disabled={disabled} className="px-3 py-2 text-xs sm:text-sm bg-red-50 hover:bg-red-100 text-red-600 rounded-lg transition-colors cursor-pointer disabled:opacity-50">
            <svg className="size-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}

export default GalleryCategoryCard