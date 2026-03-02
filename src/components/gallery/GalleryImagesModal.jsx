import { useState, useEffect } from 'react'
import { galleryApi } from '../../api/aboutApi'

const INPUT_CLASS = 'w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-black placeholder-gray-400 focus:outline-none focus:border-redrose-600 focus:ring-2 focus:ring-redrose-600/20 transition-all text-sm'

const GalleryImagesModal = ({ category, onAddImage, onRemoveImage, onClose }) => {
  const [images, setImages] = useState(category?.images || [])
  const [newUrl, setNewUrl] = useState('')
  const [adding, setAdding] = useState(false)
  const [error, setError] = useState(null)

  // Refresh images
  useEffect(() => {
    const refresh = async () => {
      try {
        const data = await galleryApi.getById(category.id)
        setImages(data.images || [])
      } catch {}
    }
    refresh()
  }, [category.id])

  const handleAdd = async () => {
    if (!newUrl.trim()) { setError('URL is required'); return }
    setAdding(true)
    setError(null)
    await onAddImage(category.id, newUrl.trim())
    const data = await galleryApi.getById(category.id)
    setImages(data.images || [])
    setNewUrl('')
    setAdding(false)
  }

  const handleRemove = async (index) => {
    await onRemoveImage(category.id, index)
    const data = await galleryApi.getById(category.id)
    setImages(data.images || [])
  }

  const stripHtml = (html) => { if (!html) return ''; const t = document.createElement('div'); t.innerHTML = html; return t.textContent || '' }

  return (
    <div className="fixed inset-0 bg-black/30 backdrop-blur-sm z-60 flex items-center justify-center p-2 sm:p-4">
      <div className="bg-white border border-gray-200 rounded-2xl w-full max-w-4xl max-h-[95vh] overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4 border-b border-gray-200 bg-gray-50">
          <div className="min-w-0">
            <h3 className="text-base sm:text-lg font-semibold text-black truncate">Manage Images</h3>
            <p className="text-xs text-gray-500 truncate">{stripHtml(category.title)} • {images.length} photos</p>
          </div>
          <button onClick={onClose} className="size-8 flex items-center justify-center rounded-lg hover:bg-gray-100 cursor-pointer shrink-0">
            <svg className="size-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Add Image */}
        <div className="px-4 sm:px-6 py-4 border-b border-gray-100">
          {error && <p className="text-xs text-redrose-600 mb-2">{error}</p>}
          <div className="flex gap-2">
            <input type="text" value={newUrl} onChange={(e) => { setNewUrl(e.target.value); if (error) setError(null) }} onKeyDown={(e) => { if (e.key === 'Enter') handleAdd() }} className={`flex-1 ${INPUT_CLASS}`} placeholder="Paste image URL..." />
            <button onClick={handleAdd} disabled={adding} className="px-4 py-2.5 bg-redrose-600 hover:bg-redrose-700 disabled:opacity-50 text-white rounded-xl text-sm font-medium cursor-pointer flex items-center gap-1.5 shrink-0 shadow-sm shadow-redrose-600/20">
              {adding ? <div className="size-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>}
              <span className="hidden sm:inline">Add</span>
            </button>
          </div>
        </div>

        {/* Images Grid - Masonry/Woven Style */}
        <div className="p-4 sm:p-6 overflow-y-auto max-h-[calc(95vh-12rem)]">
          {images.length > 0 ? (
            <div className="columns-2 sm:columns-3 lg:columns-4 gap-3 sm:gap-4">
              {images.map((img, index) => (
                <div key={index} className="relative group mb-3 sm:mb-4 break-inside-avoid rounded-xl overflow-hidden border border-gray-200 shadow-sm">
                  <img src={img} alt={`Photo ${index + 1}`} className="w-full block" onError={(e) => { e.target.src = ''; e.target.className = 'w-full h-32 bg-gray-100' }} />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors" />
                  <div className="absolute top-2 left-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="bg-black/60 text-white text-[10px] px-2 py-0.5 rounded-full">{index + 1}</span>
                  </div>
                  <button onClick={() => handleRemove(index)} className="absolute top-2 right-2 size-7 bg-red-600 hover:bg-red-700 text-white rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer shadow-lg">
                    <svg className="size-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-gray-400">
              <svg className="size-12 mx-auto mb-3 text-gray-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <p className="text-sm">No images yet. Add one above.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default GalleryImagesModal